import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { formatTimeInput, parseTime, shiftSeconds } from '../utils';
import { Button, ErrorText, Input } from './ui';

// Carga manual de un horario: entrada, salida y una nota opcional.
export function ShiftForm({ onAdd }) {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    const startTime = parseTime(start);
    const endTime = parseTime(end);
    if (!startTime || !endTime) {
      setError('Completá las dos horas, por ejemplo 9:00 y 17:30.');
      return;
    }
    if (startTime === endTime) {
      setError('La entrada y la salida no pueden ser iguales.');
      return;
    }
    onAdd({
      text: text.trim(),
      start: startTime,
      end: endTime,
      seconds: shiftSeconds(startTime, endTime),
    });
    setStart('');
    setEnd('');
    setText('');
    setError('');
  }

  return (
    <View style={styles.form}>
      <View style={styles.row}>
        <TimeField label="Entrada" example="9:00" value={start} onChange={setStart} />
        <TimeField label="Salida" example="17:30" value={end} onChange={setEnd} />
      </View>
      <Input placeholder="Nota (opcional)" value={text} onChangeText={setText} />
      <ErrorText>{error}</ErrorText>
      <Button label="Agregar" onPress={handleAdd} />
      <Text style={styles.note}>
        Usá formato de 24 horas. Si salís después de medianoche, se cuenta bien igual.
      </Text>
    </View>
  );
}

function TimeField({ label, example, value, onChange }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Input
        accessibilityLabel={label}
        placeholder={example}
        keyboardType="number-pad"
        maxLength={5}
        value={value}
        onChangeText={(text) => onChange(formatTimeInput(text))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 10 },
  row: { flexDirection: 'row', gap: 10 },
  field: { flex: 1, gap: 4, minWidth: 0 },
  label: { color: colors.text, fontSize: 14, fontWeight: '600' },
  note: { color: colors.muted, fontSize: 13, lineHeight: 18 },
});
