"use client";

import Link from "next/link";
import { ShoppingBag, Mail, Phone, MapPin, ShieldCheck, Truck, RefreshCw, Headset } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8">
      {/* Features Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-violet-600/10 text-violet-400 rounded-xl">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 text-sm">Express Shipping</h4>
              <p className="text-xs text-slate-400">Free delivery over ₹1,999</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-pink-600/10 text-pink-400 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 text-sm">100% Safe Payment</h4>
              <p className="text-xs text-slate-400">Encrypted SSL checkout</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-600/10 text-emerald-400 rounded-xl">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 text-sm">Easy Returns</h4>
              <p className="text-xs text-slate-400">7-day hassle-free returns</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-600/10 text-amber-400 rounded-xl">
              <Headset className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 text-sm">24/7 Dedicated Support</h4>
              <p className="text-xs text-slate-400">Call or chat anytime</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand info */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-2 font-black text-2xl tracking-tight text-white">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center text-white">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Meesho<span className="text-pink-500">Pro</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            India's premier full-stack e-commerce marketplace. Premium ethnic fashion, electronics, home decor, and daily essentials delivered directly to your doorstep.
          </p>
          <div className="space-y-2 text-xs">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-violet-400" /> Bangalore, Karnataka, India</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-violet-400" /> +91 (800) 123-4567</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-violet-400" /> support@meeshopro.com</p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Explore</h3>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/products" className="hover:text-violet-400 transition-colors">All Products</Link></li>
            <li><Link href="/products?category=fashion-ethnic-wear" className="hover:text-violet-400 transition-colors">Ethnic Wear</Link></li>
            <li><Link href="/products?category=electronics-gadgets" className="hover:text-violet-400 transition-colors">Electronics & Gadgets</Link></li>
            <li><Link href="/products?category=home-kitchen" className="hover:text-violet-400 transition-colors">Home & Kitchen</Link></li>
            <li><Link href="/products?category=beauty-footwear" className="hover:text-violet-400 transition-colors">Beauty & Footwear</Link></li>
          </ul>
        </div>

        {/* Account Links */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Customer Care</h3>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/profile" className="hover:text-violet-400 transition-colors">My Profile</Link></li>
            <li><Link href="/orders" className="hover:text-violet-400 transition-colors">My Orders</Link></li>
            <li><Link href="/cart" className="hover:text-violet-400 transition-colors">Shopping Cart</Link></li>
            <li><Link href="/wishlist" className="hover:text-violet-400 transition-colors">Wishlist</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Stay Connected</h3>
          <p className="text-xs text-slate-400 mb-3">Subscribe for exclusive discount offers & new product alerts.</p>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              className="w-full py-2 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-semibold text-xs rounded-lg transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} MeeshoPro Inc. All rights reserved.</p>
        <div className="flex gap-4">
          <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
          <span className="hover:text-slate-400 cursor-pointer">Security</span>
        </div>
      </div>
    </footer>
  );
}
