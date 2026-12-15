import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { parseDuration } from '../utils';
import { Button, ErrorText, Input } from './ui';

// Formulario de descripción + horas + minutos. Lo usan Trabajo y Tiempo libre.
export function DurationForm({ placeholder, onAdd }) {
  const [text, setText] = useState('');
  const [hours, setHours] = useState('');
  const [minutes, setMinutes] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    const seconds = parseDuration(hours, minutes);
    if (seconds === null) {
      setError('Poné una duración válida, de hasta 24 horas.');
      return;
    }
    onAdd({ text: text.trim(), seconds });
    setText('');
    setHours('');
    setMinutes('');
    setError('');
  }

  return (
    <View style={styles.form}>
      <Input placeholder={placeholder} value={text} onChangeText={setText} />
      <View style={styles.row}>
        <Input
          style={styles.number}
          placeholder="Horas"
          keyboardType="number-pad"
          maxLength={2}
          value={hours}
          onChangeText={setHours}
        />
        <Input
          style={styles.number}
          placeholder="Minutos"
          keyboardType="number-pad"
          maxLength={3}
          value={minutes}
          onChangeText={setMinutes}
        />
      </View>
      <ErrorText>{error}</ErrorText>
      <Button label="Agregar" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 10 },
  row: { flexDirection: 'row', gap: 10 },
  number: { flex: 1, minWidth: 0 },
});
