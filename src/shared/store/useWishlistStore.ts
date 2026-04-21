import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type IProduct } from '../components/ProductCard';

/*
  Изменена структура хранилища: вместо массива числовых id (number[])
  теперь хранятся полные объекты IProduct[].
  Это нужно для того чтобы:
  1. WishlistPage мог отрендерить ProductCard без дополнительных запросов к API.
  2. "Move All To Bag" мог передать полный объект в addToCart().
*/
interface WishlistState {
  items: IProduct[];
  addToWishlist: (product: IProduct) => void;
  removeFromWishlist: (productId: number) => void;
  clearWishlist: () => void;
  isInWishlist: (productId: number) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      /*
        Проверяем наличие товара по id перед добавлением,
        чтобы избежать дублирования в списке.
      */
      addToWishlist: (product) => set((state) => {
        if (state.items.some((item) => item.id === product.id)) return state;
        return { items: [...state.items, product] };
      }),

      removeFromWishlist: (productId) => set((state) => ({
        items: state.items.filter((item) => item.id !== productId),
      })),

      clearWishlist: () => set({ items: [] }),

      isInWishlist: (productId) => get().items.some((item) => item.id === productId),
    }),
    { name: 'wishlist-storage' }
  )
);
