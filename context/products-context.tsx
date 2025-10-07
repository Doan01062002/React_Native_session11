import { PRODUCTS as DEFAULT_PRODUCTS } from '@/constants/products';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type ProductItem = {
  id: string;
  name: string;
  price: number;
  status: 'Chưa bán' | 'Đang bán' | 'Ngừng bán';
};

type ProductsContextType = {
  products: ProductItem[];
  addProduct: (p: Omit<ProductItem, 'id'>) => { success: boolean; message?: string };
  updateProduct: (id: string, p: Omit<ProductItem, 'id'>) => { success: boolean; message?: string };
  removeProduct: (id: string) => void;
};

const STORAGE_KEY = '@mini_shop_products';

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider');
  return ctx;
}

function seedFromStatic(): ProductItem[] {
  return DEFAULT_PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, status: 'Đang bán' }));
}

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<ProductItem[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          setProducts(JSON.parse(json));
        } else {
          const seeded = seedFromStatic();
          setProducts(seeded);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        }
      } catch (e) {
        console.warn('Failed to load products', e);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(products));
      } catch (e) {
        console.warn('Failed to save products', e);
      }
    })();
  }, [products]);

  const addProduct = (p: Omit<ProductItem, 'id'>) => {
    // Validation: unique name, price>0, name not empty
    if (!p.name || p.name.trim() === '') return { success: false, message: 'Tên sản phẩm không được để trống' };
    if (products.some(x => x.name.toLowerCase() === p.name.toLowerCase())) return { success: false, message: 'Tên sản phẩm đã tồn tại' };
    if (!p.price || p.price <= 0) return { success: false, message: 'Giá phải lớn hơn 0' };

    const newItem: ProductItem = { id: Date.now().toString(), ...p };
    setProducts(prev => [newItem, ...prev]);
    return { success: true };
  };

  const updateProduct = (id: string, p: Omit<ProductItem, 'id'>) => {
    if (!p.name || p.name.trim() === '') return { success: false, message: 'Tên sản phẩm không được để trống' };
    if (products.some(x => x.name.toLowerCase() === p.name.toLowerCase() && x.id !== id)) return { success: false, message: 'Tên sản phẩm đã tồn tại' };
    if (!p.price || p.price <= 0) return { success: false, message: 'Giá phải lớn hơn 0' };

    setProducts(prev => prev.map(x => (x.id === id ? { ...x, ...p } : x)));
    return { success: true };
  };

  const removeProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, removeProduct }}>
      {children}
    </ProductsContext.Provider>
  );
}

export default ProductsContext;
