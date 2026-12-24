import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { QuestCard } from '@/components/quest';
import { Avatar, Banner, Body, Button, Empty, Heading, IconButton, Small } from '@/components/ui';
import { useQuests } from '@/data/QuestProvider';
import type { Quest } from '@/data/types';
import { colors, fonts, MAX_WIDTH } from '@/theme';

export default function HomeScreen() {
  const { quests, me, findUser, apply } = useQuests();
  const name = findUser(me)?.name ?? '';
  const [featured, ...board] = quests.filter((q) => q.status === 'open' && q.posterId !== me);

  const applyButton = (quest: Quest) => {
    const applied = quest.applicantIds.includes(me);
    return <Button label={applied ? 'Applied' : 'Apply'} disabled={applied} onPress={() => apply(quest.id)} style={styles.apply} />;
  };

  return (
    <View style={styles.fill}>
      <Banner>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open your profile"
            onPress={() => router.push({ pathname: '/profile/[id]', params: { id: me } })}
            style={styles.person}
          >
            <Avatar name={name} size={52} />
            <View style={styles.names}>
              <Text style={styles.welcome}>Welcome Back!</Text>
              <Text numberOfLines={1} style={styles.name}>
                {name}
              </Text>
            </View>
          </Pressable>
          <IconButton icon="notifications-none" label="Notifications" onPress={() => router.push('/notifications')} size={32} />
        </View>
      </Banner>
      <FlatList
        data={board}
        keyExtractor={(quest) => quest.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.top}>
            <View style={styles.preview}>
              <Small>Preview: these quests are sample data, and changes you make aren’t saved.</Small>
            </View>
            {featured ? (
              <>
                <Heading>This week’s quest</Heading>
                <QuestCard quest={featured} color={colors.blueWeek} subtitle={`Quest by ${findUser(featured.posterId)?.name}`}>
                  {applyButton(featured)}
                </QuestCard>
              </>
            ) : null}
            <Heading>Mission Board</Heading>
            <Body>Browse quests that match your experience.</Body>
          </View>
        }
        ListEmptyComponent={<Empty title="No other quests right now." body="Check back soon, or post one of your own." />}
        renderItem={({ item }) => (
          <QuestCard quest={item} color={colors.sand} subtitle={`Quest by ${findUser(item.posterId)?.name}`} showPrice showDescription>
            {applyButton(item)}
          </QuestCard>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  person: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  names: { flex: 1, minWidth: 0 },
  welcome: { fontFamily: fonts.title, fontSize: 18, color: colors.ink },
  name: { fontFamily: fonts.medium, fontSize: 14, color: colors.ink },
  list: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', padding: 20, gap: 16 },
  top: { gap: 14 },
  preview: { backgroundColor: colors.lime, borderWidth: 1, borderColor: colors.line, borderRadius: 8, padding: 10 },
  apply: { flex: 1 },
});
