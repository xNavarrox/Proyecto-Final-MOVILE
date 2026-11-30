import { useState } from 'react';
import { Text, View } from 'react-native';
import { Feedback, FormLink, PrimaryButton } from '../components/AuthControls';
import { ResourceStatus } from '../components/LibraryControls';
import { useApiAction, useApiResource } from '../hooks/useApi';
import { dateInDays, formatDate, loanDays } from '../library';
import { libraryStyles as styles } from '../styles/libraryStyles';

export default function SolicitarPrestamoScreen({ bookId, request, onCancel, onComplete }) {
  const book = useApiResource(request, '/books/' + bookId);
  const action = useApiAction(request);
  const [dueDate] = useState(() => dateInDays(loanDays));
  const available = book.data?.stockDisponible > 0;

  function confirm() {
    if (!available) return;
    action.run('/loans/books', {
      method: 'POST',
      body: { bookId, fechaDevolucionEstimada: dueDate },
    }, onComplete);
  }

  return (
    <View style={styles.loanCanvas}>
      <View style={styles.panel}>
        <Text accessibilityRole="header" style={styles.title}>Solicitar préstamo</Text>
        <ResourceStatus resource={book} />
        {book.data && (
          <>
            <Text style={styles.heading}>{book.data.titulo}</Text>
            <Text style={styles.muted}>Autor: {book.data.autor}</Text>
            <Text style={styles.text}>Fecha estimada de devolución</Text>
            <Text style={styles.date}>{formatDate(dueDate, true)}</Text>
            <Text style={styles.muted}>Duración del préstamo: {loanDays} días</Text>
            {!available && <Feedback error message="Este libro ya no tiene ejemplares disponibles." />}
            <Feedback error message={action.error} />
            <PrimaryButton label={action.pending ? 'Confirmando…' : 'Confirmar'}
              onPress={confirm} disabled={!available || action.pending} />
          </>
        )}
        <FormLink label="Cancelar" onPress={onCancel} disabled={action.pending} />
      </View>
    </View>
  );
}
