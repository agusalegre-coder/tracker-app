import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MonthCalendar } from '../components/MonthCalendar';
import { Button, Card, DeleteButton, EmptyText, Input } from '../components/ui';
import { colors } from '../theme';
import { celebration, goalTip, randomTip } from '../tips';
import { currentStreak, newId, plural } from '../utils';

// Cada objetivo guarda la lista de días en que lo cumpliste:
// { id, text, doneDates: ['2026-12-14', '2026-12-15'] }
export function GoalsScreen({ today, goals, setGoals }) {
  const [text, setText] = useState('');
  // Qué objetivo tiene el calendario abierto. Al entrar, el primero.
  const [openId, setOpenId] = useState(goals[0]?.id ?? null);
  const [tip, setTip] = useState(() => randomTip(goals));

  function addGoal() {
    const clean = text.trim();
    if (!clean) return;
    const goal = { id: newId(), text: clean, doneDates: [] };
    // En React no se modifica la lista: se crea una nueva con los datos anteriores (...) y el nuevo.
    setGoals((previous) => [...previous, goal]);
    setOpenId(goal.id);
    setTip(goalTip(goal, tip.text));
    setText('');
  }

  function toggleDay(goal, day) {
    const wasDone = goal.doneDates.includes(day);
    const doneDates = wasDone
      ? goal.doneDates.filter((date) => date !== day)
      : [...goal.doneDates, day];
    setGoals((previous) =>
      previous.map((item) => (item.id === goal.id ? { ...item, doneDates } : item))
    );
    if (!wasDone && day === today) setTip(celebration(tip.text));
  }

  function deleteGoal(id) {
    const remaining = goals.filter((goal) => goal.id !== id);
    setGoals(remaining);
    setTip(randomTip(remaining, tip.text));
  }

  return (
    <>
      <View style={styles.tip}>
        <Text style={styles.tipTitle}>{tip.title}</Text>
        <Text style={styles.tipText}>{tip.text}</Text>
        <Pressable
          accessibilityRole="button"
          hitSlop={10}
          onPress={() => setTip(randomTip(goals, tip.text))}
        >
          <Text style={styles.tipButton}>Ver otro</Text>
        </Pressable>
      </View>

      {goals.length === 0 ? (
        <Card>
          <EmptyText>Agregá tu primer objetivo y tachá cada día que lo cumplas.</EmptyText>
        </Card>
      ) : null}

      {goals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          today={today}
          open={goal.id === openId}
          onOpen={() => setOpenId(goal.id === openId ? null : goal.id)}
          onToggle={(day) => toggleDay(goal, day)}
          onDelete={() => deleteGoal(goal.id)}
        />
      ))}

      <Card title="Nuevo objetivo">
        <Input
          placeholder="Ej: Salir a correr"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addGoal}
          returnKeyType="done"
        />
        <Button label="Agregar" onPress={addGoal} />
      </Card>
    </>
  );
}

function GoalCard({ goal, today, open, onOpen, onToggle, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const doneToday = goal.doneDates.includes(today);
  const streak = currentStreak(goal.doneDates, today);

  return (
    <Card>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.goalText}>{goal.text}</Text>
          <Text style={styles.stats}>
            🔥 Racha: {plural(streak, 'día')} · Total: {plural(goal.doneDates.length, 'día')}
          </Text>
        </View>
        <DeleteButton label={goal.text} onPress={() => setConfirming(true)} />
      </View>

      {confirming ? (
        <>
          <Text style={styles.stats}>¿Borrar este objetivo y todos sus días?</Text>
          <View style={styles.row}>
            <View style={styles.info}>
              <Button secondary label="Cancelar" onPress={() => setConfirming(false)} />
            </View>
            <View style={styles.info}>
              <Button label="Borrar" onPress={onDelete} />
            </View>
          </View>
        </>
      ) : (
        <Button
          secondary={doneToday}
          label={doneToday ? '✓ Cumplido hoy' : 'Marcar hoy'}
          onPress={() => onToggle(today)}
        />
      )}

      {open ? (
        <MonthCalendar today={today} doneDates={goal.doneDates} onToggle={onToggle} />
      ) : null}
      <Pressable accessibilityRole="button" hitSlop={10} onPress={onOpen}>
        <Text style={styles.link}>{open ? 'Ocultar calendario' : 'Ver calendario'}</Text>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  tip: { backgroundColor: colors.primarySoft, borderRadius: 16, gap: 6, padding: 16 },
  tipTitle: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  tipText: { color: colors.text, fontSize: 17, lineHeight: 24 },
  tipButton: { color: colors.primary, fontSize: 14, fontWeight: '600', marginTop: 4 },
  row: { alignItems: 'center', flexDirection: 'row', gap: 10 },
  info: { flex: 1 },
  goalText: { color: colors.text, fontSize: 18, fontWeight: '700' },
  stats: { color: colors.muted, fontSize: 14, marginTop: 4 },
  link: { color: colors.primary, fontSize: 15, fontWeight: '600', textAlign: 'center' },
});
