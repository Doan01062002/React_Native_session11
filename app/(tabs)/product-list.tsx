import ProductCard from '@/components/ProductCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { PRODUCTS } from '@/constants/products';
import { useCart } from '@/context/cart-context';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';

export default function ProductListScreen() {
  const router = useRouter();
  const { addToCart } = useCart();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">All Products</ThemedText>
      <FlatList
        contentContainerStyle={styles.list}
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/product/${item.id}`)}
            onAdd={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
          />
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  list: { paddingVertical: 12 },
});
