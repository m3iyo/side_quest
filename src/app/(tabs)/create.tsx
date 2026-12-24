import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Banner, Button, Field, Screen } from '@/components/ui';
import { useQuests } from '@/data/QuestProvider';
import { dayOffset } from '@/lib/dates';
import { checkQuest, hasErrors, type Errors, type QuestForm } from '@/lib/validation';

const EMPTY: QuestForm = { title: '', description: '', price: '', location: '', date: '', startTime: '', endTime: '' };

export default function CreateScreen() {
  const { post } = useQuests();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors<QuestForm>>({});

  const bind = (key: keyof QuestForm) => ({
    value: form[key],
    error: errors[key],
    onChangeText: (value: string) => {
      setForm((f) => ({ ...f, [key]: value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    },
  });

  function submit() {
    const found = checkQuest(form);
    setErrors(found);
    if (hasErrors(found)) return;
    post(
      {
        title: form.title.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        location: form.location.trim(),
        startDate: form.date,
        endDate: form.date,
        startTime: form.startTime,
        endTime: form.endTime,
      },
      dayOffset(0),
    );
    setForm(EMPTY);
    router.navigate('/quests');
  }

  return (
    <Screen header={<Banner title={'Hire an\nAdventurer!'} />}>
      <Field label="Quest Name" maxLength={60} {...bind('title')} />
      <Field label="Task Description" multiline maxLength={1000} {...bind('description')} />
      <Field label="Location" placeholder="Molo, Iloilo City" maxLength={100} {...bind('location')} />
      <View style={styles.row}>
        <View style={styles.half}>
          <Field label="Pay (Php)" placeholder="1500" keyboardType="decimal-pad" maxLength={9} {...bind('price')} />
        </View>
        <View style={styles.half}>
          <Field label="Date" placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" maxLength={10} {...bind('date')} />
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.half}>
          <Field label="Start Time" placeholder="10:00" keyboardType="numbers-and-punctuation" maxLength={5} {...bind('startTime')} />
        </View>
        <View style={styles.half}>
          <Field label="End Time" placeholder="13:00" keyboardType="numbers-and-punctuation" maxLength={5} {...bind('endTime')} />
        </View>
      </View>
      <Button label="Post" onPress={submit} style={styles.post} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 16 },
  half: { flex: 1, minWidth: 0 },
  post: { alignSelf: 'flex-end', minWidth: 130, marginTop: 8 },
});
