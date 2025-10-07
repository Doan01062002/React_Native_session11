import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { PRODUCTS } from '@/constants/products';
import { useCart } from '@/context/cart-context';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();

  if (!product) return <ThemedView style={{ flex: 1, padding: 12 }}><ThemedText>Product not found</ThemedText></ThemedView>;

  return (
    <ScrollView style={{ flex: 1 }}>
      <Image source={product.image} style={styles.image} />
      <ThemedView style={styles.container}>
        <ThemedText type="title">{product.name}</ThemedText>
        <Text style={styles.price}>${product.price}</Text>
        <ThemedText type="subtitle">Description</ThemedText>
        <ThemedText>{product.description}</ThemedText>

        <TouchableOpacity style={styles.button} onPress={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}>
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 220 },
  container: { padding: 12 },
  price: { color: '#0a84ff', marginVertical: 8, fontSize: 18 },
  button: { backgroundColor: '#0a84ff', padding: 14, borderRadius: 8, marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '700', textAlign: 'center' },
});
