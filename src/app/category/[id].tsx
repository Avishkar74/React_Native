import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { supabase, supabaseConfigError } from '../../../utils/supabase';
import ProductCard, { showCartComingSoon } from '../../components/ProductCard';
import type { Category } from '../../types/category';
import type { Product } from '../../types/product';

type Status = 'loading' | 'error' | 'not-found' | 'ready';

// Layout-only filler so an odd last item keeps the same width. Never a database row.
type ListItem = Product | { id: string; spacer: true };
const isSpacer = (item: ListItem): item is { id: string; spacer: true } => 'spacer' in item;

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [status, setStatus] = useState<Status>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    let active = true; // ignore stale responses (route changed or screen closed)

    // reset stale data when the route id changes
    setStatus('loading');
    setErrorMessage(null);
    setCategory(null);
    setProducts([]);

    async function load() {
      if (!supabase) {
        setErrorMessage(supabaseConfigError);
        setStatus('error');
        return;
      }
      // Route ids that are not whole numbers cannot exist in the database.
      if (!id || !/^\d+$/.test(id)) {
        setStatus('not-found');
        return;
      }
      const [categoryResult, productResult] = await Promise.all([
        supabase.from('category').select('id, name, image').eq('id', id).maybeSingle(),
        supabase.from('products').select('id, name, image, quantity, price, category_id').eq('category_id', id).order('id'),
      ]);
      if (!active) return;

      const failure = categoryResult.error ?? productResult.error;
      if (failure) {
        setErrorMessage(failure.message);
        setStatus('error');
        return;
      }
      if (!categoryResult.data) {
        setStatus('not-found');
        return;
      }
      setCategory({
        id: String(categoryResult.data.id),
        name: categoryResult.data.name,
        image: categoryResult.data.image,
      });
      setProducts(
        (productResult.data ?? []).map((row) => ({
          id: String(row.id),
          category_id: String(row.category_id),
          name: row.name,
          image: row.image,
          quantity: row.quantity,
          price: Number(row.price), // numeric columns can arrive as strings
        }))
      );
      setStatus('ready');
    }

    load();
    return () => {
      active = false;
    };
  }, [id]);

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Category' }} />
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.errorTitle}>Could not load this category</Text>
        <Text style={styles.text}>{errorMessage}</Text>
      </View>
    );
  }

  if (status === 'not-found' || !category) {
    return (
      <View style={[styles.center, styles.notFound]}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.notFoundTitle}>Category not found</Text>
        <Text style={styles.text}>This category does not exist. Go back and pick one from Home.</Text>
      </View>
    );
  }

  const data: ListItem[] = products.length % 2 === 1 ? [...products, { id: 'spacer', spacer: true }] : products;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) =>
          isSpacer(item) ? (
            <View style={styles.cell} />
          ) : (
            <View style={styles.cell}>
              <ProductCard product={item} onAdd={showCartComingSoon} />
            </View>
          )
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.text}>{products.length} products</Text>
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>No products in {category.name} yet. Check back soon.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f8fafc' },
  list: { padding: 12 },
  row: { gap: 12, marginBottom: 12 },
  cell: { flex: 1 },
  header: { marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  text: { marginTop: 4, color: '#475569', fontSize: 14, textAlign: 'center' },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 32, fontSize: 15 },
  errorTitle: { fontSize: 18, fontWeight: '700', color: '#b45309' },
  notFound: { backgroundColor: '#fef2f2' },
  notFoundTitle: { fontSize: 20, fontWeight: '700', color: '#991b1b' },
});
