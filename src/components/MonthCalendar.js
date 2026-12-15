import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { addMonths, monthDays, monthTitle } from '../utils';

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

// Calendario de un mes. doneDates son los días tachados; tocar un día avisa con onToggle.
export function MonthCalendar({ today, doneDates, onToggle }) {
  const thisMonth = today.slice(0, 7); // "2026-12-15" -> "2026-12"
  const [month, setMonth] = useState(thisMonth);

  return (
    <View>
      <View style={styles.header}>
        <MonthArrow symbol="‹" label="Mes anterior" onPress={() => setMonth(addMonths(month, -1))} />
        <Text style={styles.month}>{monthTitle(month)}</Text>
        <MonthArrow
          symbol="›"
          label="Mes siguiente"
          disabled={month >= thisMonth}
          onPress={() => setMonth(addMonths(month, 1))}
        />
      </View>

      <View style={styles.grid}>
        {WEEKDAYS.map((name, index) => (
          <Text key={index} style={[styles.cell, styles.weekday]}>{name}</Text>
        ))}
        {monthDays(month).map((day, index) => {
          // Los primeros lugares pueden estar vacíos, hasta el día en que empieza el mes.
          if (day === null) return <View key={`empty-${index}`} style={styles.cell} />;
          const done = doneDates.includes(day);
          const future = day > today;
          const number = Number(day.slice(8));
          return (
            <Pressable
              key={day}
              accessibilityRole="checkbox"
              accessibilityLabel={`${number} de ${monthTitle(month)}`}
              aria-checked={done}
              disabled={future}
              onPress={() => onToggle(day)}
              style={styles.cell}
            >
              <View style={[styles.day, day === today && styles.today, done && styles.done]}>
                <Text style={[styles.number, future && styles.future, done && styles.doneText]}>
                  {done ? '✓' : number}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function MonthArrow({ symbol, label, onPress, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={[styles.arrow, disabled && styles.arrowDisabled]}
    >
      <Text style={styles.arrowText}>{symbol}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  month: { color: colors.text, fontSize: 15, fontWeight: '600' },
  arrow: { alignItems: 'center', height: 44, justifyContent: 'center', width: 44 },
  arrowDisabled: { opacity: 0.25 },
  arrowText: { color: colors.primary, fontSize: 26, lineHeight: 30 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  // 7 columnas: 100 / 7 = 14,28 %
  cell: { alignItems: 'center', justifyContent: 'center', paddingVertical: 3, width: '14.28%' },
  weekday: { color: colors.muted, fontSize: 13, textAlign: 'center' },
  day: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: 19,
    borderWidth: 2,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  today: { borderColor: colors.primary },
  done: { backgroundColor: colors.success, borderColor: colors.success },
  number: { color: colors.text, fontSize: 15 },
  future: { color: colors.muted, opacity: 0.5 },
  doneText: { color: '#FFFFFF', fontWeight: '800' },
});
