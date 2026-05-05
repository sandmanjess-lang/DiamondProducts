import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Star, SlidersHorizontal, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, FEATURED_PRODUCTS, formatPrice, getTotalProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop Diamond Tools | Diamond Saw Blades, Core Bits, Floor Grinders",
  description:
    "Shop South Africa's widest range of diamond tools online. Diamond saw blades, core bits, floor grinders, polishers, scarifiers and more. Free delivery over R2,000. Same-day dispatch.",
};

const BADGE_COLORS: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700",
  green: "bg-emerald-100 text-emerald-700",
  red: "bg-red-100 text-red-700",
  orange: "bg-red-100 text-orange-700",
  purple: "bg-purple-100 text-purple-700",
};

export default function ShopPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-[#d83131] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-medium">Shop</span>
          </nav>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#111111] to-[#222222] text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl lg:text-4xl font-black mb-2">
            Diamond Tools & Equipment
          </h1>
          <p className="text-slate-300 max-w-2xl">
            South Africa&apos;s most comprehensive range of professional diamond tools.
            {getTotalProducts()}+ products across {CATEGORIES.length} categories. Same-day dispatch on stocked items.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sticky top-24">
              <h2 className="font-bold text-[#111111] text-sm uppercase tracking-wide mb-4 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Browse Categories
              </h2>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/shop"
                    className="flex items-center justify-between w-full px-3 py-2 rounded-lg bg-red-50 text-[#d83131] font-semibold text-sm"
                  >
                    All Products
                    <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">{getTotalProducts()}</span>
                  </Link>
                </li>
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/shop/${cat.slug}`}
                      className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-slate-600 hover:bg-red-50 hover:text-[#d83131] transition-colors text-sm"
                    >
                      <span className="flex items-center gap-2">
                        <span>{cat.icon}</span>
                        {cat.shortName}
                      </span>
                      <span className="text-xs text-slate-400">{cat.productCount}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Price Filter */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <h3 className="font-bold text-[#111111] text-sm uppercase tracking-wide mb-4">Price Range</h3>
                <div className="space-y-2">
                  {[
                    { label: "Under R500", href: "/shop?price=0-500" },
                    { label: "R500 – R2,000", href: "/shop?price=500-2000" },
                    { label: "R2,000 – R10,000", href: "/shop?price=2000-10000" },
                    { label: "R10,000 – R50,000", href: "/shop?price=10000-50000" },
                    { label: "R50,000+", href: "/shop?price=50000" },
                  ].map((range) => (
                    <Link
                      key={range.href}
                      href={range.href}
                      className="block px-3 py-1.5 rounded-lg text-sm text-slate-600 hover:bg-red-50 hover:text-[#d83131] transition-colors"
                    >
                      {range.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Get a Quote CTA */}
              <div className="mt-6 bg-[#111111] rounded-xl p-4 text-white">
                <h3 className="font-bold text-sm mb-1">Need a Quote?</h3>
                <p className="text-xs text-slate-300 mb-3">Custom tooling, bulk orders, or trade pricing.</p>
                <Link
                  href="/contact"
                  className="block text-center bg-[#d83131] hover:bg-red-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <p className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-900">{getTotalProducts()} products</span>
              </p>
              <select className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-red-400">
                <option>Sort: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Best Sellers</option>
                <option>Newest</option>
              </select>
            </div>

            {/* Category Cards */}
            <div className="mb-10">
              <h2 className="font-black text-[#111111] text-xl mb-4">Shop by Category</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop/${cat.slug}`}
                    className="category-card group bg-white border border-slate-200 rounded-xl p-4 hover:border-red-300 flex items-center gap-3"
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <div>
                      <div className="font-semibold text-[#111111] group-hover:text-[#d83131] transition-colors text-sm leading-tight">
                        {cat.shortName}
                      </div>
                      <div className="text-xs text-slate-400">{cat.productCount} products</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Featured Products */}
            <div>
              <h2 className="font-black text-[#111111] text-xl mb-4">Bestsellers</h2>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {FEATURED_PRODUCTS.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="product-card group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-red-300"
                  >
                    <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      <div className="text-5xl opacity-20">
                        {CATEGORIES.find((c) => c.slug === product.category)?.icon}
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${BADGE_COLORS[product.badgeColor] ?? BADGE_COLORS.blue}`}>
                          {product.badge}
                        </span>
                      </div>
                      {product.salePrice && (
                        <div className="absolute top-3 right-3">
                          <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">SALE</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-slate-500 mb-1">{product.categoryName}</div>
                      <h3 className="font-bold text-[#111111] group-hover:text-[#d83131] transition-colors text-sm mb-2 leading-snug">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-3">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${s <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
                          />
                        ))}
                        <span className="text-xs text-slate-500 ml-1">({product.reviewCount})</span>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div>
                          {product.salePrice ? (
                            <div>
                              <span className="font-black text-[#111111]">{formatPrice(product.salePrice)}</span>
                              <span className="text-xs text-slate-400 line-through ml-1">{formatPrice(product.price)}</span>
                            </div>
                          ) : (
                            <span className="font-black text-[#111111]">{formatPrice(product.price)}</span>
                          )}
                        </div>
                        <button className="bg-[#d83131] hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
