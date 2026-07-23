import Link from "next/link";
import { ShoppingBag, Sparkles, ArrowRight, ShieldCheck, Zap } from "lucide-react";

export function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl my-6">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-gradient-to-br from-violet-600/30 to-pink-600/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-gradient-to-tr from-fuchsia-600/20 to-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-16 sm:py-24 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Text */}
        <div className="space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Next-Gen E-Commerce Experience</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Discover Quality <br />
            <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
              Fashion & Gadgets
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Shop handcrafted ethnic fashion, cutting-edge electronics, and home essentials at factory-direct wholesale prices. Guaranteed authentic quality.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-bold text-sm rounded-2xl shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/products?sort=price-asc"
              className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-semibold text-sm rounded-2xl border border-slate-700 flex items-center justify-center gap-2 backdrop-blur-md transition-all"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>View Best Deals</span>
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
            <div>
              <p className="text-2xl font-black text-white">10K+</p>
              <p className="text-xs text-slate-400">Verified Products</p>
            </div>
            <div>
              <p className="text-2xl font-black text-pink-400">4.9 ★</p>
              <p className="text-xs text-slate-400">Customer Rating</p>
            </div>
            <div>
              <p className="text-2xl font-black text-violet-400">24/7</p>
              <p className="text-xs text-slate-400">Express Delivery</p>
            </div>
          </div>
        </div>

        {/* Right Hero Image Card Stack */}
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl shadow-violet-900/30 group">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80"
              alt="Ethnic Wear Banner"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-slate-700/80 text-white space-y-1">
              <span className="px-2.5 py-0.5 text-[10px] font-bold bg-pink-600 rounded-md uppercase">
                TRENDING NOW
              </span>
              <h3 className="font-bold text-lg">Handcrafted Silk Collection</h3>
              <p className="text-xs text-slate-300">Up to 60% OFF festive special launch.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
