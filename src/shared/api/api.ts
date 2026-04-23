import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Централизованный экземпляр Axios для работы с API.
 * Базовый URL: https://store-api.softclub.tj/
 */
export const api = axios.create({
  baseURL: 'https://store-api.softclub.tj/',
});

/**
 * Интерцептор запросов для автоматического добавления токена авторизации.
 * Если токен есть в useAuthStore, он добавляется в заголовок Authorization.
 */
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
