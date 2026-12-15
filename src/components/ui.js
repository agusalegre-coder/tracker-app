import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius } from '../theme';

// Piezas chicas que se repiten en todas las pantallas.
// Lo que va entre llaves ({ title, children }) son las "props": los datos que recibe cada pieza.

export function Card({ title, children }) {
  return (
    <View style={styles.card}>
      {title ? <Text style={styles.cardTitle}>{title}</Text> : null}
      {children}
    </View>
  );
}

export function Button({ label, onPress, secondary = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

export function Input({ style, ...props }) {
  return <TextInput placeholderTextColor={colors.muted} style={[styles.input, style]} {...props} />;
}

export function DeleteButton({ label, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Borrar ${label}`}
      hitSlop={8}
      onPress={onPress}
      style={styles.delete}
    >
      <Text style={styles.deleteText}>✕</Text>
    </Pressable>
  );
}

export function EmptyText({ children }) {
  return <Text style={styles.empty}>{children}</Text>;
}

export function ErrorText({ children }) {
  return children ? <Text style={styles.error}>{children}</Text> : null;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radius,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  cardTitle: { color: colors.text, fontSize: 17, fontWeight: '700' },
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 18,
  },
  buttonSecondary: { backgroundColor: colors.primarySoft },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  buttonTextSecondary: { color: colors.primary },
  pressed: { opacity: 0.7 },
  input: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  delete: { alignItems: 'center', height: 32, justifyContent: 'center', width: 32 },
  deleteText: { color: colors.muted, fontSize: 16 },
  empty: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  error: { color: colors.danger, fontSize: 14 },
});
