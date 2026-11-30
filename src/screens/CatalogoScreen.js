import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Field, PrimaryButton } from '../components/AuthControls';
import { Choice, ResourceStatus } from '../components/LibraryControls';
import { useApiResource } from '../hooks/useApi';
import { catalogPath } from '../library';
import { libraryStyles as styles } from '../styles/libraryStyles';

export default function CatalogoScreen({ request, onSelectBook }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [path, setPath] = useState('/books');
  const books = useApiResource(request, path);
  const categories = useApiResource(request, '/books/categories');

  function filterBooks() {
    const nextPath = catalogPath(search.trim(), category);
    if (nextPath === path) books.reload();
    else setPath(nextPath);
  }

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Catálogo</Text>
      <View style={styles.filters}>
        <Field label="Buscar libro" placeholder="Título o autor" value={search} onChangeText={setSearch}
          returnKeyType="search" onSubmitEditing={filterBooks} />
        <Text style={styles.heading}>Categoría</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <Choice label="Todas las categorías" selected={!category} onPress={() => setCategory('')} />
          {categories.data?.map((item) => (
            <Choice key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />
          ))}
        </ScrollView>
        <PrimaryButton label="Buscar" onPress={filterBooks} />
      </View>
      {categories.error && <ResourceStatus resource={categories} />}
      <ResourceStatus resource={books} empty="No encontramos libros con esos filtros." />
      {books.data?.map((book) => {
        const available = book.stockDisponible > 0;
        return (
          <View key={book.id} style={styles.panel}>
            <Text accessibilityRole="header" style={styles.heading}>{book.titulo}</Text>
            <Text style={styles.muted}>{book.autor}</Text>
            <Text style={styles.text}>ISBN: {book.isbn}</Text>
            <Text style={styles.text}>Categoría: {book.categoria}</Text>
            <Text style={available ? styles.available : styles.unavailable}>
              {available ? 'Disponible (' + book.stockDisponible + ')' : 'No disponible'}
            </Text>
            <PrimaryButton label={available ? 'Solicitar préstamo' : 'Sin existencias'}
              disabled={!available} onPress={() => onSelectBook(book.id)} />
          </View>
        );
      })}
    </View>
  );
}
