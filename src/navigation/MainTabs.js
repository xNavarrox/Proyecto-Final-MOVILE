import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Feedback } from '../components/AuthControls';
import AdministradorScreen from '../screens/AdministradorScreen';
import CatalogoScreen from '../screens/CatalogoScreen';
import MisPrestamosScreen from '../screens/MisPrestamosScreen';
import SolicitarPrestamoScreen from '../screens/SolicitarPrestamoScreen';
import { styles } from '../styles/authStyles';
import { libraryStyles } from '../styles/libraryStyles';

const screens = [
  { id: 'catalog', title: 'Catálogo', Component: CatalogoScreen },
  { id: 'history', title: 'Mis préstamos', Component: MisPrestamosScreen },
  { id: 'admin', title: 'Administrador', Component: AdministradorScreen, admin: true },
];

export default function MainTabs({ user, request, error }) {
  const [screenId, setScreenId] = useState('catalog');
  const [bookId, setBookId] = useState(null);
  const allowed = screens.filter((item) => !item.admin || user.rol === 'ADMIN');
  const screen = allowed.find((item) => item.id === screenId) ?? allowed[0];
  const { Component } = screen;

  function selectScreen(id) {
    setBookId(null);
    setScreenId(id);
  }

  return (
    <ScrollView key={bookId ? 'loan-' + bookId : screen.id} keyboardShouldPersistTaps="handled" contentContainerStyle={libraryStyles.scroll}>
      <View style={styles.tabs}>
        {allowed.map((item) => {
          const selected = item.id === screen.id && !bookId;
          return (
            <Pressable key={item.id} accessibilityRole="tab" accessibilityState={{ selected }}
              onPress={() => selectScreen(item.id)} style={[styles.tab, selected && styles.activeTab]}>
              <Text style={[styles.tabText, selected && styles.activeTabText]}>{item.title}</Text>
            </Pressable>
          );
        })}
      </View>
      <Feedback message={error} error />
      {bookId ? (
        <SolicitarPrestamoScreen bookId={bookId} request={request}
          onCancel={() => setBookId(null)} onComplete={() => selectScreen('history')} />
      ) : (
        <Component request={request} user={user} onSelectBook={setBookId} />
      )}
    </ScrollView>
  );
}
