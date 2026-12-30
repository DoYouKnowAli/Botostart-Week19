import axios from "axios";
import { getToken, removeToken } from "../utils/token";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if ([401, 403].includes(error.response?.status)) {
      removeToken();
      window.location.assign("/login");
    }
    return Promise.reject(error);
  },
);

export const login = (data) => api.post("/auth/login", data);
export const register = (data) => api.post("/auth/register", data);

export const getProducts = async (params) => {
  try {
    const res = await api.get("/products", { params });
    return res.data;
  } catch (error) {
    if (error.response?.status === 400) return { data: [], totalPages: 0 };
    throw error;
  }
};

export const createProduct = (data) => api.post("/products", data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const deleteProducts = (ids) =>
  api.delete("/products", { data: { ids } });
