import { useProductStore } from "../../../store/productStore";
import type { Product } from "../../../types/product";

export default function ProductTable() {
  const { products, deleteProduct, setEditingProduct } = useProductStore();

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
  };

  const handleDelete = (id: number) => {
    deleteProduct(id);
  };

  if (!products.length) {
    return (
      <p className="text-sm text-slate-500">
        Belum ada produk. Tambahkan produk pertama kamu di form di atas.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border border-slate-100 rounded-xl overflow-hidden">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-3 py-2 text-left border-b border-slate-100">
              ID
            </th>
            <th className="px-3 py-2 text-left border-b border-slate-100">
              Nama
            </th>
            <th className="px-3 py-2 text-left border-b border-slate-100">
              Deskripsi
            </th>
            <th className="px-3 py-2 text-left border-b border-slate-100">
              Harga
            </th>
            <th className="px-3 py-2 text-right border-b border-slate-100">
              Aksi
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, idx) => (
            <tr
              key={p.id}
              className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"}
            >
              <td className="px-3 py-2 align-top text-slate-500">{p.id}</td>
              <td className="px-3 py-2 align-top font-medium text-slate-900">
                {p.name}
              </td>
              <td className="px-3 py-2 align-top text-slate-600 max-w-xs">
                <p className="line-clamp-2">{p.description}</p>
              </td>
              <td className="px-3 py-2 align-top text-slate-800">{p.price}</td>
              <td className="px-3 py-2 align-top">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="px-2.5 py-1.5 rounded-lg border border-sky-100 text-xs text-sky-700 bg-sky-50 hover:bg-sky-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-2.5 py-1.5 rounded-lg border border-red-100 text-xs text-red-700 bg-red-50 hover:bg-red-100"
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
