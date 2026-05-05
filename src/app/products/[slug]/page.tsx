import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight,
  Star,
  CheckCircle2,
  Phone,
  ShoppingCart,
  Truck,
  Shield,
  Wrench,
  Share2,
  Heart,
} from "lucide-react";
import { FEATURED_PRODUCTS, CATEGORIES, COMPANY, formatPrice } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FEATURED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} | Diamond Products Group South Africa`,
    description: `Buy ${product.name} in South Africa. ${product.shortDescription} ${product.specs.join(". ")}. Free delivery over R2,000.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const cat = CATEGORIES.find((c) => c.slug === product.category);
  const relatedProducts = FEATURED_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const displayPrice = product.salePrice ?? product.price;
  const savings = product.salePrice ? product.price - product.salePrice : null;
  const savingsPct = savings ? Math.round((savings / product.price) * 100) : null;

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-slate-500 flex-wrap">
            <Link href="/" className="hover:text-[#d83131] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/shop" className="hover:text-[#d83131] transition-colors">Shop</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            {cat && (
              <>
                <Link href={`/shop/${cat.slug}`} className="hover:text-[#d83131] transition-colors">
                  {cat.name}
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            )}
            <span className="text-slate-900 font-medium line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center relative overflow-hidden border border-slate-200">
              <div className="text-[8rem] opacity-20">{cat?.icon}</div>
              {savingsPct && (
                <div className="absolute top-4 left-4 bg-red-500 text-white font-black text-lg px-4 py-2 rounded-xl shadow-lg">
                  {savingsPct}% OFF
                </div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center text-slate-500 hover:text-red-500 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center text-slate-500 hover:text-[#111111] transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            {/* Thumbnail strip placeholder */}
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl border-2 ${i === 1 ? "border-red-400" : "border-slate-200"} bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center cursor-pointer hover:border-red-300 transition-colors`}
                >
                  <span className="text-2xl opacity-20">{cat?.icon}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {/* Category + SKU */}
            <div className="flex items-center gap-3 mb-3">
              {cat && (
                <Link
                  href={`/shop/${cat.slug}`}
                  className="text-xs font-semibold text-[#d83131] hover:underline"
                >
                  {cat.name}
                </Link>
              )}
              <span className="text-xs text-slate-400">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl lg:text-3xl font-black text-[#111111] mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-700">{product.rating}</span>
              <span className="text-sm text-slate-500">({product.reviewCount} reviews)</span>
              <Link href="#reviews" className="text-sm text-[#d83131] hover:underline">
                Read reviews
              </Link>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-5 pb-5 border-b border-slate-200">
              <span className="text-4xl font-black text-[#111111]">
                {formatPrice(displayPrice)}
              </span>
              {product.salePrice && (
                <>
                  <span className="text-xl text-slate-400 line-through">{formatPrice(product.price)}</span>
                  <span className="bg-red-100 text-red-600 font-bold text-sm px-3 py-1 rounded-full">
                    Save {formatPrice(savings!)}
                  </span>
                </>
              )}
            </div>

            {/* Short description */}
            <p className="text-slate-600 leading-relaxed mb-6">{product.shortDescription}</p>

            {/* Key Specs */}
            <div className="bg-slate-50 rounded-xl p-4 mb-6">
              <h3 className="font-bold text-[#111111] text-sm mb-3">Key Specifications</h3>
              <ul className="grid grid-cols-2 gap-2">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stock status */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2.5 h-2.5 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
              <span className={`text-sm font-semibold ${product.inStock ? "text-green-600" : "text-red-600"}`}>
                {product.inStock ? "In Stock — Ready to Dispatch" : "Out of Stock"}
              </span>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
                <button className="px-4 py-3 text-slate-600 hover:bg-slate-100 font-bold transition-colors">−</button>
                <span className="px-4 py-3 font-semibold text-slate-900 border-x border-slate-300">1</span>
                <button className="px-4 py-3 text-slate-600 hover:bg-slate-100 font-bold transition-colors">+</button>
              </div>
              <button className="flex-1 flex items-center justify-center gap-2 bg-[#d83131] hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-red-500/20">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
            </div>

            {/* Get a Quote button */}
            <div className="flex gap-3 mb-6">
              <Link
                href="/contact"
                className="flex-1 flex items-center justify-center gap-2 border-2 border-[#111111] text-[#111111] font-semibold py-3 rounded-xl hover:bg-[#111111] hover:text-white transition-colors"
              >
                Get a Trade Quote
              </Link>
              <a
                href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 bg-slate-900 text-white font-semibold py-3 px-4 rounded-xl hover:bg-slate-800 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">{COMPANY.phone}</span>
              </a>
            </div>

            {/* Finance note */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-6">
              <p className="text-sm text-blue-700 font-medium">
                💳 Finance available on orders over R10,000 — contact us for flexible payment options.
              </p>
            </div>

            {/* Delivery promises */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <Truck className="w-4 h-4 text-red-500" />, title: "Free Delivery", sub: "Orders over R2,000" },
                { icon: <Shield className="w-4 h-4 text-red-500" />, title: "30-Day Returns", sub: "Hassle-free returns" },
                { icon: <Wrench className="w-4 h-4 text-red-500" />, title: "Tech Support", sub: "Included with purchase" },
              ].map(({ icon, title, sub }) => (
                <div key={title} className="bg-slate-50 rounded-xl p-3 text-center">
                  <div className="flex justify-center mb-1">{icon}</div>
                  <div className="font-semibold text-xs text-[#111111]">{title}</div>
                  <div className="text-xs text-slate-400">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Description / Specs / Reviews */}
        <div className="mb-16">
          <div className="border-b border-slate-200 mb-8">
            <div className="flex gap-8 overflow-x-auto">
              {["Description", "Specifications", "Reviews", "Downloads"].map((tab, i) => (
                <button
                  key={tab}
                  className={`pb-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                    i === 0
                      ? "border-[#d83131] text-[#d83131]"
                      : "border-transparent text-slate-500 hover:text-[#111111]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-bold text-[#111111] text-xl mb-4">Product Description</h2>
              <div className="prose prose-slate max-w-none text-slate-600 text-sm leading-relaxed space-y-4">
                <p>{product.shortDescription}</p>
                <p>
                  Engineered specifically for South African construction and industrial applications,
                  this {product.name.toLowerCase()} from Diamond Products Group delivers superior
                  performance in local aggregate and substrate conditions. Manufactured and assembled
                  at our Jet Park facility with our exclusive laser welding technology.
                </p>
                <p>
                  All Diamond Products tools undergo rigorous quality control testing before dispatch.
                  Our technical team is available for on-site support, training, and troubleshooting
                  anywhere in South Africa.
                </p>
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-[#111111] text-lg mb-4">Full Specifications</h3>
                <div className="bg-slate-50 rounded-xl overflow-hidden">
                  <table className="w-full text-sm">
                    <tbody>
                      {product.specs.map((spec, i) => (
                        <tr key={spec} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                          <td className="px-4 py-3 font-medium text-slate-700 w-1/3">
                            {spec.split(":")[0] ?? `Specification ${i + 1}`}
                          </td>
                          <td className="px-4 py-3 text-slate-600">{spec}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div>
              {/* Contact for more info */}
              <div className="bg-[#111111] text-white rounded-2xl p-6 sticky top-24">
                <h3 className="font-bold text-lg mb-2">Talk to a Specialist</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Not sure if this is the right product for your application? Our diamond tool
                  specialists can advise on the best solution.
                </p>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 justify-center bg-[#d83131] text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-colors mb-3"
                >
                  <Phone className="w-4 h-4" />
                  {COMPANY.phone}
                </a>
                <Link
                  href="/book-demo"
                  className="flex items-center justify-center bg-white/10 text-white font-semibold py-3 rounded-xl hover:bg-white/20 transition-colors text-sm"
                >
                  Book a Free Demo
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-black text-[#111111] text-2xl mb-6">You May Also Need</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/products/${rp.slug}`}
                  className="product-card group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-red-300 flex"
                >
                  <div className="w-24 flex-shrink-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                    <span className="text-3xl opacity-30">{cat?.icon}</span>
                  </div>
                  <div className="p-4 flex-1">
                    <h3 className="font-bold text-[#111111] group-hover:text-[#d83131] transition-colors text-sm leading-snug mb-2">
                      {rp.name}
                    </h3>
                    <div className="font-black text-[#111111]">
                      {formatPrice(rp.salePrice ?? rp.price)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.shortDescription,
            sku: product.sku,
            brand: { "@type": "Brand", name: "Diamond Products Group" },
            offers: {
              "@type": "Offer",
              priceCurrency: "ZAR",
              price: displayPrice.toString(),
              availability: product.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
              seller: { "@type": "Organization", name: "Diamond Products Group" },
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: product.rating.toString(),
              reviewCount: product.reviewCount.toString(),
            },
          }),
        }}
      />
    </>
  );
}
