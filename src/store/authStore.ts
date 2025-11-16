import { create } from "zustand";
import axios from "axios";

interface User {
  id: string;
  username: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string;

  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
  setError: (error: string) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  loading: false,
  error: "",

  login: async (username: string, password: string) => {
    set({ loading: true, error: "" });

    try {
      const res = await axios.post("http://localhost:4000/api/login", {
        username,
        password,
      });

      const { token, user } = res.data.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      await new Promise((resolve) => setTimeout(resolve, 1000));

      set({
        user,
        token,
        loading: false,
        error: "",
      });
    } catch (err: unknown) {
      let message = "Login failed";

      if (err && typeof err === "object" && "response" in err) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        message = axiosErr.response?.data?.message ?? message;
      }

      set({
        loading: false,
        error: message,
      });
      throw new Error(message);
    }
  },

  register: async (username: string, password: string) => {
    set({ loading: true, error: "" });

    try {
      const res = await axios.post("http://localhost:4000/api/register", {
        username,
        password,
      });

      const { token, user } = res.data.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      await new Promise((resolve) => setTimeout(resolve, 1000));

      set({
        user,
        token,
        loading: false,
        error: "",
      });
    } catch (err: unknown) {
      let message = "Register failed";

      if (err && typeof err === "object" && "response" in err) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        message = axiosErr.response?.data?.message ?? message;
      }

      set({
        loading: false,
        error: message,
      });
      throw new Error(message);
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({ user: null, token: null, error: "" });
    window.location.href = "/";
  },

  setError: (error: string) => {
    set({ error });
  },

  clearError: () => {
    set({ error: "" });
  },
}));
