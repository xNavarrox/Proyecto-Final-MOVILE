import { StatusBar } from 'expo-status-bar';
import { deleteItemAsync, getItemAsync, setItemAsync } from 'expo-secure-store';
import { useCallback, useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { requestApi } from '../api';
import { getCurrentUser } from '../auth';
import { Feedback } from '../components/AuthControls';
import CreateAccountScreen from '../screens/CreateAccountScreen';
import LoginScreen from '../screens/LoginScreen';
import { styles } from '../styles/authStyles';
import MainTabs from './MainTabs';

const sessionKey = 'biblioteca-utr.session-token';
const userOnlyMessage = 'Inicia sesión con una cuenta de usuario para usar la app móvil.';

export default function AppNavigator() {
  const [screen, setScreen] = useState('login');
  const [session, setSession] = useState(null);
  const [restoring, setRestoring] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const isRegister = screen === 'register';
  const token = session?.token;

  useEffect(() => {
    const controller = new AbortController();

    async function restore() {
      try {
        const token = await getItemAsync(sessionKey);
        if (!token || controller.signal.aborted) return;

        const user = await getCurrentUser(token, controller.signal);
        if (controller.signal.aborted) return;

        if (user?.rol === 'USER') {
          setSession({ token, user });
        } else {
          await deleteItemAsync(sessionKey);
          if (user && !controller.signal.aborted) setError(userOnlyMessage);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('No se pudo recuperar la sesión. Puedes iniciar sesión de nuevo.');
        }
      } finally {
        if (!controller.signal.aborted) setRestoring(false);
      }
    }

    restore();
    return () => controller.abort();
  }, []);

  const request = useCallback(async (path, options) => {
    try {
      return await requestApi(path, { ...options, token });
    } catch (failure) {
      if (!options?.signal?.aborted && failure.status === 401 && !failure.code?.startsWith('APP_TOKEN_')) {
        setSession(null);
        setScreen('login');
        setError('Tu sesión terminó. Vuelve a iniciar sesión.');
        await deleteItemAsync(sessionKey).catch(() => {});
      }
      throw failure;
    }
  }, [token]);

  async function signIn(data) {
    if (data.user?.rol !== 'USER') throw new Error(userOnlyMessage);

    try {
      await setItemAsync(sessionKey, data.token);
    } catch {
      throw new Error('No se pudo guardar la sesión en el dispositivo.');
    }

    setError('');
    setSession(data);
  }

  async function signOut() {
    setSigningOut(true);
    setError('');

    try {
      await deleteItemAsync(sessionKey);
      setSession(null);
      setScreen('login');
    } catch {
      setError('No se pudo cerrar la sesión. Intenta de nuevo.');
    } finally {
      setSigningOut(false);
    }
  }

  function renderScreen() {
    if (restoring) return <Feedback message="Recuperando sesión…" />;

    if (isRegister) {
      return <CreateAccountScreen onBack={() => setScreen('login')} />;
    }

    return (
      <LoginScreen
        onLogin={signIn}
        onCreateAccount={() => setScreen('register')}
        restoreError={error}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.header}>
        {session ? (
          <View style={styles.sessionHeader}>
            <Text style={styles.headerText}>Biblioteca UTR</Text>
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: signingOut }}
              disabled={signingOut} onPress={signOut} style={styles.logout}>
              <Text style={styles.logoutText}>{signingOut ? 'Cerrando sesión…' : 'Cerrar sesión'}</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.headerText}>Biblioteca UTR</Text>
        )}
      </SafeAreaView>
      <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.body}>
        {session ? (
          <MainTabs user={session.user} request={request} error={error} />
        ) : (
          <KeyboardAvoidingView style={styles.body} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
              <View style={[styles.content, isRegister && styles.registerContent]}>
                <Text accessibilityRole="header" style={[styles.title, isRegister && styles.registerTitle]}>
                  {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
                </Text>
                {renderScreen()}
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
