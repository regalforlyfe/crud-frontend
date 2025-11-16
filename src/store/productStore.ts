import { create } from "zustand";
import type { Product, ProductRequest } from "../types/product";
import type { ApiResponse } from "../types/api";
import { apiClient } from "../api/client";

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  editingProduct: Product | null;

  fetchProducts: () => Promise<void>;
  createProduct: (data: ProductRequest) => Promise<void>;
  updateProduct: (id: number, data: ProductRequest) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  setEditingProduct: (product: Product | null) => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: false,
  error: null,
  editingProduct: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const res = await apiClient.get<ApiResponse<Product[]>>("/products");

      set({ products: res?.data?.data ?? [], loading: false });
    } catch (err: unknown) {
      let message = "Failed to fetch products";

      if (err && typeof err === "object" && "response" in err) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        message = axiosErr.response?.data?.message ?? message;
      }

      set({ error: message, loading: false });
    }
  },

  createProduct: async (data) => {
    await apiClient.post("/products", {
      ...data,
      price: Number(data.price),
    });
    await get().fetchProducts();
  },

  updateProduct: async (id, data) => {
    await apiClient.put(`/products/${id}`, {
      ...data,
      price: Number(data.price),
    });
    await get().fetchProducts();
  },

  deleteProduct: async (id) => {
    await apiClient.delete(`/products/${id}`);
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },

  setEditingProduct: (product) => set({ editingProduct: product }),
}));
