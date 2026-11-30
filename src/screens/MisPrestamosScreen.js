import { Text, View } from 'react-native';
import { Feedback } from '../components/AuthControls';
import { ResourceStatus } from '../components/LibraryControls';
import { useApiResource } from '../hooks/useApi';
import { formatDate } from '../library';
import { libraryStyles as styles } from '../styles/libraryStyles';

export default function MisPrestamosScreen({ request, user }) {
  const loans = useApiResource(request, '/loans/books');
  const history = loans.data?.filter((loan) => loan.userId === user.id);

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Mis préstamos</Text>
      <Text style={styles.heading}>Historial de préstamos</Text>
      <ResourceStatus resource={loans} />
      {!loans.loading && history?.length === 0 && <Feedback message="Todavía no tienes préstamos." />}
      {history?.map((loan, index) => (
        <View key={loan.loanId} style={[styles.row, index % 2 === 1 && styles.alternateRow]}>
          <Text style={styles.heading}>{loan.libro}</Text>
          <Text style={styles.text}>Fecha de préstamo: {formatDate(loan.fechaPrestamo)}</Text>
          <Text style={styles.text}>Fecha límite: {formatDate(loan.fechaDevolucionEstimada)}</Text>
          <Text style={loan.estatus === 'DEVUELTO' ? styles.available : styles.unavailable}>
            {loan.estatus}{loan.vencido ? ' · Vencido' : ''}
          </Text>
        </View>
      ))}
    </View>
  );
}
