import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PRODUCTS } from '../Constant/Data';
import { fetchProducts } from '../Services/productService';
import { Category, Product } from '../types/product';

/* ---------------- Types ---------------- */

type AppDataContextType = {
  products: Product[];
  isLoadingProducts: boolean;
  productError: string | null;
  categories: Category[];
  selectedCategory: string | null;
  setSelectedCategory: (id: string | null) => void;
  wishlistIds: number[];
  wishlistProducts: Product[];
  isInWishlist: (productId: number) => boolean;
  toggleWishlist: (productId: number) => void;
};

/* ---------------- Context ---------------- */

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);
const WISHLIST_STORAGE_KEY = 'urbancart_wishlist_ids';

/* ---------------- Provider ---------------- */

export const AppDataProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productError, setProductError] = useState<string | null>(null);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);

  const categories: Category[] = [
    { id: 'electronics', icon: 'laptop-outline', label: 'Electronics' },
    { id: 'watches', icon: 'watch-outline', label: 'Watches' },
    { id: 'cameras', icon: 'camera-outline', label: 'Cameras' },
    { id: 'audio', icon: 'headset-outline', label: 'Audio' },
    { id: 'phones', icon: 'phone-portrait-outline', label: 'Phones' },
    { id: 'bags', icon: 'bag-outline', label: 'Bags' },
  ];

  useEffect(() => {
    const hydrateWishlist = async () => {
      try {
        const saved = await AsyncStorage.getItem(WISHLIST_STORAGE_KEY);
        if (!saved) return;
        const parsed = JSON.parse(saved) as number[];
        if (Array.isArray(parsed)) {
          setWishlistIds(parsed.filter(item => typeof item === 'number'));
        }
      } catch {
        setWishlistIds([]);
      }
    };
    hydrateWishlist();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds)).catch(() => {});
  }, [wishlistIds]);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoadingProducts(true);
      try {
        const apiProducts = await fetchProducts();
        setProducts(apiProducts.length ? apiProducts : (PRODUCTS as Product[]));
        setProductError(null);
      } catch {
        setProducts(PRODUCTS as Product[]);
        setProductError('Showing offline catalog. Could not reach product API.');
      } finally {
        setIsLoadingProducts(false);
      }
    };

    loadProducts();
  }, []);

  const wishlistProducts = useMemo(
    () => products.filter(item => wishlistIds.includes(item.id)),
    [products, wishlistIds]
  );

  const isInWishlist = (productId: number) => wishlistIds.includes(productId);

  const toggleWishlist = (productId: number) => {
    setWishlistIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <AppDataContext.Provider
      value={{
        products,
        isLoadingProducts,
        productError,
        categories,
        selectedCategory,
        setSelectedCategory,
        wishlistIds,
        wishlistProducts,
        isInWishlist,
        toggleWishlist,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

/* ---------------- Hook ---------------- */

export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return context;
};
