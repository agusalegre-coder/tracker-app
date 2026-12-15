import { useEffect, useState } from 'react';
import {
  AppState,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DateBar } from './src/components/DateBar';
import { FreeTimeScreen } from './src/screens/FreeTimeScreen';
import { GoalsScreen } from './src/screens/GoalsScreen';
import { WorkScreen } from './src/screens/WorkScreen';
import { colors } from './src/theme';
import { useStoredState } from './src/useStoredState';
import { dateSubtitle, migrateGoals, toDateKey } from './src/utils';

const TABS = [
  { id: 'goals', icon: '🎯', label: 'Objetivos' },
  { id: 'work', icon: '💼', label: 'Trabajo' },
  { id: 'free', icon: '🌿', label: 'Tiempo libre' },
];

// App es el componente principal: tiene los datos y se los pasa a cada pantalla.
export default function App() {
  // Estado que se pierde al cerrar la app: qué pestaña y qué día estás mirando.
  const [tab, setTab] = useState('goals');
  const [date, setDate] = useState(toDateKey(new Date()));
  const [today, setToday] = useState(toDateKey(new Date()));

  // Si volvés a la app al otro día, "hoy" se actualiza solo.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      const current = toDateKey(new Date());
      if (state !== 'active' || current === today) return;
      setToday(current);
      setDate(current);
    });
    return () => subscription.remove();
  }, [today]);

  // Estado que queda guardado en el celular.
  const [goals, setGoals, goalsStatus] = useStoredState('goals', [], migrateGoals);
  const [sessions, setSessions, sessionsStatus] = useStoredState('sessions', []);
  const [freeTime, setFreeTime, freeStatus] = useStoredState('freeTime', []);
  const [rate, setRate, rateStatus] = useStoredState('hourlyRate', 0);
  const [shift, setShift, shiftStatus] = useStoredState('shift', null);

  const statuses = [goalsStatus, sessionsStatus, freeStatus, rateStatus, shiftStatus];

  function renderScreen() {
    if (statuses.includes('error')) {
      return (
        <Text style={styles.message}>
          No se pudieron leer tus datos. Cerrá y volvé a abrir la app.
        </Text>
      );
    }
    if (statuses.includes('loading')) {
      return <Text style={styles.message}>Cargando…</Text>;
    }
    if (tab === 'goals') {
      return <GoalsScreen key={today} today={today} goals={goals} setGoals={setGoals} />;
    }
    if (tab === 'work') {
      return (
        <WorkScreen
          date={date}
          sessions={sessions}
          setSessions={setSessions}
          rate={rate}
          setRate={setRate}
          shift={shift}
          setShift={setShift}
        />
      );
    }
    return <FreeTimeScreen date={date} freeTime={freeTime} setFreeTime={setFreeTime} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior="padding" style={styles.app}>
        <SafeAreaView style={styles.app}>
          {tab === 'goals' ? (
            <View style={styles.header}>
              <Text style={styles.title}>Mis objetivos</Text>
              <Text style={styles.subtitle}>Hoy, {dateSubtitle(today)}</Text>
            </View>
          ) : (
            <DateBar date={date} onChange={setDate} />
          )}
          <ScrollView
            key={tab}
            style={styles.app}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            {renderScreen()}
          </ScrollView>
          <View style={styles.tabs}>
            {TABS.map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="tab"
                aria-selected={tab === item.id}
                onPress={() => setTab(item.id)}
                style={[styles.tab, tab === item.id && styles.tabActive]}
              >
                <Text style={styles.tabIcon}>{item.icon}</Text>
                <Text style={[styles.tabLabel, tab === item.id && styles.tabLabelActive]}>
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: { backgroundColor: colors.background, flex: 1 },
  header: { alignItems: 'center', paddingVertical: 12 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 2 },
  content: { gap: 14, padding: 16, paddingTop: 4 },
  message: { color: colors.muted, fontSize: 16, padding: 24, textAlign: 'center' },
  tabs: {
    backgroundColor: colors.card,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 6,
    padding: 8,
  },
  tab: { alignItems: 'center', borderRadius: 12, flex: 1, gap: 2, paddingVertical: 8 },
  tabActive: { backgroundColor: colors.primarySoft },
  tabIcon: { fontSize: 20 },
  tabLabel: { color: colors.muted, fontSize: 13 },
  tabLabelActive: { color: colors.primary, fontWeight: '700' },
});
