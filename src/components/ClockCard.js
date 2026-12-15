import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme';
import { dateTitle, shiftSeconds, toDateKey, toTime } from '../utils';
import { Button, Card, ErrorText } from './ui';

const DAY_MS = 24 * 60 * 60 * 1000;

// Marca la entrada y la salida en el momento. "shift" es null si no estás trabajando,
// o la hora de entrada en milisegundos. Queda guardada aunque cierres la app.
export function ClockCard({ shift, setShift, onSave }) {
  const [error, setError] = useState('');

  function clockIn() {
    setError('');
    setShift(Date.now());
  }

  function clockOut() {
    const now = Date.now();
    const start = toTime(new Date(shift));
    const end = toTime(new Date(now));
    if (now - shift >= DAY_MS) {
      setError('Pasaron más de 24 horas. Cancelá esta entrada y cargá el horario a mano.');
      return;
    }
    if (start === end) {
      setError('Todavía no pasó ni un minuto.');
      return;
    }
    onSave({
      date: toDateKey(new Date(shift)),
      text: '',
      start,
      end,
      seconds: shiftSeconds(start, end),
    });
    setError('');
    setShift(null);
  }

  function cancel() {
    setError('');
    setShift(null);
  }

  if (shift === null) {
    return (
      <Card title="Marcar ahora">
        <Button label="Entré a trabajar" onPress={clockIn} />
      </Card>
    );
  }

  const start = new Date(shift);
  return (
    <Card title="Marcar ahora">
      <Text style={styles.text}>
        Entrada: {dateTitle(toDateKey(start)).toLowerCase()} a las {toTime(start)}
      </Text>
      <ErrorText>{error}</ErrorText>
      <Button label="Salí del trabajo" onPress={clockOut} />
      <Button secondary label="Cancelar entrada" onPress={cancel} />
    </Card>
  );
}

const styles = StyleSheet.create({
  text: { color: colors.text, fontSize: 18, fontWeight: '600' },
});
