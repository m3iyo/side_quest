import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { BackHandler, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { authMessage, useAuth } from '@/auth/AuthProvider';
import { Button, Field, goBack, IconButton, Screen, Segments, Title } from '@/components/ui';
import { checkSignupStep, hasErrors, type Errors, type SignupForm } from '@/lib/validation';
import { colors, fonts } from '@/theme';

const STEPS = [
  { bar: 'Account Details', title: 'Tell us a bit about yourself.', body: 'Let’s start with your full legal name as it appears on your government-issued ID.' },
  { bar: 'Account Details', title: 'Tell us a bit more about yourself.', body: 'Fill out your profile to let everyone know you better.' },
  { bar: 'Information', title: 'Create your login.', body: 'You’ll use this when you log in to SideQuest.' },
  { bar: 'Authentication', title: 'Add a photo of your ID.', body: 'Choose a clear photo of the front of your government-issued ID.' },
];
const ID_TYPES = ['SSS', 'Passport', 'National ID'].map((value) => ({ value, label: value }));
const EMPTY: SignupForm = { firstName: '', lastName: '', birthdate: '', bio: '', email: '', password: '' };
const onBlue = { fieldColor: colors.blueField, labelColor: colors.white, errorColor: '#FFE1DC' };

export default function SignupScreen() {
  const { signUp } = useAuth();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors<SignupForm>>({});
  const [formError, setFormError] = useState<string>();
  const [idType, setIdType] = useState('');
  const [photo, setPhoto] = useState<string>();
  const [busy, setBusy] = useState(false);

  // Android's back button should go to the previous step, not leave signup.
  useEffect(() => {
    if (step === 0) return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!busy) setStep(step - 1);
      return true;
    });
    return () => listener.remove();
  }, [step, busy]);

  const bind = (key: keyof SignupForm) => ({
    ...onBlue,
    value: form[key],
    error: errors[key],
    onChangeText: (value: string) => {
      setForm((f) => ({ ...f, [key]: value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    },
  });

  async function next() {
    if (busy) return;
    const found = checkSignupStep(step, form);
    setErrors(found);
    setFormError(undefined);
    if (hasErrors(found)) return;
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    setBusy(true);
    try {
      await signUp(form);
    } catch (error) {
      setFormError(authMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function choosePhoto() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
      if (!result.canceled) setPhoto(result.assets[0].uri);
    } catch (error) {
      console.warn('Could not open the photo library', error);
      setFormError('We couldn’t open your photos. You can skip this step for now.');
    }
  }

  const current = STEPS[step];
  const header = (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        {step > 0 ? (
          <IconButton icon="chevron-left" label="Previous step" onPress={() => !busy && setStep(step - 1)} />
        ) : (
          <View style={styles.spacer} />
        )}
        <Text style={styles.barTitle}>{current.bar}</Text>
        <IconButton icon="close" label="Close sign up" onPress={() => !busy && goBack()} />
      </View>
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={`Step ${step + 1} of ${STEPS.length}`}
        style={styles.track}
      >
        <View style={[styles.progress, { width: `${((step + 1) / STEPS.length) * 100}%` }]} />
      </View>
    </View>
  );

  return (
    <Screen background={colors.blue} header={header}>
      <Title color={colors.white}>{current.title}</Title>
      <Text style={styles.intro}>{current.body}</Text>

      {step === 0 ? (
        <>
          <Field label="First Name" placeholder="Enter your first name" autoComplete="given-name" {...bind('firstName')} />
          <Field label="Last Name" placeholder="Enter your last name" autoComplete="family-name" {...bind('lastName')} />
        </>
      ) : null}

      {step === 1 ? (
        <>
          <Field
            label="When were you born?"
            hint="You need to be at least 16 years old to use the app. Your birthday isn’t shown to other people."
            placeholder="YYYY-MM-DD"
            keyboardType="numbers-and-punctuation"
            maxLength={10}
            {...bind('birthdate')}
          />
          <Field
            label="Describe yourself (optional)"
            hint="Share your skills, strengths, experience or the things you’re interested in."
            multiline
            maxLength={500}
            {...bind('bio')}
          />
        </>
      ) : null}

      {step === 2 ? (
        <>
          <Field label="Email" placeholder="Enter your email" autoCapitalize="none" autoComplete="email" keyboardType="email-address" {...bind('email')} />
          <Field label="Password" placeholder="At least 8 characters" autoCapitalize="none" autoComplete="new-password" secureTextEntry {...bind('password')} />
        </>
      ) : null}

      {step === 3 ? (
        <>
          <Segments options={ID_TYPES} value={idType} onChange={setIdType} />
          <Pressable accessibilityRole="button" accessibilityLabel={photo ? 'Change ID photo' : 'Choose an ID photo'} onPress={choosePhoto} style={styles.upload}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.photo} resizeMode="contain" accessibilityLabel="Your chosen ID photo" />
            ) : (
              <>
                <MaterialIcons name="photo-camera" size={96} color={colors.ink} />
                <Text style={styles.uploadText}>Choose an image</Text>
              </>
            )}
          </Pressable>
          <Text style={styles.intro}>
            ID checks aren’t available yet. You can skip this step, and any photo you choose stays on your device.
          </Text>
        </>
      ) : null}

      {formError ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {formError}
        </Text>
      ) : null}
      <Button
        label={busy ? 'Creating account…' : step === STEPS.length - 1 ? 'Create account' : 'Next'}
        onPress={next}
        disabled={busy}
        color={colors.gold}
        square
        style={styles.next}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.blueBar, borderBottomWidth: 1, borderColor: colors.line },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, minHeight: 56 },
  barTitle: { fontFamily: fonts.bold, fontSize: 18, color: colors.ink },
  spacer: { width: 44 },
  track: { height: 12, backgroundColor: '#EAE0C3', borderTopWidth: 1, borderColor: colors.line },
  progress: { height: '100%', backgroundColor: colors.gold },
  intro: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.white },
  upload: {
    minHeight: 210,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.blueField,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  uploadText: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
  photo: { width: '100%', height: 210 },
  error: { fontFamily: fonts.medium, fontSize: 14, color: onBlue.errorColor },
  next: { marginTop: 16 },
});
