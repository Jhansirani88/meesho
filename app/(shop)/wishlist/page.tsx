"use client";

import Link from "next/link";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addItemToCart = useCartStore((state) => state.addItem);

  const handleMoveToCart = (product: any) => {
    addItemToCart(product, 1);
    removeItem(product.id);
  };

  if (items.length === 0) {
    return (
      <div className="py-20 text-center max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center mx-auto text-pink-500 shadow-xl">
          <Heart className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Your Wishlist is Empty</h2>
          <p className="text-sm text-slate-400">
            Save items you love to your wishlist and revisit them anytime.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-violet-600/20"
        >
          <span>Explore Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <Heart className="w-8 h-8 text-pink-500 fill-current" />
          My Wishlist ({items.length} items)
        </h1>
        <button
          onClick={clearWishlist}
          className="text-xs text-slate-400 hover:text-red-400 font-semibold px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <div
            key={product.id}
            className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-square bg-slate-950">
              <img
                src={product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <button
                onClick={() => removeItem(product.id)}
                className="absolute top-3 right-3 p-2 bg-slate-900/80 hover:bg-red-600 text-slate-300 hover:text-white rounded-full backdrop-blur-md transition-colors"
                title="Remove"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <span className="text-[10px] font-semibold text-violet-400 uppercase tracking-wider">
                  {product.category?.name || "Product"}
                </span>
                <h3 className="font-semibold text-white text-sm mt-0.5 line-clamp-1">
                  <Link href={`/products/${product.id}`}>{product.name}</Link>
                </h3>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="font-bold text-white text-sm">₹{product.price.toLocaleString("en-IN")}</span>
                <button
                  onClick={() => handleMoveToCart(product)}
                  className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow-md shadow-violet-600/20 transition-all"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Move to Cart</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
