// src/lib/__mocks__/axios.ts
import actualAxios from "axios";

const mockApiInstance = actualAxios.create({
  baseURL: "http://localhost:1234/mock-api",
  withCredentials: true,
});

mockApiInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

mockApiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);

export const api = mockApiInstance;
