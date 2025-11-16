import { useEffect } from "react";
import { useProductStore } from "../../store/productStore";
import ProductForm from "./_components/ProductForm";
import ProductTable from "./_components/ProductTable";
import { useAuthStore } from "../../store/authStore";

export default function ProductsPage() {
  const { fetchProducts, loading, error } = useProductStore();
  const { logout } = useAuthStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-slate-900">
            Manajemen Produk
          </h1>
          <button
            onClick={logout}
            className="text-sm px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
          <ProductForm />
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
          {loading && <p className="text-sm text-slate-500 mb-2">Loading...</p>}
          {error && (
            <p className="text-sm text-red-500 mb-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          <ProductTable />
        </section>
      </main>
    </div>
  );
}
