import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type IProduct } from '../components/ProductCard';
import { api } from '../api/api';
import { useAuthStore } from './useAuthStore';

export interface ICartItem extends IProduct {
  cartQuantity: number;
}

interface CartState {
  cartItems: ICartItem[];
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (product: IProduct) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartItems: [],
      isLoading: false,

      /**
       * Загрузка корзины с сервера.
       * Работает только для авторизованных пользователей.
       */
      fetchCart: async () => {
        const { isAuthenticated } = useAuthStore.getState();
        if (!isAuthenticated) return;

        set({ isLoading: true });
        try {
          const response = await api.get('/Cart/get-products-from-cart');
          // API возвращает массив объектов, где продукт лежит в поле product, а количество в quantity
          const items = (response.data?.data ?? []).map((item: any) => ({
            ...item.product,
            cartQuantity: item.quantity,
          }));
          set({ cartItems: items });
        } catch (error) {
          console.error('Failed to fetch cart:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      /**
       * Добавление товара в корзину.
       * Если юзер авторизован — отправляем запрос на сервер.
       */
      addToCart: async (product) => {
        const { isAuthenticated } = useAuthStore.getState();
        
        if (isAuthenticated) {
          try {
            await api.post(`/Cart/add-product-to-cart?id=${product.id}`);
            await get().fetchCart(); // Синхронизируем состояние после добавления
            return;
          } catch (error) {
            console.error('Failed to add to cart on server:', error);
          }
        }

        // Локальная логика для гостей или при ошибке сервера
        set((state) => {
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
        });
      },

      /**
       * Обновление количества товара.
       * Серверный API поддерживает только инкремент/декремент по одному.
       */
      updateQuantity: async (productId, quantity) => {
        const { isAuthenticated } = useAuthStore.getState();
        const existingItem = get().cartItems.find(item => item.id === productId);
        
        if (isAuthenticated && existingItem) {
          try {
            const diff = quantity - existingItem.cartQuantity;
            if (diff > 0) {
              for (let i = 0; i < diff; i++) {
                await api.put(`/Cart/increase-product-in-cart?id=${productId}`);
              }
            } else if (diff < 0) {
              for (let i = 0; i < Math.abs(diff); i++) {
                await api.put(`/Cart/reduce-product-in-cart?id=${productId}`);
              }
            }
            await get().fetchCart();
            return;
          } catch (error) {
            console.error('Failed to update quantity on server:', error);
          }
        }

        // Локальное обновление
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === productId
              ? { ...item, cartQuantity: Math.max(1, quantity) }
              : item
          ),
        }));
      },

      /**
       * Удаление товара из корзины.
       */
      removeFromCart: async (productId) => {
        const { isAuthenticated } = useAuthStore.getState();

        if (isAuthenticated) {
          try {
            await api.delete(`/Cart/delete-product-from-cart?id=${productId}`);
            await get().fetchCart();
            return;
          } catch (error) {
            console.error('Failed to remove from cart on server:', error);
          }
        }

        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== productId),
        }));
      },

      /**
       * Полная очистка корзины.
       */
      clearCart: async () => {
        const { isAuthenticated } = useAuthStore.getState();

        if (isAuthenticated) {
          try {
            await api.delete('/Cart/clear-cart');
            set({ cartItems: [] });
            return;
          } catch (error) {
            console.error('Failed to clear cart on server:', error);
          }
        }

        set({ cartItems: [] });
      },
    }),
    {
      name: 'cart-storage',
      /*
        migrate — выполняется при несовпадении версии схемы из localStorage.
        Используем явный тип для persistedState, содержащий только поля-данные,
        так как функции (addToCart и т.д.) в localStorage не сохраняются.
        Это предотвращает ошибку TypeScript при обращении к cartItems.
      */
      migrate: (persistedState: unknown) => {
        const state = persistedState as { cartItems?: ICartItem[]; isLoading?: boolean };
        return {
          cartItems: (state.cartItems ?? []).map((item) => ({
            ...item,
            cartQuantity: typeof item.cartQuantity === 'number' && item.cartQuantity >= 1
              ? item.cartQuantity
              : 1,
          })),
          isLoading: false,
        };
      },
      version: 1,
    }
  )
);