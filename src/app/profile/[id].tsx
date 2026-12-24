import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useAuth } from '@/auth/AuthProvider';
import { Avatar, BackButton, Body, Button, Empty, Label, NotFound, Screen, Small, Stars, Title } from '@/components/ui';
import { averageRating } from '@/data/reducer';
import { useQuests } from '@/data/QuestProvider';
import { colors } from '@/theme';

const count = (n: number, verb: string) => `${verb} ${n} ${n === 1 ? 'quest' : 'quests'}`;

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { me, quests, reviews, findUser } = useQuests();
  const { signOut } = useAuth();
  const [failed, setFailed] = useState(false);
  const user = findUser(id);
  if (!user) return <NotFound what="person" />;

  const rating = averageRating(reviews, id);
  const received = reviews.filter((r) => r.to === id);

  return (
    <Screen>
      <BackButton />
      <Title>Profile</Title>
      <View style={styles.person}>
        <Avatar name={user.name} size={96} />
        <View style={styles.about}>
          {rating ? <Stars rating={rating} size={22} /> : <Small>No reviews yet</Small>}
          <Label>{user.name}</Label>
          <Small>{count(quests.filter((q) => q.adventurerId === id && q.status === 'done').length, 'Finished')}</Small>
          <Small>{count(quests.filter((q) => q.posterId === id).length, 'Posted')}</Small>
        </View>
      </View>
      <Label>Bio</Label>
      <View style={[styles.box, { backgroundColor: colors.white }]}>
        <Body>{user.bio}</Body>
      </View>
      <Label>Message Board</Label>
      {received.length === 0 ? <Empty title="No reviews yet." /> : null}
      {received.map((review) => {
        const author = findUser(review.from)?.name ?? 'Someone';
        return (
          <View key={review.id} style={[styles.box, { backgroundColor: colors.lime }]}>
            <View style={styles.reviewer}>
              <Avatar name={author} size={36} />
              <View style={styles.about}>
                <Label>{author}</Label>
              </View>
              <Stars rating={review.rating} size={16} />
            </View>
            {review.text ? <Body>{review.text}</Body> : null}
          </View>
        );
      })}
      {id === me ? (
        <Button label="Log out" color={colors.chip} onPress={() => signOut().catch(() => setFailed(true))} />
      ) : null}
      {failed ? <Small>We couldn’t log you out. Please try again.</Small> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  person: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  about: { flex: 1, minWidth: 0 },
  box: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 14, gap: 10 },
  reviewer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
