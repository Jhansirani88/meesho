import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailsClient } from "@/components/products/ProductDetailsClient";
import { ChevronRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export const revalidate = 0;

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;

  let product = null;
  let relatedProducts: any[] = [];

  try {
    product = await prisma.product.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: { category: true },
    });

    if (product) {
      relatedProducts = await prisma.product.findMany({
        where: {
          categoryId: product.categoryId,
          NOT: { id: product.id },
        },
        take: 4,
        include: { category: true },
      });
    }
  } catch (error) {
    console.error("Product detail error:", error);
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-12 pb-16">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-slate-200">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-slate-200">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        {product.category && (
          <>
            <Link href={`/products?category=${product.category.slug}`} className="hover:text-slate-200">
              {product.category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
          </>
        )}
        <span className="text-violet-400 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Detail Client Component */}
      <ProductDetailsClient product={product} />

      {/* Trust Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-3">
          <Truck className="w-6 h-6 text-violet-400" />
          <div>
            <h4 className="font-semibold text-sm text-white">Free & Fast Shipping</h4>
            <p className="text-xs text-slate-400">On all orders over ₹1,999</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          <div>
            <h4 className="font-semibold text-sm text-white">100% Original Guarantee</h4>
            <p className="text-xs text-slate-400">Directly sourced from top brands</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <RotateCcw className="w-6 h-6 text-pink-400" />
          <div>
            <h4 className="font-semibold text-sm text-white">7-Day Easy Returns</h4>
            <p className="text-xs text-slate-400">Hassle-free refund policy</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
