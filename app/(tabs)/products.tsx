import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useProducts } from '@/context/products-context';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProductsScreen() {
  const router = useRouter();
  const { products, removeProduct } = useProducts();

  const confirmDelete = (id: string) => {
    Alert.alert('Xóa sản phẩm', 'Bạn có chắc chắn muốn xóa sản phẩm này?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => removeProduct(id) },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price.toLocaleString()} VNĐ</Text>
              <View style={styles.statusBadge}><Text>{item.status}</Text></View>
            </View>
            <View style={styles.actions}>
              <Link href={`/product-form?id=${item.id}`} style={{ marginRight: 12 }}>
                <IconSymbol name="pencil" size={20} color="#0a84ff" />
              </Link>
              <TouchableOpacity onPress={() => confirmDelete(item.id)}>
                <IconSymbol name="trash" size={20} color="#ff3b30" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<ThemedText>Chưa có sản phẩm nào.</ThemedText>}
      />

      <Link href="/product-form" asChild>
        <TouchableOpacity style={styles.addBtn}>
          <IconSymbol name="plus" size={20} color="#fff" />
        </TouchableOpacity>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 12, flexDirection: 'row', alignItems: 'center', elevation: 1 },
  name: { fontWeight: '700', marginBottom: 6 },
  price: { color: '#7a7a7a' },
  actions: { flexDirection: 'row', alignItems: 'center' },
  statusBadge: { marginTop: 8, paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#eef', borderRadius: 12, alignSelf: 'flex-start' },
  addBtn: { position: 'absolute', right: 16, bottom: 24, backgroundColor: '#0a8f44', width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});
