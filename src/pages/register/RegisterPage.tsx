import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

interface RegisterFormState {
  username: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const { register, loading, error, setError } = useAuthStore();
  const [form, setForm] = useState<RegisterFormState>({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Password dan konfirmasi tidak sama");
      return;
    }

    try {
      await register(form.username, form.password);

      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-slate-100">
        <h1 className="text-2xl font-semibold text-slate-900 mb-2 text-center">
          Buat Akun
        </h1>
        <p className="text-sm text-slate-500 mb-6 text-center">
          Daftar untuk mengelola data produk
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              Username
            </label>
            <input
              required
              name="username"
              value={form.username}
              onChange={(e) =>
                setForm((f) => ({ ...f, username: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="username"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              required
              name="password"
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm((f) => ({ ...f, password: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              Konfirmasi Password
            </label>
            <input
              required
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm((f) => ({ ...f, confirmPassword: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="Ulangi password"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center rounded-lg bg-sky-600 text-white text-sm font-medium py-2.5 mt-2 hover:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {loading ? "Mendaftar..." : "Daftar"}
          </button>
        </form>

        <p className="text-xs text-slate-500 text-center mt-4">
          Sudah punya akun?{" "}
          <Link
            to="/login"
            className="text-sky-600 hover:text-sky-700 font-medium"
          >
            Login di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
