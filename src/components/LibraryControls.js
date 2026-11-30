import { Pressable, Text } from 'react-native';
import { Feedback, FormLink } from './AuthControls';
import { libraryStyles as styles } from '../styles/libraryStyles';

export function Choice({ label, selected, disabled, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.chip, selected && styles.activeChip]}
    >
      <Text style={[styles.chipText, selected && styles.activeChipText]}>{label}</Text>
    </Pressable>
  );
}

export function ResourceStatus({ resource, empty }) {
  if (resource.error) {
    return (
      <>
        <Feedback message={resource.error} error />
        <FormLink label="Reintentar" onPress={resource.reload} />
      </>
    );
  }
  if (resource.loading) return <Text role="status" style={styles.muted}>Cargando…</Text>;
  return resource.data?.length === 0 && empty ? <Feedback message={empty} /> : null;
}
