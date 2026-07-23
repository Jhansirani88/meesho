import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HeroBanner } from "@/components/layout/HeroBanner";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ArrowRight, Sparkles, Flame, TrendingUp, Layers } from "lucide-react";

export const revalidate = 60; // Revalidate every minute

async function getHomeData() {
  try {
    const [categories, featuredProducts, bestSellers, newArrivals] = await Promise.all([
      prisma.category.findMany({
        take: 6,
        include: { _count: { select: { products: true } } },
      }),
      prisma.product.findMany({
        where: { isFeatured: true },
        include: { category: true },
        take: 8,
      }),
      prisma.product.findMany({
        where: { isBestSeller: true },
        include: { category: true },
        take: 4,
      }),
      prisma.product.findMany({
        where: { isNewArrival: true },
        include: { category: true },
        take: 4,
      }),
    ]);

    return { categories, featuredProducts, bestSellers, newArrivals };
  } catch (error) {
    console.error("Home page data fetch error:", error);
    return { categories: [], featuredProducts: [], bestSellers: [], newArrivals: [] };
  }
}

export default async function HomePage() {
  const { categories, featuredProducts, bestSellers, newArrivals } = await getHomeData();

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Categories Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Layers className="w-6 h-6 text-violet-400" />
              Shop by Category
            </h2>
            <p className="text-xs text-slate-400 mt-1">Explore our wide selection of handpicked collections</p>
          </div>
          <Link
            href="/products"
            className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative h-44 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-md hover:border-violet-500/50 transition-all duration-300"
            >
              <img
                src={cat.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-65 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-bold text-sm group-hover:text-violet-300 transition-colors">{cat.name}</h3>
                <p className="text-[10px] text-slate-300">{cat._count?.products || 0} Products</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-pink-400" />
              Featured Highlights
            </h2>
            <p className="text-xs text-slate-400 mt-1">Handpicked top deals for you today</p>
          </div>
          <Link
            href="/products?featured=true"
            className="text-xs font-semibold text-pink-400 hover:text-pink-300 flex items-center gap-1"
          >
            <span>See All Featured</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ProductGrid products={featuredProducts} />
      </section>

      {/* Best Sellers */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Flame className="w-6 h-6 text-amber-400" />
              Best Sellers
            </h2>
            <p className="text-xs text-slate-400 mt-1">Most ordered products by customers</p>
          </div>
          <Link
            href="/products?bestSeller=true"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            <span>View Best Sellers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ProductGrid products={bestSellers} />
      </section>

      {/* New Arrivals */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              New Arrivals
            </h2>
            <p className="text-xs text-slate-400 mt-1">Fresh additions to our inventory</p>
          </div>
          <Link
            href="/products?sort=newest"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            <span>Explore Newest</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ProductGrid products={newArrivals} />
      </section>
    </div>
  );
}
