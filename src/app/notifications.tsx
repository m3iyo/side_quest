import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { BackButton, Body, Divider, Empty, Label, Screen, Small, Title } from '@/components/ui';
import { useQuests } from '@/data/QuestProvider';
import { formatDate } from '@/lib/dates';
import { colors } from '@/theme';

export default function NotificationsScreen() {
  const { notices } = useQuests();
  return (
    <Screen>
      <BackButton />
      <Title>Notifications</Title>
      <Body>Updates on the quests you’ve joined and posted.</Body>
      <Divider />
      {notices.length === 0 ? <Empty title="You’re all caught up." /> : null}
      {notices.map((notice) => (
        <Link key={notice.id} href={{ pathname: '/quest/[id]', params: { id: notice.questId } }} asChild>
          <Pressable style={styles.notice}>
            <View style={styles.top}>
              <Label>{notice.title}</Label>
              <Small>{formatDate(notice.date)}</Small>
            </View>
            <Small>{notice.body}</Small>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  notice: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 14, gap: 4 },
  top: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
});
