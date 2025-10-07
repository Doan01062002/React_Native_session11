import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCart } from '@/context/cart-context';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CartScreen() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={item.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
            <View style={styles.controls}>
              <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={styles.controlButton}><Text>-</Text></TouchableOpacity>
              <Text style={styles.qty}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.controlButton}><Text>+</Text></TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<ThemedText>Your cart is empty</ThemedText>}
      />

      <View style={styles.footer}>
        <ThemedText type="defaultSemiBold">Total: ${cartItems.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)}</ThemedText>
        <TouchableOpacity style={styles.checkout} onPress={() => alert('Proceed to Checkout')}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  image: { width: 64, height: 64, borderRadius: 6, marginRight: 12 },
  info: { flex: 1 },
  name: { fontWeight: '600' },
  price: { color: '#0a84ff' },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  controlButton: { borderWidth: 1, padding: 6, borderRadius: 6 },
  qty: { marginHorizontal: 6 },
  footer: { paddingVertical: 12 },
  checkout: { backgroundColor: '#0a84ff', padding: 12, borderRadius: 8, marginTop: 8 },
  checkoutText: { color: '#fff', textAlign: 'center', fontWeight: '700' },
});
