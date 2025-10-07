import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useProducts } from '@/context/products-context';
import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProductForm() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { products, addProduct, updateProduct } = useProducts();

  const editing = typeof id === 'string';
  const existing = editing ? products.find(p => p.id === id) : undefined;

  const [name, setName] = useState(existing?.name ?? '');
  const [price, setPrice] = useState(existing?.price ? String(existing.price) : '0');
  const [status, setStatus] = useState<'Chưa bán' | 'Đang bán' | 'Ngừng bán'>(existing?.status ?? 'Chưa bán');

  useEffect(() => {
    if (existing) {
      setName(existing.name);
      setPrice(String(existing.price));
      setStatus(existing.status);
    }
  }, [id]);

  const submit = () => {
    const p = { name: name.trim(), price: Number(price), status: status as any };
    if (editing && id) {
      const res = updateProduct(String(id), p);
      if (!res.success) return Alert.alert('Lỗi', res.message);
      router.back();
    } else {
      const res = addProduct(p as any);
      if (!res.success) return Alert.alert('Lỗi', res.message);
      router.back();
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText>Tên sản phẩm</ThemedText>
      <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Ví dụ: Áo thun" />

      <ThemedText>Giá tiền (VNĐ)</ThemedText>
      <TextInput value={price} onChangeText={setPrice} style={styles.input} keyboardType="numeric" />

      <ThemedText>Trạng thái</ThemedText>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={status} onValueChange={(v: string) => setStatus(v as any)}>
          <Picker.Item label="Chưa bán" value="Chưa bán" />
          <Picker.Item label="Đang bán" value="Đang bán" />
          <Picker.Item label="Ngừng bán" value="Ngừng bán" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.submit} onPress={submit}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>{editing ? 'Cập nhật' : 'Thêm sản phẩm'}</Text>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 8, borderRadius: 6, marginBottom: 12 },
  pickerWrap: { borderWidth: 1, borderColor: '#eee', borderRadius: 6, marginBottom: 12 },
  submit: { backgroundColor: '#c5850a', padding: 12, borderRadius: 6, alignItems: 'center' },
});
