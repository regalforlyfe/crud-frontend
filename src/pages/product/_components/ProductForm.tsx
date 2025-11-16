import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { useProductStore } from "../../../store/productStore";
import type { ProductRequest } from "../../../types/product";

export default function ProductForm() {
  const { createProduct, updateProduct, editingProduct, setEditingProduct } =
    useProductStore();

  const [form, setForm] = useState<ProductRequest>({
    name: "",
    description: "",
    price: "",
  });

  useEffect(() => {
    // Use a timeout to avoid synchronous setState within the effect
    const timeoutId = setTimeout(() => {
      if (editingProduct) {
        setForm({
          name: editingProduct.name ?? "",
          description: editingProduct.description ?? "",
          price: editingProduct.price?.toString() ?? "",
        });
      }
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [editingProduct]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      await updateProduct(editingProduct.id, form);
    } else {
      await createProduct(form);
    }
    setForm({ name: "", description: "", price: "" });
    setEditingProduct(null);
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setForm({ name: "", description: "", price: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">
          {editingProduct ? "Edit Produk" : "Tambah Produk"}
        </h2>
        {editingProduct && (
          <button
            type="button"
            onClick={handleCancel}
            className="text-xs text-slate-500 hover:text-slate-700"
          >
            Batal edit
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-700">
            Nama Produk
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            placeholder="Contoh: Kopi Susu Gula Aren"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-700">
            Harga
          </label>
          <input
            name="price"
            type="number"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            placeholder="contoh: 25000"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700">
          Deskripsi
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 resize-none"
          placeholder="Deskripsi singkat produk..."
        />
      </div>

      <div className="flex justify-end gap-2">
        {editingProduct && (
          <button
            type="button"
            onClick={handleCancel}
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            Batal
          </button>
        )}
        <button
          type="submit"
          className="px-4 py-2 text-sm rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700 transition"
        >
          {editingProduct ? "Update Produk" : "Simpan Produk"}
        </button>
      </div>
    </form>
  );
}
