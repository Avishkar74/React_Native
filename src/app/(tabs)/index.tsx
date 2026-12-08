import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase, supabaseConfigError } from '../../../utils/supabase';
import CategoryCard from '../../components/CategoryCard';
import type { Category } from '../../types/category';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const hasQuery = searchQuery.trim().length > 0;

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true; // guards against updating state after unmount

    async function loadCategories() {
      if (!supabase) {
        setError(supabaseConfigError);
        setLoading(false);
        return;
      }
      const { data, error: queryError } = await supabase.from('category').select('id, name, image').order('id');
      if (!active) return;
      if (queryError) {
        setError(`Could not load categories: ${queryError.message}`);
      } else {
        // normalize numeric ids to strings
        setCategories((data ?? []).map((row) => ({ id: String(row.id), name: row.name, image: row.image })));
      }
      setLoading(false);
    }

    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.location}>Main Campus, Block C</Text>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.search}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable accessibilityLabel="Clear search" onPress={() => setSearchQuery('')} style={styles.clear}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>
        {hasQuery && <Text style={styles.preview}>Searching for: {searchQuery.trim()}</Text>}
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs between lectures: stationery, snacks, study gear, bottles and room essentials.
        </Text>
        {loading && <ActivityIndicator style={styles.state} size="large" />}
        {!loading && error && <Text style={styles.error}>{error}</Text>}
        {!loading && !error && categories.length === 0 && (
          <Text style={styles.stateText}>No categories yet. Check back soon.</Text>
        )}
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  header: { backgroundColor: '#1e3a8a', padding: 16, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appName: { color: '#ffffff', fontSize: 24, fontWeight: '700' },
  location: { color: '#bfdbfe', fontSize: 13 },
  tagline: { color: '#dbeafe', fontSize: 15, marginTop: 4, marginBottom: 12 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  search: { flex: 1, backgroundColor: '#ffffff', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  clear: { paddingHorizontal: 10, paddingVertical: 10 },
  clearText: { color: '#ffffff', fontWeight: '600' },
  preview: { color: '#ffffff', marginTop: 8, fontSize: 13 },
  body: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#0f172a' },
  sectionIntro: { fontSize: 14, color: '#475569', marginTop: 6, lineHeight: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 14 },
  state: { marginTop: 24 },
  stateText: { textAlign: 'center', color: '#64748b', marginTop: 24 },
  error: { color: '#991b1b', backgroundColor: '#fef2f2', padding: 12, borderRadius: 8, marginTop: 16 },
});
