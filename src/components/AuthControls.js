import { Pressable, Text, TextInput, View } from 'react-native';
import { styles } from '../styles/authStyles';

export function Field({ label, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#667085"
        style={styles.input}
        {...inputProps}
      />
    </View>
  );
}

export function PrimaryButton({ label, onPress, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.primaryButton, (disabled || pressed) && styles.muted]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function FormLink({ label, onPress, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={styles.link}
    >
      <Text style={styles.linkText}>{label}</Text>
    </Pressable>
  );
}

export function Feedback({ message, error = false }) {
  if (!message) return null;

  return (
    <Text accessibilityLiveRegion="polite" style={[styles.feedback, error && styles.feedbackError]}>
      {message}
    </Text>
  );
}
