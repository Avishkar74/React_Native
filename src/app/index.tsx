import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.location}>Main Campus, Block C</Text>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>
        <TextInput
          style={styles.search}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#6b7280"
        />
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs between lectures: stationery, snacks, study gear, bottles and room essentials.
        </Text>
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
  search: { backgroundColor: '#ffffff', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  body: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#0f172a' },
  sectionIntro: { fontSize: 14, color: '#475569', marginTop: 6, lineHeight: 20 },
});
