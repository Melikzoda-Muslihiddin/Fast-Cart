import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type IProduct } from '../components/ProductCard';

export interface ICartItem extends IProduct {
  cartQuantity: number;
}

interface CartState {
  cartItems: ICartItem[];
  addToCart: (product: IProduct) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cartItems: [],

      /*
        При добавлении товара проверяем, есть ли он уже в корзине.
        Если да — увеличиваем cartQuantity. Если нет — добавляем с cartQuantity: 1.
      */
      addToCart: (product) => set((state) => {
        const existing = state.cartItems.find((item) => item.id === product.id);
        if (existing) {
          return {
            cartItems: state.cartItems.map((item) =>
              item.id === product.id
                ? { ...item, cartQuantity: item.cartQuantity + 1 }
                : item
            ),
          };
        }
        return { cartItems: [...state.cartItems, { ...product, cartQuantity: 1 }] };
      }),

      /*
        Обновляем количество конкретного товара. Минимум — 1.
      */
      updateQuantity: (productId, quantity) => set((state) => ({
        cartItems: state.cartItems.map((item) =>
          item.id === productId
            ? { ...item, cartQuantity: Math.max(1, quantity) }
            : item
        ),
      })),

      removeFromCart: (productId) => set((state) => ({
        cartItems: state.cartItems.filter((item) => item.id !== productId),
      })),

      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: 'cart-storage',
      /*
        migrate вызывается при несоответствии version между сохранённым состоянием и текущим.
        Восстанавливаем cartQuantity для каждого товара: если поле отсутствует или NaN — ставим 1.
        Это устраняет TypeError ("Cannot read properties of undefined") при рендере CartPage.
      */
      migrate: (persistedState: unknown) => {
        const state = persistedState as CartState;
        return {
          ...state,
          cartItems: (state.cartItems ?? []).map((item) => ({
            ...item,
            cartQuantity: typeof item.cartQuantity === 'number' && item.cartQuantity >= 1
              ? item.cartQuantity
              : 1,
          })),
        };
      },
      version: 1,
    }
  )
);