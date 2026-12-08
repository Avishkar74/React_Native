import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../types/product';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={`Add ${product.name}`} onPress={() => onAdd(product)} style={styles.add}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Placeholder behaviour: there is no cart yet, only an alert.
export function showCartComingSoon(product: Product) {
  Alert.alert(product.name, 'Cart is coming soon.');
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', overflow: 'hidden' },
  image: { width: '100%', height: 110, backgroundColor: '#e2e8f0' },
  name: { fontSize: 14, fontWeight: '600', color: '#0f172a', paddingHorizontal: 10, paddingTop: 8, minHeight: 44 },
  quantity: { fontSize: 12, color: '#64748b', paddingHorizontal: 10 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10 },
  price: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  add: { backgroundColor: '#1e3a8a', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 8 },
  addText: { color: '#ffffff', fontWeight: '700', fontSize: 12 },
});
