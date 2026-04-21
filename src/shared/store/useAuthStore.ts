// import { create } from 'zustand';

// interface AuthState {
//   isAuthenticated: boolean;
//   login: () => void;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   /*
//     Состояние авторизации: по умолчанию false.
//     В будущем это значение должно инициализироваться на основе наличия 
//     валидного access токена (например, из localStorage или через проверку сессии).
//   */
//   isAuthenticated: false,
  
//   /*
//     Метод для авторизации юзера. 
//     Вызывается после успешного ответа от эндпоинта /login.
//     Здесь также можно будет добавить сохранение профиля пользователя в стейт.
//   */
//   login: () => set({ isAuthenticated: true }),
  
//   /*
//     Метод для выхода.
//     Очищает состояние. В реальном приложении здесь также будет 
//     логика удаления токенов из cookies/storage.
//   */
//   logout: () => set({ isAuthenticated: false }),
// }));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      token: null,
      login: (token) => set({ isAuthenticated: true, token }),
      logout: () => set({ isAuthenticated: false, token: null }),
    }),
    {
      name: 'auth-storage', // Уникальное имя для localStorage
    }
  )
);