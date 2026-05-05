"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Phone, ShoppingCart, Search, ChevronDown, MapPin } from "lucide-react";
import { CATEGORIES, COMPANY } from "@/lib/data";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  {
    label: "Products",
    href: "/shop",
    hasMega: true,
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Construction", href: "/solutions/construction" },
      { label: "Flooring Contractors", href: "/solutions/flooring" },
      { label: "Glass Industry", href: "/solutions/glass" },
      { label: "Quarrying & Mining", href: "/solutions/quarrying" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Book a Demo", href: "/book-demo" },
      { label: "Book a Service", href: "/book-service" },
      { label: "Equipment Hire", href: "/hire" },
      { label: "Technical Support", href: "/support" },
    ],
  },
  { label: "Brands", href: "/brands" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const featuredCategories = CATEGORIES.filter((c) => c.featured);

  return (
    <>
      {/* Top Info Bar */}
      <div className="hidden lg:block bg-[#111111] text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 hover:text-red-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="font-semibold">{COMPANY.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hover:text-red-400 transition-colors hidden xl:block"
            >
              {COMPANY.email}
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-red-400" />
              4 locations nationwide
            </span>
            <span className="text-slate-300">
              Same-day dispatch on orders before 11am
            </span>
            <Link
              href="/book-demo"
              className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-semibold transition-colors"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-md" : "shadow-sm"
        }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <Image
                src="/logo-header.png"
                alt="Diamond Products Group"
                width={220}
                height={72}
                className="h-12 lg:h-14 w-auto object-contain"
                priority
                unoptimized
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    (item.hasMega || item.children) && setActiveMenu(item.label)
                  }
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeMenu === item.label
                        ? "text-[#d83131] bg-red-50"
                        : "text-slate-700 hover:text-[#111111] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                    {(item.hasMega || item.children) && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          activeMenu === item.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>

                  {/* Mega Menu for Products */}
                  {item.hasMega && activeMenu === item.label && (
                    <div className="mega-menu absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white rounded-xl shadow-2xl border border-slate-100 p-6 mt-1">
                      <div className="grid grid-cols-4 gap-4">
                        {featuredCategories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/shop/${cat.slug}`}
                            className="group flex flex-col items-start p-3 rounded-lg hover:bg-red-50 transition-colors border border-transparent hover:border-red-100"
                            onClick={() => setActiveMenu(null)}
                          >
                            <span className="text-2xl mb-2">{cat.icon}</span>
                            <span className="font-semibold text-[#111111] text-sm group-hover:text-[#d83131] transition-colors leading-tight">
                              {cat.name}
                            </span>
                            <span className="text-xs text-slate-500 mt-1">
                              {cat.productCount} products
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href="/shop"
                          className="text-sm font-semibold text-[#111111] hover:text-[#d83131] transition-colors"
                          onClick={() => setActiveMenu(null)}
                        >
                          View all products →
                        </Link>
                        <Link
                          href="/shop?filter=new"
                          className="text-sm text-slate-500 hover:text-[#d83131] transition-colors"
                          onClick={() => setActiveMenu(null)}
                        >
                          What's new
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Regular Dropdown */}
                  {item.children && !item.hasMega && activeMenu === item.label && (
                    <div className="mega-menu absolute top-full left-0 w-52 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 mt-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-red-50 hover:text-[#d83131] transition-colors font-medium"
                          onClick={() => setActiveMenu(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="hidden md:block">
                {searchOpen ? (
                  <div className="flex items-center gap-2">
                    <Input
                      autoFocus
                      placeholder="Search diamond tools..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-52 h-9 text-sm"
                    />
                    <button
                      onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 text-slate-500 hover:text-[#111111] hover:bg-slate-50 rounded-md transition-colors"
                    aria-label="Search"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Phone CTA — desktop */}
              <a
                href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                className="hidden lg:flex items-center gap-2 bg-[#111111] text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#000000] transition-colors"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phone}
              </a>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-slate-500 hover:text-[#111111] hover:bg-slate-50 rounded-md transition-colors"
                aria-label="Shopping cart"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#d83131] text-white text-xs font-bold rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors">
                  <Menu className="w-5 h-5" />
                  <span className="sr-only">Open menu</span>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 p-0">
                  <SheetHeader className="px-6 py-3 bg-[#111111] flex items-center">
                    <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                    <Image
                      src="/logo-header.png"
                      alt="Diamond Products Group"
                      width={160}
                      height={52}
                      className="h-10 w-auto object-contain brightness-0 invert"
                      unoptimized
                    />
                  </SheetHeader>
                  <div className="flex flex-col py-4 overflow-y-auto h-full pb-20">
                    {/* Mobile Phone */}
                    <a
                      href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-3 px-6 py-3 bg-red-50 text-[#111111] font-semibold mb-2"
                    >
                      <Phone className="w-4 h-4 text-red-500" />
                      {COMPANY.phone}
                    </a>

                    {/* Mobile Search */}
                    <div className="px-6 py-3">
                      <Input placeholder="Search diamond tools..." className="w-full" />
                    </div>

                    {/* Mobile Nav Items */}
                    {NAV_ITEMS.map((item) => (
                      <div key={item.label}>
                        <Link
                          href={item.href}
                          className="flex items-center px-6 py-3 text-sm font-semibold text-slate-800 hover:text-[#d83131] hover:bg-red-50 transition-colors border-b border-slate-100"
                        >
                          {item.label}
                        </Link>
                        {item.children && (
                          <div className="bg-slate-50">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block px-8 py-2.5 text-sm text-slate-600 hover:text-[#d83131] transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                        {item.hasMega && (
                          <div className="bg-slate-50">
                            {featuredCategories.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/shop/${cat.slug}`}
                                className="flex items-center gap-2 px-8 py-2.5 text-sm text-slate-600 hover:text-[#d83131] transition-colors"
                              >
                                <span>{cat.icon}</span>
                                {cat.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    <div className="px-6 mt-4">
                      <Link
                        href="/book-demo"
                        className="block w-full text-center bg-[#d83131] text-white font-semibold py-3 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Book a Free Demo
                      </Link>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
