import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { formatClock, timerSeconds, toDateKey } from '../utils';
import { Button, Card } from './ui';

export const EMPTY_TIMER = { startedAt: null, savedMs: 0, date: null };

// El cronómetro no "cuenta" segundos: guarda la hora de inicio y calcula la diferencia.
// Por eso sigue bien aunque bloquees el celular o cierres la app.
export function Timer({ timer, setTimer, onSave }) {
  const [now, setNow] = useState(Date.now());
  const running = timer.startedAt !== null;

  // Mientras corre, actualiza "now" para redibujar la pantalla.
  // La función que devuelve useEffect frena el intervalo al pausar o salir.
  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(interval);
  }, [running]);

  const seconds = timerSeconds(timer, now);

  function start() {
    const startedAt = Date.now();
    setNow(startedAt);
    setTimer({ ...timer, startedAt, date: timer.date ?? toDateKey(new Date()) });
  }

  function pause() {
    const savedMs = timer.savedMs + Math.max(0, Date.now() - timer.startedAt);
    setTimer({ ...timer, startedAt: null, savedMs });
  }

  function save() {
    const total = timerSeconds(timer, Date.now());
    if (total > 0) onSave({ text: 'Cronómetro', seconds: total, date: timer.date });
    setTimer(EMPTY_TIMER);
  }

  return (
    <Card title="Cronómetro">
      <Text style={[styles.clock, running && styles.clockRunning]}>{formatClock(seconds)}</Text>
      <Button
        label={running ? 'Pausar' : timer.date ? 'Seguir' : 'Empezar'}
        onPress={running ? pause : start}
      />
      {timer.date ? (
        <>
          <View style={styles.row}>
            <View style={styles.half}>
              <Button secondary label="Guardar" onPress={save} />
            </View>
            <View style={styles.half}>
              <Button secondary label="Descartar" onPress={() => setTimer(EMPTY_TIMER)} />
            </View>
          </View>
          <Text style={styles.note}>Se guarda en el día en que lo empezaste.</Text>
        </>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  clock: {
    color: colors.text,
    fontSize: 44,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
    textAlign: 'center',
  },
  clockRunning: { color: colors.primary },
  row: { flexDirection: 'row', gap: 10 },
  half: { flex: 1 },
  note: { color: colors.muted, fontSize: 13, textAlign: 'center' },
});
