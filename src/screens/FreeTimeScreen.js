import { StyleSheet, Text } from 'react-native';
import { DurationForm } from '../components/DurationForm';
import { EntryList } from '../components/EntryList';
import { Card } from '../components/ui';
import { colors } from '../theme';
import { formatDuration, newId, sumSeconds } from '../utils';

export function FreeTimeScreen({ date, freeTime, setFreeTime }) {
  const dayEntries = freeTime.filter((entry) => entry.date === date);

  function addEntry({ text, seconds }) {
    setFreeTime((previous) => [...previous, { id: newId(), date, text, seconds }]);
  }

  return (
    <>
      <Card title="Tiempo libre del día">
        <Text style={styles.value}>{formatDuration(sumSeconds(dayEntries))}</Text>
      </Card>
      <Card title="Agregar tiempo libre">
        <DurationForm placeholder="¿Qué hiciste? (opcional)" onAdd={addEntry} />
      </Card>
      <Card title="Registros">
        <EntryList
          entries={dayEntries}
          defaultText="Tiempo libre"
          emptyText="No hay tiempo libre cargado en este día."
          onDelete={(id) => setFreeTime((previous) => previous.filter((item) => item.id !== id))}
        />
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  value: { color: colors.primary, fontSize: 32, fontWeight: '800' },
});
