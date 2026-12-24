import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Quest } from '@/data/types';
import { formatDate, formatTimeRange } from '@/lib/dates';
import { colors, fonts } from '@/theme';
import type { IconName } from './ui';

export const formatPrice = (price: number) => `Php ${price.toLocaleString('en-US')}`;

const dates = (q: Quest) =>
  q.startDate === q.endDate ? formatDate(q.startDate) : `${formatDate(q.startDate)} - ${formatDate(q.endDate)}`;

function Fact({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={styles.fact}>
      <MaterialIcons name={icon} size={18} color={colors.ink} />
      <Text style={styles.factText}>{text}</Text>
    </View>
  );
}

export function QuestFacts({ quest, hidePrice }: { quest: Quest; hidePrice?: boolean }) {
  return (
    <View style={styles.facts}>
      {hidePrice ? null : <Fact icon="payments" text={formatPrice(quest.price)} />}
      <Fact icon="location-on" text={quest.location} />
      <Fact icon="calendar-month" text={dates(quest)} />
      <Fact icon="schedule" text={formatTimeRange(quest.startTime, quest.endTime)} />
    </View>
  );
}

type CardProps = {
  quest: Quest;
  color: string;
  /** Line under the title, such as who posted it. */
  subtitle?: ReactNode;
  showPrice?: boolean;
  showDescription?: boolean;
  linked?: boolean;
  children?: ReactNode;
};

export function QuestCard({ quest, color, subtitle, showPrice, showDescription, linked = true, children }: CardProps) {
  const title = <Text style={styles.title}>{quest.title}</Text>;
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <View style={styles.top}>
        <View style={styles.titleBox}>
          {linked ? <Link href={{ pathname: '/quest/[id]', params: { id: quest.id } }}>{title}</Link> : title}
        </View>
        {showPrice ? <Text style={styles.price}>{formatPrice(quest.price)}</Text> : null}
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      <QuestFacts quest={quest} hidePrice={showPrice} />
      {showDescription ? (
        <Text style={styles.description} numberOfLines={3}>
          {quest.description}
        </Text>
      ) : null}
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: colors.line, borderRadius: 12, padding: 16, gap: 10 },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  titleBox: { flex: 1, minWidth: 0 },
  title: { fontFamily: fonts.title, fontSize: 24, color: colors.ink },
  price: { fontFamily: fonts.title, fontSize: 20, lineHeight: 30, color: colors.price },
  subtitle: { fontFamily: fonts.body, fontSize: 13, color: colors.ink },
  facts: { gap: 6 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  factText: { flex: 1, fontFamily: fonts.body, fontSize: 13, color: colors.ink },
  description: { fontFamily: fonts.body, fontSize: 13, lineHeight: 20, color: colors.ink },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4 },
});
