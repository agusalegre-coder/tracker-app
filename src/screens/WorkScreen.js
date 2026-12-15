import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ClockCard } from '../components/ClockCard';
import { EntryList } from '../components/EntryList';
import { ShiftForm } from '../components/ShiftForm';
import { Button, Card, ErrorText, Input } from '../components/ui';
import { colors } from '../theme';
import {
  earnings,
  formatDuration,
  formatMoney,
  monthTitle,
  newId,
  parseMoney,
  sumEarnings,
  sumSeconds,
} from '../utils';

export function WorkScreen({ date, sessions, setSessions, rate, setRate, shift, setShift }) {
  const daySessions = sessions.filter((session) => session.date === date);
  const month = date.slice(0, 7);
  const monthSessions = sessions.filter((session) => session.date.startsWith(month));

  // "entry" trae entrada, salida y duración. Si no trae fecha (carga a mano),
  // se guarda en el día que estás mirando.
  function addSession(entry) {
    setSessions((previous) => [...previous, { id: newId(), date, rate: rate || null, ...entry }]);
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
            <Text style={[styles.value, styles.money]}>{formatMoney(sumEarnings(daySessions, rate))}</Text>
            <Text style={styles.label}>ganado</Text>
          </View>
        </View>
        <Text style={styles.label}>
          Total de {monthTitle(month)}: {formatDuration(sumSeconds(monthSessions))} ·{' '}
          {formatMoney(sumEarnings(monthSessions, rate))}
        </Text>
        <RateEditor rate={rate} setRate={setRate} />
      </Card>

      <ClockCard shift={shift} setShift={setShift} onSave={addSession} />

      <Card title="Cargar horario a mano">
        <ShiftForm onAdd={addSession} />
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
