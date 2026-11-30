import { useState } from 'react';
import { View } from 'react-native';
import { Feedback, Field, FormLink, PrimaryButton } from '../components/AuthControls';
import { useAuthRequest } from '../hooks/useAuthRequest';
import { styles } from '../styles/authStyles';

export default function LoginScreen({ onLogin, onCreateAccount, restoreError }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { pending, feedback, showError, submit } = useAuthRequest('login');

  function handleSubmit() {
    const trimmedEmail = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      showError('Escribe un correo válido.');
      return;
    }

    if (!password) {
      showError('Escribe tu contraseña.');
      return;
    }

    submit({ email: trimmedEmail, password }, onLogin);
  }

  return (
    <>
      <View style={styles.form}>
        <Field
          label="Correo"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="alumno@utr.edu.mx"
          value={email}
          onChangeText={setEmail}
        />
        <Field
          label="Contraseña"
          autoComplete="current-password"
          autoCapitalize="none"
          secureTextEntry
          placeholder="••••••"
          value={password}
          onChangeText={setPassword}
        />
        <Feedback message={feedback?.message ?? (!pending ? restoreError : undefined)} error />
        <View style={styles.buttonSpacing}>
          <PrimaryButton
            label={pending ? 'Iniciando sesión…' : 'Iniciar sesión'}
            onPress={handleSubmit}
            disabled={pending}
          />
        </View>
      </View>
      <FormLink label="Registrarse" onPress={onCreateAccount} disabled={pending} />
    </>
  );
}
