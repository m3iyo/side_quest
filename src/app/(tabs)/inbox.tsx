import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Avatar, Banner, Empty } from '@/components/ui';
import { conversations } from '@/data/reducer';
import { useQuests } from '@/data/QuestProvider';
import { formatStamp } from '@/lib/dates';
import { colors, fonts, MAX_WIDTH } from '@/theme';

export default function InboxScreen() {
  const { messages, me, findUser, findQuest } = useQuests();
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const rows = conversations(messages, me)
    .map((c) => ({ ...c, name: findUser(c.userId)?.name ?? 'Unknown', quest: findQuest(c.questId)?.title ?? 'Quest' }))
    .filter((c) => c.name.toLowerCase().includes(query));

  return (
    <View style={styles.fill}>
      <Banner title="Inbox">
        <TextInput
          accessibilityLabel="Search for people"
          placeholder="Search for people.."
          placeholderTextColor={colors.muted}
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />
      </Banner>
      <FlatList
        data={rows}
        keyExtractor={(row) => `${row.questId}/${row.userId}`}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Empty title={query ? 'No one by that name.' : 'No messages yet.'} />}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              router.push({ pathname: '/chat/[questId]/[userId]', params: { questId: item.questId, userId: item.userId } })
            }
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <Avatar name={item.name} size={56} />
            <View style={styles.text}>
              <Text style={styles.name}>{item.name}</Text>
              <Text numberOfLines={1} style={styles.small}>
                {item.last.from === me ? 'You: ' : ''}
                {item.last.text}
              </Text>
              <Text numberOfLines={1} style={styles.small}>
                {item.quest}
              </Text>
            </View>
            <Text style={styles.small}>{formatStamp(item.last.sentAt)}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  search: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 8,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.ink,
  },
  list: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', padding: 12 },
  row: { flexDirection: 'row', gap: 14, padding: 10, borderRadius: 10 },
  pressed: { backgroundColor: colors.sand },
  text: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink },
  small: { fontFamily: fonts.body, fontSize: 12, lineHeight: 18, color: colors.ink },
});
