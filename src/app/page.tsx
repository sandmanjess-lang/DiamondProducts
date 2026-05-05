import type { Metadata } from "next";
import Link from "next/link";
import {
  Star,
  Shield,
  Truck,
  Wrench,
  Award,
  Phone,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CATEGORIES,
  FEATURED_PRODUCTS,
  TESTIMONIALS,
  BRANDS,
  FAQS,
  INDUSTRIES,
  COMPANY,
  formatPrice,
  getTotalProducts,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Diamond Products Group | South Africa's #1 Diamond Tool Specialist",
  description:
    "Buy diamond saw blades, core bits, floor grinders, polishers and construction tools online. South Africa's only diamond tool manufacturer with laser welding. Same-day dispatch. Nationwide delivery.",
};

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${
            s <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
      <span className="text-xs text-slate-500 ml-1">({count})</span>
    </div>
  );
}

const BADGE_COLORS: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700",
  green: "bg-emerald-100 text-emerald-700",
  red: "bg-red-100 text-red-700",
  orange: "bg-red-100 text-orange-700",
  purple: "bg-purple-100 text-purple-700",
};

export default function HomePage() {
  const featuredCategories = CATEGORIES.filter((c) => c.featured);

  return (
    <>
      {/* HERO */}
      <section className="relative bg-[#111111] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-400/30 text-red-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                <Zap className="w-3.5 h-3.5" />
                South Africa&apos;s Only Diamond Tool Manufacturer with Laser Welding
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-black leading-tight mb-6">
                Professional Diamond Tools{" "}
                <span className="text-[#d83131]">Built for South Africa</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl">
                From precision diamond saw blades to heavy-duty floor grinders — we manufacture,
                assemble, and support the full range of diamond tools and equipment for construction,
                flooring, glass, and quarrying. 4 locations. Same-day dispatch.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  href="/shop"
                  className="flex items-center justify-center gap-2 bg-[#d83131] hover:bg-red-700 text-white font-bold px-8 py-4 rounded-xl text-base transition-all hover:-translate-y-0.5 shadow-lg shadow-red-500/30"
                >
                  Shop All Products
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/book-demo"
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base transition-colors border border-white/20"
                >
                  Get a Free Demo
                </Link>
              </div>
              <div className="flex flex-wrap gap-5">
                {[
                  "Free delivery over R2,000",
                  "Finance available",
                  "Same-day dispatch",
                ].map((text) => (
                  <div key={text} className="flex items-center gap-1.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-red-400" />
                    {text}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "25+", label: "Years in Business", sub: "Est. 1998" },
                { number: `${getTotalProducts()}+`, label: "Products In Stock", sub: "Ready to ship" },
                { number: "4", label: "Service Locations", sub: "Nationwide" },
                { number: "100%", label: "SA Manufactured", sub: "Laser welded" },
              ].map(({ number, label, sub }) => (
                <div
                  key={label}
                  className="bg-white/10 backdrop-blur border border-white/10 rounded-2xl p-6 text-center"
                >
                  <div className="text-3xl lg:text-4xl font-black text-[#d83131] mb-1">{number}</div>
                  <div className="font-semibold text-white text-sm">{label}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: <Truck className="w-5 h-5 text-red-400" />,
                title: "Free Delivery Over R2,000",
                sub: "Nationwide, same-day dispatch before 11am",
              },
              {
                icon: <Shield className="w-5 h-5 text-red-400" />,
                title: "Quality Guaranteed",
                sub: "Laser-welded, SA-manufactured diamond tools",
              },
              {
                icon: <Wrench className="w-5 h-5 text-red-400" />,
                title: "Full Technical Support",
                sub: "On-site demos, training & service",
              },
              {
                icon: <Award className="w-5 h-5 text-red-400" />,
                title: "Finance Available",
                sub: "Flexible payment options on equipment",
              },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3 px-4 py-3">
                <div className="flex-shrink-0">{icon}</div>
                <div>
                  <div className="font-semibold text-sm text-white">{title}</div>
                  <div className="text-xs text-slate-400">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest text-[#d83131] uppercase mb-2">Our Product Range</p>
            <h2 className="text-3xl lg:text-4xl font-black text-[#111111]">Shop by Category</h2>
            <p className="text-slate-600 mt-3 max-w-xl mx-auto">
              From diamond saw blades to floor polishers — we stock the complete range for construction,
              flooring, and quarrying professionals.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                className="category-card group bg-white rounded-2xl p-5 border border-slate-200 hover:border-red-300 flex flex-col items-start"
              >
                <div className="text-3xl mb-3">{cat.icon}</div>
                <h3 className="font-bold text-[#111111] group-hover:text-[#d83131] transition-colors text-sm leading-tight mb-1">
                  {cat.name}
                </h3>
                <p className="text-slate-500 text-xs mb-3 line-clamp-2">{cat.description.slice(0, 80)}...</p>
                <div className="flex items-center justify-between w-full mt-auto">
                  <span className="text-xs text-slate-400">{cat.productCount} products</span>
                  <ChevronRight className="w-4 h-4 text-red-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
            <Link
              href="/shop"
              className="category-card group bg-[#111111] rounded-2xl p-5 flex flex-col items-start justify-between text-white"
            >
              <div className="text-3xl mb-3">🔍</div>
              <h3 className="font-bold text-lg mb-1">All Products</h3>
              <p className="text-slate-300 text-xs mb-4">Browse our full range of {getTotalProducts()}+ diamond tools and equipment.</p>
              <div className="flex items-center gap-2 text-red-400 text-sm font-semibold">
                View all
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#d83131] uppercase mb-2">Top Picks</p>
              <h2 className="text-3xl lg:text-4xl font-black text-[#111111]">Bestselling Products</h2>
            </div>
            <Link href="/shop" className="hidden sm:flex items-center gap-1 text-[#111111] font-semibold hover:text-[#d83131] transition-colors">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="product-card group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-red-300"
              >
                <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl opacity-20">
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
                  <h3 className="font-bold text-[#111111] group-hover:text-[#d83131] transition-colors text-sm leading-snug mb-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3 line-clamp-2">{product.shortDescription}</p>
                  <StarRating rating={product.rating} count={product.reviewCount} />
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                    <div>
                      {product.salePrice ? (
                        <div>
                          <span className="font-black text-[#111111] text-lg">{formatPrice(product.salePrice)}</span>
                          <span className="text-xs text-slate-400 line-through ml-2">{formatPrice(product.price)}</span>
                        </div>
                      ) : (
                        <span className="font-black text-[#111111] text-lg">{formatPrice(product.price)}</span>
                      )}
                    </div>
                    <button className="bg-[#d83131] hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY DIAMOND PRODUCTS */}
      <section className="py-16 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-2">Why Choose Us</p>
            <h2 className="text-3xl lg:text-4xl font-black">South Africa&apos;s Diamond Tool Authority</h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">
              We&apos;re not just resellers. We manufacture, laser-weld, assemble, and support every product we
              sell — giving you a competitive advantage on every job.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🔬",
                title: "Only SA Laser Welding Facility",
                description:
                  "The only diamond tool company in South Africa with in-house laser welding for blade and core drill manufacture. We control quality from raw material to finished product.",
              },
              {
                icon: "🏭",
                title: "Manufactured in South Africa",
                description:
                  "Our tools are designed for SA aggregate conditions. Local manufacture means faster turnaround, custom specs, and tooling built for how South Africans actually work.",
              },
              {
                icon: "🛠️",
                title: "Full Lifecycle Support",
                description:
                  "We don't just sell tools — we service, sharpen, retip, and repair your diamond tooling. Our technicians come to your site anywhere in South Africa.",
              },
              {
                icon: "📍",
                title: "4 Locations Nationwide",
                description:
                  "Walk-in branches in Gauteng, KwaZulu-Natal, Western Cape, and Eastern Cape. Get expert face-to-face advice and collect same-day.",
              },
            ].map(({ icon, title, description }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
              >
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRY SOLUTIONS */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest text-[#d83131] uppercase mb-2">Industry Solutions</p>
            <h2 className="text-3xl lg:text-4xl font-black text-[#111111]">Tools for Every Industry</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/solutions/${industry.slug}`}
                className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-red-300 hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-4">{industry.icon}</div>
                <h3 className="font-bold text-[#111111] group-hover:text-[#d83131] transition-colors text-lg mb-2">
                  {industry.name}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-3">{industry.description}</p>
                <ul className="space-y-1">
                  {industry.tools.slice(0, 3).map((tool) => (
                    <li key={tool} className="flex items-center gap-2 text-xs text-slate-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                      {tool}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-1 text-red-500 text-sm font-semibold mt-4">
                  View solutions <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">
            Authorised South African Distributors
          </p>
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-6 items-center">
            {BRANDS.map((brand) => (
              <div key={brand.name} className="flex items-center justify-center p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="text-center">
                  <div className="font-black text-[#111111] text-sm">{brand.name}</div>
                  <div className="text-xs text-slate-400">{brand.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest text-[#d83131] uppercase mb-2">Customer Reviews</p>
            <h2 className="text-3xl lg:text-4xl font-black text-[#111111]">Trusted by South African Professionals</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((review) => (
              <div key={review.name} className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="border-t border-slate-100 pt-4">
                  <div className="font-bold text-[#111111] text-sm">{review.name}</div>
                  <div className="text-xs text-slate-500">{review.company}</div>
                  <div className="text-xs text-red-500 mt-1 font-medium">{review.project}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest text-[#d83131] uppercase mb-2">FAQs</p>
            <h2 className="text-3xl lg:text-4xl font-black text-[#111111]">Frequently Asked Questions</h2>
            <p className="text-slate-500 mt-3">Everything you need to know about our diamond tools and services.</p>
          </div>
          <Accordion className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={i}
                className="bg-slate-50 border border-slate-200 rounded-xl px-5 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold text-[#111111] py-5 text-sm">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-sm leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* FAQ JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: FAQS.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              }),
            }}
          />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 bg-gradient-to-r from-[#111111] to-[#222222] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-black mb-4">Ready to Upgrade Your Diamond Tooling?</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
            Get expert advice, competitive pricing, and same-day dispatch. Call us now or shop online —
            South Africa-wide delivery guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="flex items-center gap-2 bg-[#d83131] hover:bg-red-700 text-white font-bold px-8 py-4 rounded-xl text-base transition-all hover:-translate-y-0.5 shadow-lg"
            >
              Shop Online Now <ChevronRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base transition-colors border border-white/20"
            >
              <Phone className="w-5 h-5" />
              Call {COMPANY.phone}
            </a>
            <Link
              href="/book-demo"
              className="flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-semibold px-6 py-4 rounded-xl text-base transition-colors border border-white/20"
            >
              Book a Free Demo
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-slate-400">
            {["No minimum order", "Finance available", "30-day returns", "Technical support included"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-400" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* LocalBusiness JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Diamond Products Group",
            description:
              "South Africa's #1 diamond tool specialist. Manufacturer and supplier of diamond saw blades, core bits, floor grinders, polishers and construction equipment.",
            url: "https://www.diamondpc.co.za",
            telephone: "+27-11-552-8310",
            priceRange: "R60 - R100,000+",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Jet Park",
              addressLocality: "Ekurhuleni",
              addressRegion: "Gauteng",
              postalCode: "1459",
              addressCountry: "ZA",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "127",
            },
          }),
        }}
      />
    </>
  );
}
