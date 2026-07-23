"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getSubtotal, getTotalTax, getShippingFee, getTotal } = useCartStore();

  const subtotal = getSubtotal();
  const tax = getTotalTax();
  const shipping = getShippingFee();
  const grandTotal = getTotal();

  if (items.length === 0) {
    return (
      <div className="py-20 text-center max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center mx-auto text-slate-500 shadow-xl">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Your Shopping Cart is Empty</h2>
          <p className="text-sm text-slate-400">
            Looks like you haven't added any products to your cart yet.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-violet-600/20"
        >
          <span>Browse Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-violet-500" />
          Shopping Cart ({items.reduce((sum, item) => sum + item.quantity, 0)} items)
        </h1>
        <button
          onClick={clearCart}
          className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Item List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all hover:border-slate-700"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={product.images?.[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                  alt={product.name}
                  className="w-20 h-20 rounded-xl object-cover bg-slate-950 flex-shrink-0"
                />
                <div className="space-y-1">
                  <h3 className="font-semibold text-white text-sm line-clamp-1">
                    <Link href={`/products/${product.id}`} className="hover:text-violet-300 transition-colors">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-400">{product.category?.name || "Product"}</p>
                  <p className="text-sm font-bold text-white">₹{product.price.toLocaleString("en-IN")}</p>
                </div>
              </div>

              {/* Quantity Controls & Actions */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                <div className="flex items-center border border-slate-700 bg-slate-950 rounded-xl overflow-hidden">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 font-bold text-white text-xs">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="font-bold text-white text-sm w-24 text-right">
                  ₹{(product.price * quantity).toLocaleString("en-IN")}
                </span>

                <button
                  onClick={() => removeItem(product.id)}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                  title="Remove Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs text-violet-400 hover:text-violet-300 font-semibold pt-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary Box */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <h2 className="text-lg font-bold text-white pb-4 border-b border-slate-800">Order Summary</h2>

          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-white">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Tax (5%)</span>
              <span className="font-semibold text-white">₹{tax.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span className="font-semibold text-white">
                {shipping === 0 ? <span className="text-emerald-400">FREE</span> : `₹${shipping}`}
              </span>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-baseline">
              <span className="font-bold text-white text-base">Grand Total</span>
              <span className="font-black text-2xl text-violet-400">₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="w-full py-4 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-bold text-sm rounded-2xl shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Guaranteed Safe & Secure Checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}
