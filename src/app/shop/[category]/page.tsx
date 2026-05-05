import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Star, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { CATEGORIES, FEATURED_PRODUCTS, COMPANY, formatPrice } from "@/lib/data";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: cat.seoTitle,
    description: cat.seoDescription,
    openGraph: {
      title: cat.seoTitle,
      description: cat.seoDescription,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  const catProducts = FEATURED_PRODUCTS.filter((p) => p.category === slug);
  const allProducts = catProducts.length > 0 ? catProducts : FEATURED_PRODUCTS.slice(0, 3);

  const BADGE_COLORS: Record<string, string> = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-emerald-100 text-emerald-700",
    red: "bg-red-100 text-red-700",
    orange: "bg-red-100 text-orange-700",
    purple: "bg-purple-100 text-purple-700",
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-[#d83131] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/shop" className="hover:text-[#d83131] transition-colors">Shop</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-medium">{cat.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Hero */}
      <div className="bg-gradient-to-r from-[#111111] to-[#222222] text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-start gap-4">
            <span className="text-5xl">{cat.icon}</span>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-3xl lg:text-4xl font-black">{cat.name}</h1>
                {cat.isComplianceRelevant && (
                  <span className="flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    OEL Compliance Relevant
                  </span>
                )}
              </div>
              <p className="text-slate-300 max-w-2xl">{cat.description}</p>
              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-red-400" />
                  {cat.productCount} products in stock
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-red-400" />
                  Free delivery over R2,000
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-red-400" />
                  Same-day dispatch before 11am
                </span>
              </div>
              {/* Buyer types */}
              {cat.buyerTypes.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {cat.buyerTypes.map((bt) => (
                    <span key={bt} className="bg-white/10 text-slate-300 text-xs px-2.5 py-1 rounded-full capitalize">
                      {bt}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Subcategory Strip */}
      {cat.subcategories.length > 0 && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide whitespace-nowrap pr-2 border-r border-slate-200 mr-1">
                Browse:
              </span>
              {cat.subcategories.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/shop/${cat.slug}/${sub.slug}`}
                  className="flex items-center gap-1 whitespace-nowrap bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-300 text-slate-700 hover:text-[#d83131] text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                >
                  {sub.name}
                  <ChevronRight className="w-3 h-3 opacity-60" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sticky top-24">
              <h2 className="font-bold text-[#111111] text-sm uppercase tracking-wide mb-4">All Categories</h2>
              <ul className="space-y-1">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/shop/${c.slug}`}
                      className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                        c.slug === slug
                          ? "bg-red-50 text-[#d83131] font-semibold"
                          : "text-slate-600 hover:bg-red-50 hover:text-[#d83131]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{c.icon}</span>
                        {c.shortName}
                      </span>
                      <span className="text-xs text-slate-400">{c.productCount}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Expert CTA */}
              <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h3 className="font-bold text-[#111111] text-sm mb-1">Not sure which to choose?</h3>
                <p className="text-xs text-slate-500 mb-3">
                  Our diamond tool specialists will recommend the right product for your application.
                </p>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 justify-center bg-[#111111] text-white text-xs font-bold py-2.5 rounded-lg hover:bg-[#000000] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="lg:col-span-3">
            {/* Subcategory cards (above product grid) */}
            {cat.subcategories.length > 0 && (
              <div className="mb-8">
                <h2 className="font-black text-[#111111] text-lg mb-3">Browse by Type</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {cat.subcategories.map((sub) => (
                    <Link
                      key={sub.slug}
                      href={`/shop/${cat.slug}/${sub.slug}`}
                      className="group bg-white border border-slate-200 hover:border-red-300 rounded-xl p-4 transition-colors"
                    >
                      <div className="font-semibold text-sm text-[#111111] group-hover:text-[#d83131] transition-colors mb-1 leading-snug">
                        {sub.name}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{sub.description}</p>
                      <div className="flex items-center gap-1 text-xs text-[#d83131] font-semibold mt-2">
                        Shop now <ChevronRight className="w-3 h-3" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-900">{cat.productCount} products</span> in {cat.name}
              </p>
              <select className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-red-400">
                <option>Sort: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Best Sellers</option>
              </select>
            </div>

            {allProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {allProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="product-card group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-red-300"
                  >
                    <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      <div className="text-5xl opacity-20">{cat.icon}</div>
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
                      <h3 className="font-bold text-[#111111] group-hover:text-[#d83131] transition-colors text-sm mb-2 leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mb-3 line-clamp-2">{product.shortDescription}</p>
                      <div className="flex items-center gap-1 mb-3">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${s <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
                          />
                        ))}
                        <span className="text-xs text-slate-500 ml-1">({product.reviewCount})</span>
                      </div>
                      <ul className="space-y-1 mb-3">
                        {product.specs.slice(0, 2).map((spec) => (
                          <li key={spec} className="flex items-center gap-1.5 text-xs text-slate-500">
                            <CheckCircle2 className="w-3 h-3 text-green-500 flex-shrink-0" />
                            {spec}
                          </li>
                        ))}
                      </ul>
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
            ) : (
              <div className="text-center py-20 text-slate-400">
                <div className="text-6xl mb-4">{cat.icon}</div>
                <h3 className="font-bold text-lg text-slate-600 mb-2">Products coming soon</h3>
                <p className="text-sm mb-6">
                  We&apos;re loading our full {cat.name} range. Contact us for availability.
                </p>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 bg-[#d83131] text-white font-semibold px-6 py-3 rounded-xl hover:bg-red-700 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call {COMPANY.phone}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Section — GEO / AI citation optimised */}
      {cat.seoFaqs.length > 0 && (
        <section className="bg-white border-t border-slate-200 py-12">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-black text-[#111111] mb-2">
              Frequently Asked Questions — {cat.name}
            </h2>
            <p className="text-slate-500 text-sm mb-8">
              Expert answers from Diamond Products Group&apos;s technical team.
            </p>
            <div className="space-y-4">
              {cat.seoFaqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-slate-50 border border-slate-200 rounded-xl overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-semibold text-[#111111] text-sm list-none hover:bg-red-50 transition-colors">
                    <span>{faq.question}</span>
                    <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SEO Content Block */}
      <section className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-black text-[#111111] mb-4">
            {cat.name} in South Africa — Expert Advice & Quality Tools
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Diamond Products Group is South Africa&apos;s leading supplier of professional {cat.name.toLowerCase()}.
            With our in-house laser welding facility — the only one of its kind in South Africa — we manufacture
            diamond tooling that outperforms imported alternatives in local concrete and aggregate conditions.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Whether you&apos;re a flooring contractor in Johannesburg, a civil engineer in Cape Town, or a
            quarrying operation in the Northern Cape, our technical team will recommend the right
            {" "}{cat.name.toLowerCase()} for your specific application, substrate, and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 bg-[#111111] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#000000] transition-colors"
            >
              Get Expert Advice
            </Link>
            <Link
              href="/book-demo"
              className="flex items-center justify-center gap-2 border-2 border-[#111111] text-[#111111] font-semibold px-6 py-3 rounded-xl hover:bg-[#111111] hover:text-white transition-colors"
            >
              Book a Product Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: cat.seoTitle,
              description: cat.seoDescription,
              url: `https://www.diamondpc.co.za/shop/${cat.slug}`,
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.diamondpc.co.za" },
                  { "@type": "ListItem", position: 2, name: "Shop", item: "https://www.diamondpc.co.za/shop" },
                  { "@type": "ListItem", position: 3, name: cat.name, item: `https://www.diamondpc.co.za/shop/${cat.slug}` },
                ],
              },
            },
            ...(cat.seoFaqs.length > 0 ? [{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: cat.seoFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }] : []),
          ]),
        }}
      />
    </>
  );
}
