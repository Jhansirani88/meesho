"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "@/lib/validations";
import { Package, Upload, Plus, Trash2, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      price: 999,
      compareAtPrice: 1999,
      stock: 50,
      categoryId: "",
      images: [],
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
    },
  });

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setCategories(data.data);
          if (data.data.length > 0) {
            setValue("categoryId", data.data[0].id);
          }
        }
      });
  }, [setValue]);

  const handleAddImageUrl = () => {
    if (newImageUrl.trim() && newImageUrl.startsWith("http")) {
      const updated = [...images, newImageUrl.trim()];
      setImages(updated);
      setValue("images", updated as any);
      setNewImageUrl("");
    }
  };

  const handleRemoveImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    setValue("images", updated as any);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64data = reader.result as string;
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ file: base64data }),
        });
        const data = await res.json();
        if (data.success && data.url) {
          const updated = [...images, data.url];
          setImages(updated);
          setValue("images", updated as any);
        }
      } catch (err) {
        console.error("Upload error:", err);
      } finally {
        setIsUploading(false);
      }
    };
  };

  const onSubmit = async (data: any) => {
    if (images.length === 0) {
      setErrorMsg("Please add at least one product image.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          images,
        }),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.error || "Failed to create product");
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/products"
          className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-white">Create New Product</h1>
          <p className="text-xs text-slate-400">Add a new item to your e-commerce catalog</p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="text-xs text-slate-300 block mb-1">Product Title *</label>
            <input
              {...register("name")}
              placeholder="e.g. Wireless Noise Canceling Headphones"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
            {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name.message as string}</p>}
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1">Category *</label>
            <select
              {...register("categoryId")}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.categoryId && <p className="text-[11px] text-red-400 mt-1">{errors.categoryId.message as string}</p>}
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1">Stock Quantity *</label>
            <input
              {...register("stock")}
              type="number"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
            {errors.stock && <p className="text-[11px] text-red-400 mt-1">{errors.stock.message as string}</p>}
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1">Selling Price (₹) *</label>
            <input
              {...register("price")}
              type="number"
              step="0.01"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
            {errors.price && <p className="text-[11px] text-red-400 mt-1">{errors.price.message as string}</p>}
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1">Original Price / Compare At (₹)</label>
            <input
              {...register("compareAtPrice")}
              type="number"
              step="0.01"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-xs text-slate-300 block mb-1">Description *</label>
            <textarea
              {...register("description")}
              rows={4}
              placeholder="Detailed product features and specifications..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
            {errors.description && <p className="text-[11px] text-red-400 mt-1">{errors.description.message as string}</p>}
          </div>

          {/* Product Image Uploader */}
          <div className="md:col-span-2 space-y-3">
            <label className="text-xs text-slate-300 block">Product Images *</label>

            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Paste Image URL (https://...)"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-violet-400 border border-slate-700 font-semibold text-xs rounded-xl"
              >
                Add URL
              </button>

              <label className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs rounded-xl cursor-pointer flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>{isUploading ? "Uploading..." : "Upload File"}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            {/* Thumbnails preview */}
            <div className="flex items-center gap-3 overflow-x-auto pt-2">
              {images.map((img, i) => (
                <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-700 group flex-shrink-0">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Checkboxes */}
          <div className="md:col-span-2 flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input type="checkbox" {...register("isFeatured")} className="rounded border-slate-700 text-violet-600" />
              <span>Mark as Featured</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input type="checkbox" {...register("isBestSeller")} className="rounded border-slate-700 text-violet-600" />
              <span>Mark as Best Seller</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input type="checkbox" {...register("isNewArrival")} className="rounded border-slate-700 text-violet-600" />
              <span>Mark as New Arrival</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-bold text-sm rounded-2xl shadow-lg shadow-violet-600/30 transition-all"
        >
          {isSubmitting ? "Publishing Product..." : "Publish Product"}
        </button>
      </form>
    </div>
  );
}
