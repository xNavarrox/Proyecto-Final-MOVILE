import { StyleSheet } from 'react-native';

const blue = '#205da8';

export const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    backgroundColor: blue,
    paddingHorizontal: 20,
  },
  sessionHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  logout: {
    minHeight: 44,
    justifyContent: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'right',
  },
  headerText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '700',
    paddingVertical: 18,
    textAlign: 'center',
  },
  body: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    paddingHorizontal: 28,
    paddingBottom: 36,
  },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 380,
    paddingTop: 20,
  },
  registerContent: {
    maxWidth: 400,
    paddingTop: 34,
  },
  title: {
    color: '#1f2937',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 22,
  },
  registerTitle: {
    fontSize: 22,
    textAlign: 'left',
    marginBottom: 14,
  },
  form: {
    gap: 24,
  },
  registerForm: {
    gap: 15,
  },
  field: {
    gap: 5,
  },
  label: {
    color: '#1f2937',
    fontSize: 13,
    fontWeight: '700',
  },
  input: {
    minHeight: 42,
    paddingHorizontal: 9,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#b9c5d4',
    borderRadius: 2,
    color: '#1f2937',
    fontSize: 16,
  },
  buttonSpacing: {
    marginTop: 8,
  },
  primaryButton: {
    minHeight: 44,
    backgroundColor: blue,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 2,
  },
  muted: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  link: {
    alignSelf: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: 16,
    paddingHorizontal: 8,
  },
  linkText: {
    color: blue,
    fontSize: 14,
    fontWeight: '700',
  },
  tabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 28,
  },
  tab: {
    flexBasis: '47%',
    flexGrow: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#b9c5d4',
    borderRadius: 2,
  },
  activeTab: {
    backgroundColor: blue,
    borderColor: blue,
  },
  tabText: {
    color: blue,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#fff',
  },
  feedback: {
    color: '#17633a',
    fontSize: 14,
    lineHeight: 20,
  },
  feedbackError: {
    color: '#a92020',
  },
});
