import { useState } from 'react';
import { View } from 'react-native';
import { Feedback, Field, FormLink, PrimaryButton } from '../components/AuthControls';
import { useAuthRequest } from '../hooks/useAuthRequest';
import { styles } from '../styles/authStyles';

const emptyFields = { nombre: '', matricula: '', email: '', password: '', confirmacion: '' };

export default function CreateAccountScreen({ onBack }) {
  const [fields, setFields] = useState(emptyFields);
  const { pending, feedback, setFeedback, showError, submit } = useAuthRequest('register');

  function updateField(name, value) {
    setFields((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit() {
    const nombre = fields.nombre.trim();
    const matricula = fields.matricula.trim();
    const email = fields.email.trim();
    const password = fields.password;
    let error = '';

    if (!nombre || !matricula) {
      error = 'Escribe tu nombre y matrícula.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error = 'Escribe un correo válido.';
    } else if (!password) {
      error = 'Escribe tu contraseña.';
    } else if (password.length < 6) {
      error = 'La contraseña debe tener al menos 6 caracteres.';
    } else if (password !== fields.confirmacion) {
      error = 'Las contraseñas deben coincidir.';
    }

    if (error) {
      showError(error);
      return;
    }

    submit({ nombre, matricula, email, password }, () => {
      setFields(emptyFields);
      setFeedback({ error: false, message: 'Cuenta creada. Ya puedes iniciar sesión.' });
    });
  }

  return (
    <>
      <View style={[styles.form, styles.registerForm]}>
        <Field
          label="Nombre"
          autoComplete="name"
          autoCapitalize="words"
          placeholder="Nombre completo"
          value={fields.nombre}
          onChangeText={(value) => updateField('nombre', value)}
        />
        <Field
          label="Matrícula"
          autoCapitalize="characters"
          autoCorrect={false}
          placeholder="1234"
          value={fields.matricula}
          onChangeText={(value) => updateField('matricula', value)}
        />
        <Field
          label="Correo"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="alumno@utr.edu.mx"
          value={fields.email}
          onChangeText={(value) => updateField('email', value)}
        />
        <Field
          label="Contraseña"
          autoComplete="new-password"
          autoCapitalize="none"
          secureTextEntry
          placeholder="••••••"
          value={fields.password}
          onChangeText={(value) => updateField('password', value)}
        />
        <Field
          label="Confirmar contraseña"
          autoComplete="new-password"
          autoCapitalize="none"
          secureTextEntry
          placeholder="••••••"
          value={fields.confirmacion}
          onChangeText={(value) => updateField('confirmacion', value)}
        />
        <Feedback message={feedback?.message} error={feedback?.error} />
        <View style={styles.buttonSpacing}>
          <PrimaryButton
            label={pending ? 'Creando cuenta…' : 'Registrarse'}
            onPress={handleSubmit}
            disabled={pending}
          />
        </View>
      </View>
      <FormLink label="Volver a iniciar sesión" onPress={onBack} disabled={pending} />
    </>
  );
}
