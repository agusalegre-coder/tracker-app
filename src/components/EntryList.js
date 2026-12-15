import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { formatDuration } from '../utils';
import { DeleteButton, EmptyText } from './ui';

// Lista de registros con duración. renderExtra permite sumar un dato (ej: la plata ganada).
export function EntryList({ entries, defaultText, emptyText, onDelete, renderExtra }) {
  if (entries.length === 0) return <EmptyText>{emptyText}</EmptyText>;

  // .map() convierte cada dato en un componente. "key" le permite a React distinguirlos.
  return entries.map((entry) => (
    <View key={entry.id} style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.text}>{entry.text || defaultText}</Text>
        <Text style={styles.detail}>
          {entry.start ? `${entry.start} a ${entry.end} · ` : ''}
          {formatDuration(entry.seconds)}
          {renderExtra ? ` · ${renderExtra(entry)}` : ''}
        </Text>
      </View>
      <DeleteButton label={entry.text || defaultText} onPress={() => onDelete(entry.id)} />
    </View>
  ));
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', gap: 8 },
  info: { flex: 1 },
  text: { color: colors.text, fontSize: 16 },
  detail: { color: colors.muted, fontSize: 14, marginTop: 2 },
});
