import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { COMPANY, CATEGORIES } from "@/lib/data";

export function Footer() {
  const mainCategories = CATEGORIES.slice(0, 8);

  return (
    <footer className="bg-[#0a0a0a] text-white">
      {/* CTA Banner */}
      <div className="bg-[#d83131]">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-white">
              Need expert advice? Talk to our specialists.
            </h3>
            <p className="text-red-100 text-sm mt-1">
              On-site demos, equipment hire, technical support — we come to you.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 bg-white text-[#d83131] font-bold px-5 py-3 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phone}
            </a>
            <Link
              href="/book-demo"
              className="flex items-center gap-2 bg-[#111111] text-white font-semibold px-5 py-3 rounded-lg hover:bg-[#000000] transition-colors"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/logo-footer.png"
                alt="Diamond Products Group"
                width={200}
                height={65}
                className="h-14 w-auto object-contain"
                unoptimized
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              South Africa&apos;s #1 diamond tool specialist. The only diamond tool company
              in SA with in-house laser welding facilities. Serving construction, flooring,
              glass, and quarrying industries since {COMPANY.established}.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { href: COMPANY.social.facebook, label: "Facebook", abbr: "fb", hover: "hover:bg-blue-600" },
                { href: COMPANY.social.instagram, label: "Instagram", abbr: "ig", hover: "hover:bg-pink-600" },
                { href: COMPANY.social.youtube, label: "YouTube", abbr: "yt", hover: "hover:bg-red-600" },
              ].map(({ href, label, abbr, hover }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-colors text-xs font-bold ${hover}`}
                  aria-label={label}
                >
                  {abbr}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-white mb-4">Products</h4>
            <ul className="space-y-2">
              {mainCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="text-slate-400 hover:text-red-400 transition-colors text-sm flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop"
                  className="text-red-400 hover:text-red-300 transition-colors text-sm font-semibold"
                >
                  View all products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Shop Online", href: "/shop" },
                { label: "Book a Demo", href: "/book-demo" },
                { label: "Book a Service", href: "/book-service" },
                { label: "Equipment Hire", href: "/hire" },
                { label: "Technical Support", href: "/support" },
                { label: "About Diamond Products", href: "/about" },
                { label: "News & Newsletters", href: "/news" },
                { label: "Downloads", href: "/downloads" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-red-400 transition-colors text-sm flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Locations */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 mb-6">
              <li>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-2.5 text-slate-400 hover:text-red-400 transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-red-400" />
                  <span className="text-sm font-semibold">{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-2.5 text-slate-400 hover:text-red-400 transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-red-400" />
                  <span className="text-sm">{COMPANY.email}</span>
                </a>
              </li>
            </ul>

            <h5 className="font-semibold text-slate-300 text-sm mb-3">Our Locations</h5>
            <ul className="space-y-2.5">
              {COMPANY.locations.map((loc) => (
                <li key={loc.region} className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-slate-300">{loc.region}</div>
                    <div className="text-xs text-slate-500">{loc.city} · {loc.phone}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Diamond Products Group (Pty) Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Refund Policy", href: "/refund-policy" },
              { label: "POPIA Compliance", href: "/popia" },
              { label: "Terms & Conditions", href: "/terms" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-500 hover:text-slate-300 transition-colors text-xs"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
