"use client";

import { useState } from "react";
import { Product } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { Heart, ShoppingBag, Check, Star, Minus, Plus, Share2, Tag } from "lucide-react";

interface ProductDetailsClientProps {
  product: Product;
}

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const [selectedImage, setSelectedImage] = useState(
    product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addItemToCart = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const isLiked = isInWishlist(product.id);

  const discountPercent = product.compareAtPrice && product.compareAtPrice > product.price
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addItemToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Left Gallery */}
      <div className="space-y-4">
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
          <img
            src={selectedImage}
            alt={product.name}
            className="w-full h-full object-cover object-center"
          />

          {discountPercent > 0 && (
            <span className="absolute top-4 left-4 px-3 py-1 bg-pink-600 text-white font-bold text-xs rounded-full shadow-lg">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Thumbnail Selectors */}
        {product.images && product.images.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                  selectedImage === img ? "border-violet-500 scale-105" : "border-slate-800 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Product Summary */}
      <div className="space-y-6 text-slate-200">
        <div>
          <span className="px-3 py-1 text-xs font-semibold bg-violet-600/20 text-violet-400 border border-violet-500/30 rounded-full">
            {product.category?.name || "Category"}
          </span>

          <h1 className="text-3xl font-black text-white mt-3 leading-tight">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center text-amber-400">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current text-slate-600" />
            </div>
            <span className="text-sm font-semibold text-white">4.8</span>
            <span className="text-xs text-slate-400">(245 Verified Ratings)</span>
          </div>
        </div>

        {/* Price Box */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-white">₹{product.price.toLocaleString("en-IN")}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-lg text-slate-500 line-through font-medium">
                ₹{product.compareAtPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <p className="text-xs text-emerald-400 font-semibold">
            {product.stock > 0 ? `In Stock (${product.stock} available)` : "Currently Out of Stock"}
          </p>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Product Overview</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{product.description}</p>
        </div>

        {/* Quantity Modifier */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Quantity</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-slate-700 bg-slate-900 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 font-bold text-white text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs text-slate-400">Total: ₹{(product.price * quantity).toLocaleString("en-IN")}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`flex-1 py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
              added
                ? "bg-emerald-600 text-white"
                : product.stock > 0
                ? "bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white shadow-violet-600/30 hover:scale-[1.01]"
                : "bg-slate-800 text-slate-500 cursor-not-allowed"
            }`}
          >
            {added ? (
              <>
                <Check className="w-5 h-5" />
                <span>Added to Shopping Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <button
            onClick={() => toggleWishlist(product)}
            className={`p-4 rounded-2xl border transition-all ${
              isLiked
                ? "bg-pink-600 border-pink-500 text-white"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:text-pink-400"
            }`}
            title="Wishlist"
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
