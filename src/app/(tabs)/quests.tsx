import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { QuestCard } from '@/components/quest';
import { Banner, Button, Divider, Empty, Heading, Screen, Segments } from '@/components/ui';
import { otherParty } from '@/data/reducer';
import { useQuests } from '@/data/QuestProvider';
import type { Quest } from '@/data/types';
import { colors } from '@/theme';

type Tab = 'posts' | 'activity' | 'history';
const TABS: { value: Tab; label: string }[] = [
  { value: 'posts', label: 'My post' },
  { value: 'activity', label: 'Activity' },
  { value: 'history', label: 'History' },
];

export default function QuestsScreen() {
  const { quests, me, findUser } = useQuests();
  const [tab, setTab] = useState<Tab>('posts');
  const name = (id?: string) => (id && findUser(id)?.name) || 'Someone';

  const mine = quests.filter((q) => q.posterId === me);
  const open = mine.filter((q) => q.status === 'open');
  const active = mine.filter((q) => q.status === 'active');
  const working = quests.filter((q) => q.status === 'active' && q.adventurerId === me);
  const waiting = quests.filter((q) => q.status === 'open' && q.applicantIds.includes(me));
  const done = quests.filter((q) => q.status === 'done' && otherParty(q, me));

  const details = (quest: Quest) => router.push({ pathname: '/quest/[id]', params: { id: quest.id } });
  const activeCard = (quest: Quest, subtitle: string) => (
    <QuestCard key={quest.id} quest={quest} color={colors.blueCard} subtitle={subtitle}>
      <Button
        label="Message"
        style={styles.grow}
        onPress={() =>
          router.push({ pathname: '/chat/[questId]/[userId]', params: { questId: quest.id, userId: otherParty(quest, me)! } })
        }
      />
      <Button label="View Details" color={colors.blueCard} style={styles.grow} onPress={() => details(quest)} />
    </QuestCard>
  );

  return (
    <Screen header={<Banner title="JobQuests" />}>
      <Segments options={TABS} value={tab} onChange={setTab} />

      {tab === 'posts' ? (
        <>
          {mine.length === 0 ? <Empty title="You haven’t posted a quest yet." body="Tap Post to hire an adventurer." /> : null}
          {open.length ? <Heading>Choose an adventurer!</Heading> : null}
          {open.map((quest) => (
            <QuestCard key={quest.id} quest={quest} color={colors.coral}>
              <Button
                label={quest.applicantIds.length ? 'Pick an Adventurer' : 'No applicants yet'}
                style={styles.grow}
                onPress={() => router.push({ pathname: '/quest/[id]', params: { id: quest.id, tab: 'adventurers' } })}
              />
            </QuestCard>
          ))}
          {open.length && active.length ? <Divider /> : null}
          {active.length ? <Heading>Adventurer is working on...</Heading> : null}
          {active.map((quest) => activeCard(quest, `Adventurer ${name(quest.adventurerId)} is working on this`))}
        </>
      ) : null}

      {tab === 'activity' ? (
        <>
          {working.length + waiting.length === 0 ? <Empty title="No quests in progress." body="Apply to one from the Mission Board." /> : null}
          {working.length ? <Heading>I’m working on this...</Heading> : null}
          {working.map((quest) => activeCard(quest, `Quest by ${name(quest.posterId)}`))}
          {waiting.length ? <Heading>Waiting to hear back...</Heading> : null}
          {waiting.map((quest) => (
            <QuestCard key={quest.id} quest={quest} color={colors.blueWeek} subtitle={`Quest by ${name(quest.posterId)}`}>
              <Button label="View Details" color={colors.blueWeek} style={styles.grow} onPress={() => details(quest)} />
            </QuestCard>
          ))}
        </>
      ) : null}

      {tab === 'history' ? (
        done.length ? (
          <View style={styles.list}>
            <Heading>Turning back time...</Heading>
            {done.map((quest) => (
              <QuestCard key={quest.id} quest={quest} color={colors.mint} subtitle={`Quest by ${name(quest.posterId)}`}>
                <Button label="View Details" color={colors.mint} style={styles.grow} onPress={() => details(quest)} />
              </QuestCard>
            ))}
          </View>
        ) : (
          <Empty title="No finished quests yet." />
        )
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({ grow: { flexGrow: 1 }, list: { gap: 16 } });
