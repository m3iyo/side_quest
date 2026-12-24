import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { authMessage, useAuth } from '@/auth/AuthProvider';
import { Button, Field, Screen } from '@/components/ui';
import { checkEmail, hasErrors } from '@/lib/validation';
import { colors, fonts } from '@/theme';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (busy) return;
    const next = { email: checkEmail(email), password: password ? undefined : 'Enter your password' };
    setErrors(next);
    if (hasErrors(next)) return;
    setBusy(true);
    try {
      await signIn(email, password);
    } catch (error) {
      setErrors({ form: authMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen background={colors.gold} contentStyle={styles.content}>
      <View style={styles.brand}>
        <Text style={styles.welcome}>Welcome to</Text>
        <Text accessibilityRole="header" style={styles.name}>
          SideQuest
        </Text>
      </View>
      <Field
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
        fieldColor={colors.goldLight}
        errorColor={colors.link}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <Field
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        fieldColor={colors.goldLight}
        errorColor={colors.link}
        autoCapitalize="none"
        autoComplete="current-password"
        secureTextEntry
        onSubmitEditing={submit}
      />
      {errors.form ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {errors.form}
        </Text>
      ) : null}
      <Button label={busy ? 'Logging in…' : 'Log in'} onPress={submit} disabled={busy} color={colors.blue} textColor={colors.white} square />
      <Text style={styles.signup}>
        Don’t have an account?{' '}
        <Link href="/signup" style={styles.link}>
          Sign up here
        </Link>
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: 'center', maxWidth: 420 },
  brand: { alignItems: 'center', marginBottom: 16 },
  welcome: { fontFamily: fonts.medium, fontSize: 24, color: colors.ink },
  name: { fontFamily: fonts.title, fontSize: 52, color: colors.ink },
  error: { fontFamily: fonts.medium, fontSize: 14, color: colors.link },
  signup: { fontFamily: fonts.body, fontSize: 14, textAlign: 'center', color: colors.ink },
  link: { fontFamily: fonts.bold, color: colors.link },
});
