import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { QuestFacts } from '@/components/quest';
import { Avatar, BackButton, Body, Button, Divider, Empty, Label, NotFound, Screen, Segments, Small, Stars, Title } from '@/components/ui';
import { averageRating, canReview, otherParty } from '@/data/reducer';
import { useQuests } from '@/data/QuestProvider';
import { formatDate } from '@/lib/dates';
import { colors, fonts } from '@/theme';

type Tab = 'details' | 'adventurers';

const openProfile = (id: string) => router.push({ pathname: '/profile/[id]', params: { id } });
const openChat = (questId: string, userId: string) =>
  router.push({ pathname: '/chat/[questId]/[userId]', params: { questId, userId } });

/** One screen for every stage of a quest. The Flutter app had four near-copies. */
export default function QuestScreen() {
  const params = useLocalSearchParams<{ id: string; tab?: string }>();
  const store = useQuests();
  const { me, findUser, reviews } = store;
  const [tab, setTab] = useState<Tab>(params.tab === 'adventurers' ? 'adventurers' : 'details');
  const quest = store.findQuest(params.id);
  if (!quest) return <NotFound what="quest" />;

  const isPoster = quest.posterId === me;
  const choosing = isPoster && quest.status === 'open';
  const applied = quest.applicantIds.includes(me);
  const other = otherParty(quest, me);
  // Posters see their adventurer here; everyone else sees who posted the quest.
  const person = findUser(isPoster ? (quest.adventurerId ?? '') : quest.posterId);
  const personLabel = !isPoster ? 'Quest by' : quest.status === 'done' ? 'Completed by' : 'Adventurer is working!';
  const review = reviews.find((r) => r.questId === quest.id && r.to === me);

  return (
    <Screen>
      <BackButton />
      <View>
        <Small>Posted {formatDate(quest.postedOn)}</Small>
        <Title>{quest.title}</Title>
      </View>

      {choosing ? (
        <Segments<Tab>
          options={[
            { value: 'details', label: 'Details' },
            { value: 'adventurers', label: `Adventurers (${quest.applicantIds.length})` },
          ]}
          value={tab}
          onChange={setTab}
        />
      ) : null}

      {review ? (
        <>
          <Label>{isPoster ? 'Your adventurer left a message!' : 'Your quest master left a message!'}</Label>
          <View style={styles.message}>
            <Stars rating={review.rating} />
            <Body>{review.text}</Body>
          </View>
        </>
      ) : null}

      {choosing && tab === 'adventurers' ? (
        <>
          {quest.applicantIds.length ? (
            <Label>
              {quest.applicantIds.length === 1 ? '1 adventurer is waiting...' : `${quest.applicantIds.length} adventurers are waiting...`}
            </Label>
          ) : (
            <Empty title="No one has applied yet." body="We’ll list adventurers here when they do." />
          )}
          {quest.applicantIds.map((id) => {
            const user = findUser(id);
            const rating = averageRating(reviews, id);
            if (!user) return null;
            return (
              <View key={id} style={styles.applicant}>
                <View style={styles.person}>
                  <Avatar name={user.name} size={52} />
                  <View style={styles.grow}>
                    <Label>{user.name}</Label>
                    {rating ? <Stars rating={rating} /> : <Small>No reviews yet</Small>}
                  </View>
                </View>
                <Body>{user.bio}</Body>
                <View style={styles.actions}>
                  <Button label="Accept Adventurer" color={colors.lime} style={styles.grow} onPress={() => store.accept(quest.id, id)} />
                  <Button label="Message" style={styles.grow} onPress={() => openChat(quest.id, id)} />
                </View>
                <Pressable accessibilityRole="button" onPress={() => openProfile(id)} style={styles.linkBox}>
                  <Text style={styles.link}>View Profile</Text>
                </Pressable>
              </View>
            );
          })}
        </>
      ) : (
        <>
          <Label>Quest Details</Label>
          <QuestFacts quest={quest} />
          <Body>{quest.description}</Body>
          {person ? (
            <>
              <Divider />
              <Label>{personLabel}</Label>
              <Pressable accessibilityRole="button" accessibilityLabel={`View ${person.name}’s profile`} onPress={() => openProfile(person.id)} style={styles.person}>
                <Avatar name={person.name} />
                <Body>{person.name}</Body>
              </Pressable>
              <Label>{isPoster ? 'About your adventurer' : 'About your quest master'}</Label>
              <Body>{person.bio}</Body>
            </>
          ) : null}

          {!isPoster && quest.status === 'open' ? (
            <Button label={applied ? 'Applied' : 'Apply'} disabled={applied} onPress={() => store.apply(quest.id)} />
          ) : null}
          {isPoster && quest.status === 'active' ? (
            <Button label="Mark as Done" color={colors.lime} onPress={() => store.finish(quest.id)} />
          ) : null}
          {canReview(store, quest.id, me) ? (
            <Button label="Leave a review" color={colors.lime} onPress={() => router.push({ pathname: '/review/[id]', params: { id: quest.id } })} />
          ) : null}
          {other || !isPoster ? <Button label="Message" onPress={() => openChat(quest.id, other ?? quest.posterId)} /> : null}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  message: { backgroundColor: colors.lime, borderWidth: 1, borderColor: colors.line, borderRadius: 12, padding: 16, gap: 8 },
  applicant: { backgroundColor: colors.sand, borderWidth: 1, borderColor: colors.line, borderRadius: 12, padding: 16, gap: 10 },
  person: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  grow: { flexGrow: 1 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  linkBox: { alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 16 },
  link: { fontFamily: fonts.medium, fontSize: 13, textDecorationLine: 'underline', color: colors.ink },
});
