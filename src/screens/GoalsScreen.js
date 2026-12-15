import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, Card, DeleteButton, EmptyText, Input } from '../components/ui';
import { colors } from '../theme';
import { newId } from '../utils';

export function GoalsScreen({ date, goals, setGoals }) {
  const [text, setText] = useState('');

  // Estos datos no se guardan aparte: se calculan a partir de "goals" en cada render.
  const dayGoals = goals.filter((goal) => goal.date === date);
  const doneCount = dayGoals.filter((goal) => goal.done).length;
  const progress = dayGoals.length === 0 ? 0 : (doneCount / dayGoals.length) * 100;

  function addGoal() {
    const clean = text.trim();
    if (!clean) return;
    // En React no se modifica la lista: se crea una nueva con los datos anteriores (...) y el nuevo.
    setGoals((previous) => [...previous, { id: newId(), date, text: clean, done: false }]);
    setText('');
  }

  function toggleGoal(id) {
    setGoals((previous) =>
      previous.map((goal) => (goal.id === id ? { ...goal, done: !goal.done } : goal))
    );
  }

  function deleteGoal(id) {
    setGoals((previous) => previous.filter((goal) => goal.id !== id));
  }

  return (
    <>
      <Card title="Nuevo objetivo">
        <Input
          placeholder="¿Qué querés lograr?"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addGoal}
          returnKeyType="done"
        />
        <Button label="Agregar" onPress={addGoal} />
      </Card>

      <Card title={`Objetivos · ${doneCount} de ${dayGoals.length}`}>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${progress}%` }]} />
        </View>
        {dayGoals.length === 0 ? (
          <EmptyText>Todavía no hay objetivos para este día.</EmptyText>
        ) : (
          dayGoals.map((goal) => (
            <View key={goal.id} style={styles.row}>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel={goal.text}
                aria-checked={goal.done}
                onPress={() => toggleGoal(goal.id)}
                style={styles.goal}
              >
                <View style={[styles.check, goal.done && styles.checkDone]}>
                  {goal.done ? <Text style={styles.checkMark}>✓</Text> : null}
                </View>
                <Text style={[styles.text, goal.done && styles.textDone]}>{goal.text}</Text>
              </Pressable>
              <DeleteButton label={goal.text} onPress={() => deleteGoal(goal.id)} />
            </View>
          ))
        )}
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  track: { backgroundColor: colors.primarySoft, borderRadius: 4, height: 8, overflow: 'hidden' },
  fill: { backgroundColor: colors.success, height: 8 },
  row: { alignItems: 'center', flexDirection: 'row', gap: 8 },
  goal: { alignItems: 'center', flex: 1, flexDirection: 'row', gap: 12, minHeight: 44 },
  check: {
    alignItems: 'center',
    borderColor: colors.primary,
    borderRadius: 13,
    borderWidth: 2,
    height: 26,
    justifyContent: 'center',
    width: 26,
  },
  checkDone: { backgroundColor: colors.success, borderColor: colors.success },
  checkMark: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  text: { color: colors.text, flex: 1, fontSize: 16 },
  textDone: { color: colors.muted, textDecorationLine: 'line-through' },
});
