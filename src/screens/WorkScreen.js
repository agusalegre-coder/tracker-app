import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DurationForm } from '../components/DurationForm';
import { EntryList } from '../components/EntryList';
import { Timer } from '../components/Timer';
import { Button, Card, ErrorText, Input } from '../components/ui';
import { colors } from '../theme';
import { earnings, formatDuration, formatMoney, newId, parseMoney, sumSeconds } from '../utils';

export function WorkScreen({ date, sessions, setSessions, rate, setRate, timer, setTimer }) {
  const daySessions = sessions.filter((session) => session.date === date);
  const total = daySessions.reduce((sum, session) => sum + earnings(session, rate), 0);

  // El cronómetro manda su propia fecha; la carga manual usa el día que estás mirando.
  function addSession({ text, seconds, date: sessionDate = date }) {
    const session = { id: newId(), date: sessionDate, text, seconds, rate: rate || null };
    setSessions((previous) => [...previous, session]);
  }

  return (
    <>
      <Card title="Resumen del día">
        <View style={styles.summary}>
          <View style={styles.stat}>
            <Text style={styles.value}>{formatDuration(sumSeconds(daySessions))}</Text>
            <Text style={styles.label}>trabajado</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[styles.value, styles.money]}>{formatMoney(total)}</Text>
            <Text style={styles.label}>ganado</Text>
          </View>
        </View>
        <RateEditor rate={rate} setRate={setRate} />
      </Card>

      <Timer timer={timer} setTimer={setTimer} onSave={addSession} />

      <Card title="Cargar horas a mano">
        <DurationForm placeholder="¿En qué trabajaste? (opcional)" onAdd={addSession} />
      </Card>

      <Card title="Registros">
        <EntryList
          entries={daySessions}
          defaultText="Trabajo"
          emptyText="No hay horas cargadas en este día."
          onDelete={(id) => setSessions((previous) => previous.filter((item) => item.id !== id))}
          renderExtra={(session) => formatMoney(earnings(session, rate))}
        />
      </Card>
    </>
  );
}

function RateEditor({ rate, setRate }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function startEditing() {
    setText(rate ? String(rate).replace('.', ',') : '');
    setError('');
    setEditing(true);
  }

  function save() {
    const value = parseMoney(text);
    if (value === null) {
      setError('Escribí un número, por ejemplo 5000.');
      return;
    }
    setRate(value);
    setEditing(false);
  }

  if (!editing) {
    const label = rate ? `Valor por hora: ${formatMoney(rate)} · Cambiar` : 'Configurar valor por hora';
    return <Button secondary label={label} onPress={startEditing} />;
  }

  return (
    <>
      <Input
        autoFocus
        placeholder="Valor por hora"
        keyboardType="decimal-pad"
        value={text}
        onChangeText={setText}
        onSubmitEditing={save}
      />
      <ErrorText>{error}</ErrorText>
      <Button label="Guardar valor" onPress={save} />
    </>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row', gap: 12 },
  stat: { flex: 1 },
  value: { color: colors.text, fontSize: 24, fontWeight: '800' },
  money: { color: colors.success },
  label: { color: colors.muted, fontSize: 14 },
});
