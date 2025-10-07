import { IconSymbol } from '@/components/ui/icon-symbol';
import { useCart } from '@/context/cart-context';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function CartIcon() {
  const router = useRouter();
  const { totalCount } = useCart();

  return (
    <TouchableOpacity style={styles.container} onPress={() => router.push('/(tabs)/cart')}>
      <IconSymbol name="cart" size={20} color="#0a84ff" />
      {totalCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{totalCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
  },
  badge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: '#ff3b30',
    borderRadius: 8,
    paddingHorizontal: 4,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
