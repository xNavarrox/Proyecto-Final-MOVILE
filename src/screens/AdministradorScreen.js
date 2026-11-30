import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Feedback, Field, PrimaryButton } from '../components/AuthControls';
import { Choice, ResourceStatus } from '../components/LibraryControls';
import { useApiAction, useApiResource } from '../hooks/useApi';
import { formatDate } from '../library';
import { libraryStyles as styles } from '../styles/libraryStyles';

const bookFields = [
  { name: 'isbn', label: 'ISBN' },
  { name: 'titulo', label: 'Título' },
  { name: 'autor', label: 'Autor' },
  { name: 'categoria', label: 'Categoría' },
  { name: 'stockTotal', label: 'Stock' },
];
const emptyBook = { isbn: '', titulo: '', autor: '', categoria: '', stockTotal: '0' };

function BookForm({ book, onSaved, request }) {
  const [values, setValues] = useState(() => book
    ? { isbn: book.isbn, titulo: book.titulo, autor: book.autor, categoria: book.categoria, stockTotal: String(book.stockTotal) }
    : emptyBook);
  const [validation, setValidation] = useState('');
  const action = useApiAction(request);

  function saveBook() {
    const body = {
      isbn: values.isbn.trim(),
      titulo: values.titulo.trim(),
      autor: values.autor.trim(),
      categoria: values.categoria.trim(),
      stockTotal: Number(values.stockTotal),
    };
    if (!body.isbn || !body.titulo || !body.autor || !body.categoria) {
      setValidation('Completa ISBN, título, autor y categoría.');
      return;
    }
    if (!values.stockTotal.trim() || !Number.isSafeInteger(body.stockTotal) || body.stockTotal < 0) {
      setValidation('El stock debe ser un número entero de 0 o más.');
      return;
    }

    setValidation('');
    action.run(book ? '/books/' + book.id : '/books', { method: book ? 'PUT' : 'POST', body }, () => {
      if (!book) setValues(emptyBook);
      onSaved();
      return book ? 'Libro actualizado.' : 'Libro agregado.';
    });
  }

  return (
    <>
      {bookFields.map(({ name, label }) => (
        <Field key={name} label={label} value={values[name]} editable={!action.pending}
          keyboardType={name === 'stockTotal' ? 'number-pad' : 'default'}
          onChangeText={(value) => setValues((current) => ({ ...current, [name]: value }))} />
      ))}
      <Feedback error message={validation || action.error} />
      <Feedback message={action.message} />
      <PrimaryButton label={action.pending ? 'Guardando…' : 'Guardar'}
        disabled={action.pending} onPress={saveBook} />
    </>
  );
}

function BookEditor({ request, books }) {
  const [selected, setSelected] = useState(null);
  const book = books.data?.find((item) => item.id === selected);

  return (
    <View style={styles.panel}>
      <Text accessibilityRole="header" style={styles.heading}>Agregar / editar libro</Text>
      <ResourceStatus resource={books} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Choice label="Agregar libro" selected={selected === null} onPress={() => setSelected(null)} />
        {books.data?.map((item) => (
          <Choice key={item.id} label={item.titulo} selected={selected === item.id} onPress={() => setSelected(item.id)} />
        ))}
      </ScrollView>
      <BookForm key={book?.id ?? 'new'} book={book} request={request} onSaved={books.reload} />
    </View>
  );
}

function LoanReturns({ request, loans, onReturn }) {
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState('');
  const loan = loans.data?.find((item) => item.loanId === selected);
  const action = useApiAction(request);

  function returnLoan() {
    if (!loan) return;
    const observaciones = notes.trim();
    action.run('/loans/books/' + loan.loanId + '/return', {
      method: 'PATCH',
      body: observaciones ? { observaciones } : {},
    }, () => {
      setSelected(null);
      setNotes('');
      onReturn();
      return 'Devolución registrada.';
    });
  }

  return (
    <View style={styles.panel}>
      <Text accessibilityRole="header" style={styles.heading}>Préstamos activos</Text>
      <ResourceStatus resource={loans} empty="No hay préstamos activos." />
      {loans.data?.map((item) => (
        <Pressable key={item.loanId} accessibilityRole="radio"
          accessibilityState={{ checked: selected === item.loanId, disabled: action.pending }}
          style={[styles.row, selected === item.loanId && styles.selected]}
          disabled={action.pending} onPress={() => setSelected(item.loanId)}>
          <Text style={styles.heading}>{item.libro}</Text>
          <Text style={styles.text}>{item.usuario} · {formatDate(item.fechaDevolucionEstimada)}</Text>
          <Text style={styles.muted}>{item.observaciones || 'Sin observaciones'}</Text>
        </Pressable>
      ))}
      <Field label="Observaciones" placeholder="Escribir observación" value={notes}
        editable={Boolean(loan) && !action.pending} onChangeText={setNotes} />
      <Feedback error message={action.error} />
      <Feedback message={action.message} />
      <PrimaryButton label={action.pending ? 'Registrando…' : 'Registrar devolución'}
        onPress={returnLoan} disabled={!loan || action.pending} />
    </View>
  );
}

function UsersPanel({ request, user }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [draft, setDraft] = useState(null);
  const users = useApiResource(request, '/users' + (filter ? '?search=' + encodeURIComponent(filter) : ''));
  const action = useApiAction(request);

  function searchUsers() {
    const value = search.trim();
    setDraft(null);
    if (filter === value) users.reload();
    else setFilter(value);
  }

  function saveRole() {
    if (!draft || draft.id === user.id) return;
    action.run('/users/' + draft.id + '/role', { method: 'PATCH', body: { rol: draft.role } }, () => {
      users.reload();
      setDraft(null);
      return 'Rol actualizado.';
    });
  }

  return (
    <View style={styles.panel}>
      <Text accessibilityRole="header" style={styles.heading}>Usuarios</Text>
      <Field label="Buscar usuario" placeholder="Nombre o matrícula" value={search}
        returnKeyType="search" onChangeText={setSearch} onSubmitEditing={searchUsers} />
      <PrimaryButton label="Buscar" disabled={action.pending} onPress={searchUsers} />
      <ResourceStatus resource={users} empty="No encontramos usuarios." />
      <Feedback error message={action.error} />
      <Feedback message={action.message} />
      {users.data?.map((item) => {
        const role = draft?.id === item.id ? draft.role : item.rol;
        return (
          <View key={item.id} style={styles.row}>
            <Text style={styles.heading}>{item.nombre}</Text>
            <Text style={styles.text}>{item.email}</Text>
            <Text style={styles.muted}>Matrícula: {item.matricula} · {item.activo ? 'Activo' : 'Inactivo'}</Text>
            {item.id === user.id ? (
              <Text style={styles.text}>Rol: {item.rol}</Text>
            ) : (
              <View style={styles.actions}>
                <Choice label="USER" selected={role === 'USER'} disabled={action.pending}
                  onPress={() => setDraft({ id: item.id, role: 'USER' })} />
                <Choice label="ADMIN" selected={role === 'ADMIN'} disabled={action.pending}
                  onPress={() => setDraft({ id: item.id, role: 'ADMIN' })} />
              </View>
            )}
            {role !== item.rol && (
              <PrimaryButton label="Guardar rol" disabled={action.pending} onPress={saveRole} />
            )}
          </View>
        );
      })}
    </View>
  );
}

export default function AdministradorScreen({ request, user }) {
  const books = useApiResource(request, '/books');
  const loans = useApiResource(request, '/loans/books?estatus=PRESTADO');

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Administrador</Text>
      <BookEditor request={request} books={books} />
      <LoanReturns request={request} loans={loans} onReturn={() => {
        loans.reload();
        books.reload();
      }} />
      <UsersPanel request={request} user={user} />
    </View>
  );
}
