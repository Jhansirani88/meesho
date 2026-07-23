import { prisma } from "@/lib/prisma";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFilters } from "@/components/products/ProductFilters";
import Link from "next/link";
import { ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";

export const revalidate = 0; // Dynamic route

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
    featured?: string;
    bestSeller?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || "";
  const category = params.category || "";
  const minPrice = params.minPrice ? parseFloat(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? parseFloat(params.maxPrice) : undefined;
  const sort = params.sort || "newest";
  const page = parseInt(params.page || "1", 10);
  const limit = 12;

  // Build Prisma query filters
  const where: any = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  if (category) {
    where.OR = [
      { categoryId: category },
      { category: { slug: category } },
    ];
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) where.price.gte = minPrice;
    if (maxPrice !== undefined) where.price.lte = maxPrice;
  }

  if (params.featured === "true") where.isFeatured = true;
  if (params.bestSeller === "true") where.isBestSeller = true;

  let orderBy: any = { createdAt: "desc" };
  if (sort === "price-asc") orderBy = { price: "asc" };
  if (sort === "price-desc") orderBy = { price: "desc" };
  if (sort === "name-asc") orderBy = { name: "asc" };

  const skip = (page - 1) * limit;

  let products: any[] = [];
  let total = 0;
  let categories: any[] = [];

  try {
    [products, total, categories] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: true },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
      prisma.category.findMany({ orderBy: { name: "asc" } }),
    ]);
  } catch (error) {
    console.error("Products fetch error:", error);
  }

  const totalPages = Math.ceil(total / limit) || 1;

  const buildPaginationUrl = (newPage: number) => {
    const currentParams = new URLSearchParams(params as any);
    currentParams.set("page", newPage.toString());
    return `/products?${currentParams.toString()}`;
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-violet-500" />
            {search ? `Search results for "${search}"` : category ? "Category Collection" : "All Products"}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Showing {products.length} of {total} items found
          </p>
        </div>

        {search && (
          <Link
            href="/products"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
          >
            Clear Search
          </Link>
        )}
      </div>

      {/* Main Grid & Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <div className="lg:col-span-1">
          <ProductFilters categories={categories} />
        </div>

        {/* Right Product Grid */}
        <div className="lg:col-span-3 space-y-8">
          <ProductGrid products={products} />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6 border-t border-slate-800">
              {page > 1 && (
                <Link
                  href={buildPaginationUrl(page - 1)}
                  className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Link>
              )}

              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1;
                const isCurrent = pageNum === page;
                return (
                  <Link
                    key={pageNum}
                    href={buildPaginationUrl(pageNum)}
                    className={`w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center transition-all ${
                      isCurrent
                        ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                        : "bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    {pageNum}
                  </Link>
                );
              })}

              {page < totalPages && (
                <Link
                  href={buildPaginationUrl(page + 1)}
                  className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
