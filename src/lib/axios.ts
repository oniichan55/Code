// src/lib/axios.ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

import { refreshToken } from "@/api/refresh-token"; // Sua API de refresh
import { useAuthStore } from "@/provider/AuthProvider";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

// --- Lógica de Refresh Token ---
let isRefreshing = false;
let failedQueue: Array<{ resolve: (value: unknown) => void; reject: (error: any) => void }> = [];

const processQueue = (error: any) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(null);
    }
  });
  failedQueue = [];
};

// Interceptor de Requisição: Adiciona o token atual
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Em desenvolvimento, usa localStorage + Authorization header
    // Em produção, depende apenas dos cookies HTTP-only enviados automaticamente
    const isDevelopment = import.meta.env.MODE === "development" || import.meta.env.MODE === "test";

    if (isDevelopment) {
      const token = localStorage.getItem("authToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    // Em produção, os cookies são enviados automaticamente devido ao withCredentials: true

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Interceptor de Resposta: Lida com 401 e refresh
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Verifica se é um erro 401, não é uma retentativa e não é do próprio endpoint de refresh
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== "/auth/refresh" &&
      originalRequest.url !== "/auth/login"
    ) {
      // Adicione a URL do seu endpoint de refresh aqui

      if (isRefreshing) {
        // Se já está atualizando, adiciona a requisição à fila de espera
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      // Marca como retentativa e inicia o refresh
      originalRequest._retry = true;
      isRefreshing = true;

      return new Promise((resolve, reject) => {
        refreshToken() // Chama sua função API de refresh (que deve usar o refresh token armazenado de forma segura)
          .then(() => {
            processQueue(null); // Processa a fila com sucesso
            resolve(api(originalRequest)); // Reenvia a requisição original
          })
          .catch((refreshError) => {
            useAuthStore.getState().logout(); // Exemplo: Desloga o usuário se o refresh falhar
            processQueue(refreshError); // Processa a fila com erro
            reject(refreshError); // Rejeita a promessa original
            // Opcional: redirecionar para login window.location.href = '/login';
          })
          .finally(() => {
            isRefreshing = false; // Libera a trava
          });
      });
    }

    // Para outros erros, apenas rejeita
    return Promise.reject(error);
  },
);

// Nota: O acesso direto ao store.getState() fora de componentes React funciona com Zustand,
// mas certifique-se de que o store esteja inicializado antes das chamadas de API.
// A função refreshToken() não deve usar o hook useRefreshToken(), mas sim fazer a chamada
// axios diretamente, possivelmente pegando o refresh token de um local seguro (HttpOnly cookie ou store).
