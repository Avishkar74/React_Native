import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryCard from '../../components/CategoryCard';
import { categories, type Category } from '../../data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const hasQuery = searchQuery.trim().length > 0;

  const router = useRouter();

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
  clear: { paddingHorizontal: 10, paddingVertical: 10 },
  clearText: { color: '#ffffff', fontWeight: '600' },
  preview: { color: '#ffffff', marginTop: 8, fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 14 },
  search: { flex: 1, backgroundColor: '#ffffff', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  body: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#0f172a' },
  sectionIntro: { fontSize: 14, color: '#475569', marginTop: 6, lineHeight: 20 },
});
