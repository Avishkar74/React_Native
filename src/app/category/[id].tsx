import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import ProductCard, { showCartComingSoon } from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Invalid route: a different view from the "valid but empty" case below.
  if (!category) {
    return (
      <View style={styles.notFound}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.notFoundTitle}>Category not found</Text>
        <Text style={styles.text}>This category does not exist. Go back and pick one from Home.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard product={item} onAdd={showCartComingSoon} />
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.text}>{categoryProducts.length} products</Text>
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>No products in {category.name} yet. Check back soon.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  list: { padding: 12 },
  row: { gap: 12, marginBottom: 12 },
  cell: { flex: 1 },
  header: { marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  text: { marginTop: 4, color: '#475569', fontSize: 14 },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 32, fontSize: 15 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fef2f2' },
  notFoundTitle: { fontSize: 20, fontWeight: '700', color: '#991b1b' },
});
