import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Avatar, Button, Field, goBack, IconButton, Label, NotFound, Screen, Small } from '@/components/ui';
import { canReview, otherParty } from '@/data/reducer';
import { useQuests } from '@/data/QuestProvider';
import { colors } from '@/theme';

export default function ReviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const store = useQuests();
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [error, setError] = useState(false);
  // Checked once, so the screen doesn't change while it closes after submitting.
  const [allowed] = useState(() => canReview(store, id, store.me));
  const quest = store.findQuest(id);
  const user = quest && store.findUser(otherParty(quest, store.me) ?? '');
  if (!quest || !user || !allowed) return <NotFound what="review" />;

  function submit() {
    if (!rating) {
      setError(true);
      return;
    }
    store.review(id, user!.id, rating, text.trim());
    goBack();
  }

  return (
    <Screen>
      <View style={styles.close}>
        <IconButton icon="close" label="Close" onPress={goBack} />
      </View>
      <View style={styles.person}>
        <Avatar name={user.name} size={110} />
        <Label>{user.name}</Label>
        <Small>{quest.title}</Small>
      </View>
      <View style={styles.person}>
        <Label>Rate your experience</Label>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable
              key={n}
              accessibilityRole="button"
              accessibilityLabel={`${n} ${n === 1 ? 'star' : 'stars'}`}
              accessibilityState={{ selected: rating === n }}
              onPress={() => {
                setRating(n);
                setError(false);
              }}
              style={styles.star}
            >
              <MaterialIcons name={n <= rating ? 'star' : 'star-border'} size={40} color={colors.star} />
            </Pressable>
          ))}
        </View>
        {error ? <Small>Choose a rating first.</Small> : null}
      </View>
      <Field label="Leave a review!" multiline maxLength={500} value={text} onChangeText={setText} />
      <Button label="Done" color={colors.lime} onPress={submit} style={styles.done} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  close: { alignItems: 'flex-end' },
  person: { alignItems: 'center', gap: 8 },
  stars: { flexDirection: 'row' },
  star: { padding: 6 },
  done: { alignSelf: 'center', minWidth: 140 },
});
