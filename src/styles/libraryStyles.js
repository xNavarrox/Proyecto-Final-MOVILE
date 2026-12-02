import { StyleSheet } from 'react-native';

export const libraryStyles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 36 },
  screen: { gap: 14 },
  title: { color: '#1f2937', fontSize: 23, fontWeight: '700' },
  heading: { color: '#1f2937', fontSize: 17, fontWeight: '700' },
  text: { color: '#1f2937', fontSize: 14 },
  muted: { color: '#536174', fontSize: 13 },
  panel: { padding: 14, borderWidth: 1, borderColor: '#b9c5d4', backgroundColor: '#fff', gap: 10 },
  filters: { gap: 10 },
  chips: { flexDirection: 'row', gap: 6, paddingVertical: 3 },
  chip: { paddingHorizontal: 12, paddingVertical: 9, borderWidth: 1, borderColor: '#b9c5d4', borderRadius: 2 },
  activeChip: { backgroundColor: '#205da8', borderColor: '#205da8' },
  chipText: { color: '#205da8', fontSize: 13, fontWeight: '700' },
  activeChipText: { color: '#fff' },
  available: { color: '#17633a', fontSize: 13, fontWeight: '700' },
  unavailable: { color: '#a92020', fontSize: 13, fontWeight: '700' },
  date: { color: '#1f2937', backgroundColor: '#f2f3f5', padding: 10, borderWidth: 1, borderColor: '#b9c5d4' },
  loanCanvas: { backgroundColor: '#ced3d9', padding: 12 },
  row: { padding: 10, gap: 5, borderWidth: 1, borderColor: '#b9c5d4' },
  alternateRow: { backgroundColor: '#f2f3f5' },
});
