import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { AdminDeleteProductButton } from "@/components/admin/AdminDeleteProductButton";
import { Package, PlusCircle, Search, Edit } from "lucide-react";

export const revalidate = 0;

export default async function AdminProductsPage() {
  let products: any[] = [];

  try {
    products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Admin products fetch error:", error);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <Package className="w-8 h-8 text-violet-500" />
            Product Management ({products.length})
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage catalog inventory, prices, and images</p>
        </div>

        <Link
          href="/admin/products/new"
          className="px-5 py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-violet-600/30 flex items-center gap-2 transition-all w-fit"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Table */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Flags</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-800/50">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                        alt=""
                        className="w-10 h-10 rounded-lg object-cover bg-slate-950"
                      />
                      <div>
                        <p className="font-semibold text-white max-w-xs truncate">{product.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-slate-400">{product.category?.name || "Uncategorized"}</td>
                  <td className="p-3 font-bold text-white">₹{product.price.toLocaleString("en-IN")}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                      product.stock > 0 ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                    }`}>
                      {product.stock} in stock
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      {product.isFeatured && <span className="px-1.5 py-0.5 bg-violet-600/30 text-violet-300 text-[9px] rounded font-bold">Featured</span>}
                      {product.isBestSeller && <span className="px-1.5 py-0.5 bg-amber-600/30 text-amber-300 text-[9px] rounded font-bold">BestSeller</span>}
                    </div>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <AdminDeleteProductButton productId={product.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
