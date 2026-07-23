"use client";

import { useState, useEffect } from "react";
import { FolderTree, Plus, Trash2, Layers } from "lucide-react";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCategories = () => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCategories(data.data);
      });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, image }),
      });

      if (res.ok) {
        setName("");
        setImage("");
        fetchCategories();
      } else {
        alert("Failed to create category");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (res.ok) fetchCategories();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <FolderTree className="w-8 h-8 text-violet-500" />
          Category Management ({categories.length})
        </h1>
        <p className="text-xs text-slate-400 mt-1">Manage e-commerce product categories and collections</p>
      </div>

      {/* Create Form */}
      <form onSubmit={handleCreateCategory} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Plus className="w-4 h-4 text-violet-400" />
          Create New Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Category Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
            required
          />
          <input
            type="text"
            placeholder="Image URL (https://...)"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-violet-600/20"
        >
          {loading ? "Creating..." : "Add Category"}
        </button>
      </form>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={cat.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                alt=""
                className="w-12 h-12 rounded-xl object-cover bg-slate-950"
              />
              <div>
                <h3 className="font-bold text-white text-sm">{cat.name}</h3>
                <p className="text-[10px] text-slate-400">{cat._count?.products || 0} Products</p>
              </div>
            </div>

            <button
              onClick={() => handleDeleteCategory(cat.id)}
              className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
