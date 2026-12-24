import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QuestCard } from '@/components/quest';
import { Button, goBack, IconButton, NotFound } from '@/components/ui';
import { canReview } from '@/data/reducer';
import { useQuests } from '@/data/QuestProvider';
import { formatStamp } from '@/lib/dates';
import { colors, fonts, MAX_WIDTH } from '@/theme';

export default function ChatScreen() {
  const { questId, userId } = useLocalSearchParams<{ questId: string; userId: string }>();
  const store = useQuests();
  const { me } = store;
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const quest = store.findQuest(questId);
  const user = store.findUser(userId);
  if (!quest || !user || userId === me) return <NotFound what="conversation" />;

  // Newest first, because the list is drawn upside down to stay at the bottom.
  const thread = store.messages
    .filter((m) => m.questId === questId && ((m.from === userId && m.to === me) || (m.from === me && m.to === userId)))
    .reverse();

  function send() {
    if (!text.trim()) return;
    store.send(questId, userId, text);
    setText('');
  }

  const isPoster = quest.posterId === me;
  let action = null;
  if (canReview(store, quest.id, me) && (quest.adventurerId === userId || quest.posterId === userId)) {
    action = <Button label="Leave a review" color={colors.lime} style={styles.grow} onPress={() => router.push({ pathname: '/review/[id]', params: { id: quest.id } })} />;
  } else if (isPoster && quest.status === 'open' && quest.applicantIds.includes(userId)) {
    action = <Button label="Accept Adventurer" color={colors.lime} style={styles.grow} onPress={() => store.accept(quest.id, userId)} />;
  } else if (isPoster && quest.status === 'active' && quest.adventurerId === userId) {
    action = <Button label="Mark as Done" color={colors.lime} style={styles.grow} onPress={() => store.finish(quest.id)} />;
  } else if (!isPoster && quest.status === 'open' && quest.applicantIds.includes(me)) {
    action = <Button label="Pending Quest..." color={colors.blueCard} disabled style={styles.grow} onPress={() => {}} />;
  }

  return (
    <KeyboardAvoidingView style={[styles.fill, { paddingTop: insets.top }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.column}>
        <View style={styles.header}>
          <IconButton icon="chevron-left" label="Go back" onPress={goBack} />
          <Text accessibilityRole="header" style={styles.name}>
            {user.name}
          </Text>
        </View>
        <View style={styles.card}>
          <QuestCard quest={quest} color={colors.blueCard}>
            {action}
          </QuestCard>
        </View>
        {thread.length === 0 ? (
          <View style={styles.start}>
            <Text style={styles.stamp}>Say hello to start the conversation.</Text>
          </View>
        ) : (
          <FlatList
            inverted
            data={thread}
            keyExtractor={(m) => m.id}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.thread}
            renderItem={({ item }) => (
              <View style={item.from === me ? styles.mine : styles.theirs}>
                <View style={[styles.bubble, { backgroundColor: item.from === me ? colors.orange : colors.bubble }]}>
                  <Text style={styles.text}>{item.text}</Text>
                </View>
                <Text style={styles.stamp}>{formatStamp(item.sentAt)}</Text>
              </View>
            )}
          />
        )}
        <View style={[styles.composer, { paddingBottom: insets.bottom + 10 }]}>
          <TextInput
            accessibilityLabel="Write a message"
            placeholder="Write a message"
            placeholderTextColor={colors.muted}
            value={text}
            onChangeText={setText}
            onSubmitEditing={send}
            submitBehavior="submit"
            maxLength={2000}
            style={styles.input}
          />
          <IconButton icon="send" label="Send message" onPress={send} color={colors.blue} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.cream },
  column: { flex: 1, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, minHeight: 56 },
  name: { fontFamily: fonts.bold, fontSize: 16, color: colors.ink },
  card: { paddingHorizontal: 12 },
  grow: { flexGrow: 1 },
  start: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  thread: { padding: 16, gap: 12 },
  mine: { alignSelf: 'flex-end', alignItems: 'flex-end', maxWidth: '80%' },
  theirs: { alignSelf: 'flex-start', alignItems: 'flex-start', maxWidth: '80%' },
  bubble: { borderWidth: 1, borderColor: colors.line, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  text: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.ink },
  stamp: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 4 },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 6, padding: 10, borderTopWidth: 1, borderColor: colors.line, backgroundColor: colors.white },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 24,
    paddingHorizontal: 18,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.ink,
  },
});
