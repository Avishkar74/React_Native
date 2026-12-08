import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ProductCard, { showCartComingSoon } from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.list}>
          <Text style={styles.title}>{category.name}</Text>
          {categoryProducts.map((product) => (
            <View key={product.id} style={styles.item}>
              <ProductCard product={product} onAdd={showCartComingSoon} />
            </View>
          ))}
        </ScrollView>
      ) : (
        <Text style={styles.title}>Category not found</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  list: { paddingBottom: 24 },
  title: { fontSize: 22, fontWeight: '700', color: '#0f172a', marginBottom: 12 },
  item: { marginBottom: 12 },
});
