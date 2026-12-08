import { Image, Pressable, StyleSheet, Text } from 'react-native';
import type { Category } from '../data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: '#ffffff', borderRadius: 12, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#e2e8f0' },
  pressed: { opacity: 0.7 },
  image: { width: '100%', height: 110, backgroundColor: '#e2e8f0' },
  name: { padding: 10, fontSize: 15, fontWeight: '600', color: '#0f172a' },
});
