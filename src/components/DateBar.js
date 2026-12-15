import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { addDays, dateSubtitle, dateTitle, toDateKey } from '../utils';

// Las flechas para moverse entre días. No guarda la fecha: la recibe de App
// y avisa con onChange cuando hay que cambiarla. Tocar el centro vuelve a hoy.
export function DateBar({ date, onChange }) {
  return (
    <View style={styles.row}>
      <Arrow symbol="‹" label="Día anterior" onPress={() => onChange(addDays(date, -1))} />
      <Pressable
        accessibilityRole="button"
        accessibilityHint="Vuelve a hoy"
        onPress={() => onChange(toDateKey(new Date()))}
        style={styles.center}
      >
        <Text style={styles.title}>{dateTitle(date)}</Text>
        <Text style={styles.subtitle}>{dateSubtitle(date)}</Text>
      </Pressable>
      <Arrow symbol="›" label="Día siguiente" onPress={() => onChange(addDays(date, 1))} />
    </View>
  );
}

function Arrow({ symbol, label, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.arrow}
    >
      <Text style={styles.arrowText}>{symbol}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12 },
  center: { alignItems: 'center', flex: 1 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 2 },
  arrow: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  arrowText: { color: colors.primary, fontSize: 28, lineHeight: 32 },
});
