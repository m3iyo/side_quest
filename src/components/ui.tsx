import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { useState, type ComponentProps, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, MAX_WIDTH } from '@/theme';

export type IconName = ComponentProps<typeof MaterialIcons>['name'];

export function goBack() {
  // A shared link opens with no history behind it.
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

type ScreenProps = { children: ReactNode; header?: ReactNode; background?: string; contentStyle?: StyleProp<ViewStyle> };

/** Scrolling page that respects notches, the keyboard and wide windows. */
export function Screen({ children, header, background = colors.cream, contentStyle }: ScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={[styles.fill, { backgroundColor: background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {header}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.page,
          { paddingTop: header ? 20 : insets.top + 24, paddingBottom: insets.bottom + 32 },
          contentStyle,
        ]}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/** The sand-coloured banner at the top of each tab. */
export function Banner({ title, children }: { title?: string; children?: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.banner, { paddingTop: insets.top + 36 }]}>
      <View style={styles.bannerInner}>
        {title ? <Title>{title}</Title> : null}
        {children}
      </View>
    </View>
  );
}

export const Title = ({ children, color = colors.ink }: { children: ReactNode; color?: string }) => (
  <Text accessibilityRole="header" style={[styles.title, { color }]}>
    {children}
  </Text>
);

export const Heading = ({ children }: { children: ReactNode }) => (
  <Text accessibilityRole="header" style={styles.heading}>
    {children}
  </Text>
);

export const Label = ({ children }: { children: ReactNode }) => <Text style={styles.label}>{children}</Text>;
export const Body = ({ children }: { children: ReactNode }) => <Text style={styles.body}>{children}</Text>;
export const Small = ({ children }: { children: ReactNode }) => <Text style={styles.small}>{children}</Text>;
export const Divider = () => <View style={styles.divider} />;

type ButtonProps = {
  label: string;
  onPress: () => void;
  color?: string;
  textColor?: string;
  disabled?: boolean;
  square?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, color = colors.orange, textColor = colors.line, disabled, square, style }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: color, borderRadius: square ? 7 : 24 },
        (pressed || disabled) && styles.dim,
        style,
      ]}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

type IconButtonProps = { icon: IconName; label: string; onPress: () => void; color?: string; size?: number };

export function IconButton({ icon, label, onPress, color = colors.ink, size = 28 }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, pressed && styles.dim]}
    >
      <MaterialIcons name={icon} size={size} color={color} />
    </Pressable>
  );
}

export function BackButton() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      onPress={goBack}
      style={({ pressed }) => [styles.back, pressed && styles.dim]}
    >
      <MaterialIcons name="chevron-left" size={28} color={colors.white} />
    </Pressable>
  );
}

type FieldProps = TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
  fieldColor?: string;
  labelColor?: string;
  errorColor?: string;
};

export function Field({
  label,
  hint,
  error,
  fieldColor = colors.white,
  labelColor = colors.ink,
  errorColor = colors.error,
  secureTextEntry,
  multiline,
  style,
  ...input
}: FieldProps) {
  const [hidden, setHidden] = useState(true);
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      {hint ? <Text style={[styles.small, { color: labelColor }]}>{hint}</Text> : null}
      <View style={[styles.inputBox, { backgroundColor: fieldColor }, error ? { borderColor: errorColor, borderWidth: 2 } : null]}>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={colors.muted}
          secureTextEntry={secureTextEntry && hidden}
          multiline={multiline}
          style={[styles.input, multiline && styles.multiline, style]}
          {...input}
        />
        {secureTextEntry ? (
          <IconButton
            icon={hidden ? 'visibility-off' : 'visibility'}
            label={hidden ? 'Show password' : 'Hide password'}
            onPress={() => setHidden(!hidden)}
            size={22}
          />
        ) : null}
      </View>
      {error ? (
        <Text accessibilityRole="alert" style={[styles.small, { color: errorColor }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

type SegmentsProps<T extends string> = { options: { value: T; label: string }[]; value: T; onChange: (value: T) => void };

export function Segments<T extends string>({ options, value, onChange }: SegmentsProps<T>) {
  return (
    <View accessibilityRole="tablist" style={styles.segments}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          accessibilityRole="tab"
          accessibilityState={{ selected: option.value === value }}
          onPress={() => onChange(option.value)}
          style={[styles.segment, option.value === value && styles.segmentOn]}
        >
          <Text style={styles.segmentText}>{option.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
  return (
    <View aria-hidden style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.avatarText, { fontSize: size * 0.36 }]}>{initials}</Text>
    </View>
  );
}

export function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`${rating.toFixed(1)} out of 5 stars`} style={styles.row}>
      {[1, 2, 3, 4, 5].map((n) => (
        <MaterialIcons key={n} name={rating >= n - 0.25 ? 'star' : rating >= n - 0.75 ? 'star-half' : 'star-border'} size={size} color={colors.star} />
      ))}
    </View>
  );
}

export function Empty({ title, body }: { title: string; body?: string }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.label}>{title}</Text>
      {body ? <Text style={[styles.small, styles.center]}>{body}</Text> : null}
    </View>
  );
}

export function NotFound({ what }: { what: string }) {
  return (
    <Screen>
      <BackButton />
      <Empty title={`We couldn’t find that ${what}.`} body="It may have been removed, or the link is wrong." />
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  page: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 20, gap: 16, flexGrow: 1 },
  banner: { backgroundColor: colors.sand, borderBottomWidth: 1, borderColor: colors.ink, paddingBottom: 16 },
  bannerInner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 20, gap: 12 },
  title: { fontFamily: fonts.title, fontSize: 34 },
  heading: { fontFamily: fonts.title, fontSize: 20, color: colors.ink },
  label: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink },
  body: { fontFamily: fonts.body, fontSize: 14, lineHeight: 22, color: colors.ink },
  small: { fontFamily: fonts.body, fontSize: 12, lineHeight: 18, color: colors.ink },
  center: { textAlign: 'center' },
  divider: { height: 1, backgroundColor: colors.ink },
  button: {
    minHeight: 46,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { fontFamily: fonts.medium, fontSize: 15, textAlign: 'center' },
  dim: { opacity: 0.55 },
  iconButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  back: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: { gap: 6 },
  inputBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.line, borderRadius: 8 },
  input: { flex: 1, minWidth: 0, minHeight: 50, paddingHorizontal: 12, fontFamily: fonts.body, fontSize: 15, color: colors.ink },
  multiline: { minHeight: 120, paddingTop: 12, textAlignVertical: 'top' },
  segments: { flexDirection: 'row', gap: 10 },
  segment: {
    flex: 1,
    minHeight: 46,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.chip,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentOn: { backgroundColor: colors.orange },
  segmentText: { fontFamily: fonts.medium, fontSize: 15, color: colors.ink },
  avatar: { backgroundColor: colors.blueWeek, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.bold, color: colors.ink },
  row: { flexDirection: 'row' },
  empty: { alignItems: 'center', gap: 6, paddingVertical: 28, paddingHorizontal: 12 },
});
