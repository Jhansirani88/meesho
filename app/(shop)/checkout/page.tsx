"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shippingAddressSchema } from "@/lib/validations";
import { useCartStore } from "@/store/useCartStore";
import { CreditCard, CheckCircle2, ShieldCheck, Truck, ArrowRight, Smartphone, Banknote } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { items, getSubtotal, getTotalTax, getShippingFee, getTotal, clearCart } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState<"CARD" | "UPI" | "COD">("CARD");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  const subtotal = getSubtotal();
  const tax = getTotalTax();
  const shipping = getShippingFee();
  const grandTotal = getTotal();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: {
      fullName: session?.user?.name || "",
      email: session?.user?.email || "",
      address: "",
      city: "",
      postalCode: "",
      country: "India",
      phone: "",
    },
  });

  const onSubmit = async (data: any) => {
    if (items.length === 0) return;
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingAddress: data,
          paymentMethod,
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
            price: i.product.price,
          })),
        }),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.error || "Order placement failed");
      }

      clearCart();
      setOrderSuccess(resData.data);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="py-16 text-center max-w-lg mx-auto space-y-6">
        <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-3xl flex items-center justify-center mx-auto shadow-xl">
          <CheckCircle2 className="w-12 h-12 animate-pulse" />
        </div>
        <div className="space-y-2">
          <span className="px-3 py-1 text-xs font-bold bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">
            ORDER CONFIRMED
          </span>
          <h2 className="text-3xl font-black text-white">Thank You for Your Order!</h2>
          <p className="text-sm text-slate-400">
            Order ID: <span className="font-mono text-violet-400 font-bold">{orderSuccess.id}</span>
          </p>
          <p className="text-xs text-slate-400">
            We have received your order. Express dispatch is in progress!
          </p>
        </div>

        <div className="flex gap-4 justify-center pt-4">
          <Link
            href="/orders"
            className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-violet-600/30 transition-all"
          >
            View My Orders
          </Link>
          <Link
            href="/products"
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm rounded-xl border border-slate-700 transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-16 text-center max-w-md mx-auto space-y-4">
        <h2 className="text-xl font-bold text-white">Your Cart is Empty</h2>
        <p className="text-xs text-slate-400">Add items to cart before proceeding to checkout.</p>
        <Link
          href="/products"
          className="inline-block px-6 py-2.5 bg-violet-600 text-white text-xs font-bold rounded-xl"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <h1 className="text-3xl font-black text-white flex items-center gap-3">
        <CreditCard className="w-8 h-8 text-violet-500" />
        Checkout & Payment
      </h1>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Shipping Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Address Details */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
              <Truck className="w-5 h-5 text-violet-400" />
              Shipping & Delivery Address
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Full Name *</label>
                <input
                  {...register("fullName")}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
                {errors.fullName && <p className="text-[11px] text-red-400 mt-1">{errors.fullName.message as string}</p>}
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Email Address *</label>
                <input
                  {...register("email")}
                  type="email"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
                {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email.message as string}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="text-xs text-slate-300 block mb-1">Street Address *</label>
                <input
                  {...register("address")}
                  placeholder="House/Flat No, Apartment, Landmark"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
                {errors.address && <p className="text-[11px] text-red-400 mt-1">{errors.address.message as string}</p>}
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">City *</label>
                <input
                  {...register("city")}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
                {errors.city && <p className="text-[11px] text-red-400 mt-1">{errors.city.message as string}</p>}
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Postal / Pincode *</label>
                <input
                  {...register("postalCode")}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
                {errors.postalCode && <p className="text-[11px] text-red-400 mt-1">{errors.postalCode.message as string}</p>}
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Country *</label>
                <input
                  {...register("country")}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
                {errors.country && <p className="text-[11px] text-red-400 mt-1">{errors.country.message as string}</p>}
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Phone Number *</label>
                <input
                  {...register("phone")}
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
                {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone.message as string}</p>}
              </div>
            </div>
          </div>

          {/* Payment Selection */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
              <CreditCard className="w-5 h-5 text-violet-400" />
              Select Payment Method
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod("CARD")}
                className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${
                  paymentMethod === "CARD"
                    ? "bg-violet-600/20 border-violet-500 text-white font-bold"
                    : "bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white"
                }`}
              >
                <CreditCard className="w-5 h-5 text-violet-400" />
                <div className="text-left">
                  <p className="text-xs">Credit / Debit Card</p>
                  <p className="text-[10px] text-slate-400">Visa, Mastercard, RuPay</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("UPI")}
                className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${
                  paymentMethod === "UPI"
                    ? "bg-violet-600/20 border-violet-500 text-white font-bold"
                    : "bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white"
                }`}
              >
                <Smartphone className="w-5 h-5 text-pink-400" />
                <div className="text-left">
                  <p className="text-xs">UPI / GPay / PhonePe</p>
                  <p className="text-[10px] text-slate-400">Instant QR & VPA</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("COD")}
                className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${
                  paymentMethod === "COD"
                    ? "bg-violet-600/20 border-violet-500 text-white font-bold"
                    : "bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white"
                }`}
              >
                <Banknote className="w-5 h-5 text-emerald-400" />
                <div className="text-left">
                  <p className="text-xs">Cash on Delivery</p>
                  <p className="text-[10px] text-slate-400">Pay upon arrival</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary & Confirm */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <h2 className="text-lg font-bold text-white pb-3 border-b border-slate-800">Order Summary</h2>

          {/* Items Preview */}
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between items-center text-xs text-slate-300">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="font-bold text-violet-400">x{quantity}</span>
                  <span className="truncate">{product.name}</span>
                </div>
                <span className="font-semibold text-white">₹{(product.price * quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-800 text-xs text-slate-300">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (5%)</span>
              <span>₹{tax.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
            </div>
            <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline font-bold text-sm text-white">
              <span>Total Payable</span>
              <span className="text-xl text-violet-400">₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-bold text-sm rounded-2xl shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 transition-all"
          >
            {isSubmitting ? (
              <span>Processing Order...</span>
            ) : (
              <>
                <span>Place Order & Pay ₹{grandTotal.toLocaleString("en-IN")}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>256-bit Encrypted SSL Secure Checkout</span>
          </div>
        </div>
      </form>
    </div>
  );
}
