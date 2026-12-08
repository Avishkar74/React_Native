import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.box}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.text}>Campus deals and new arrivals will show up here.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  box: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  text: { marginTop: 6, color: '#475569', fontSize: 14 },
});
