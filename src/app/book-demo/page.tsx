import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Phone, Mail, MapPin, CheckCircle2, Clock } from "lucide-react";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book a Free Diamond Tool Demo | Diamond Products Group South Africa",
  description:
    "Book a free on-site product demonstration with Diamond Products Group. We come to your site anywhere in South Africa. See our floor grinders, core drills, and diamond tools in action.",
};

export default function BookDemoPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-[#d83131] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-medium">Book a Demo</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#111111] to-[#222222] text-white py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-400/30 text-red-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            100% Free — No Obligation
          </div>
          <h1 className="text-3xl lg:text-4xl font-black mb-4">
            Book a Free On-Site Product Demo
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            See Diamond Products&apos; diamond tools and equipment in action on your site or at our
            Jet Park showroom. Our specialists will demonstrate the right solution for your application.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8">
            <h2 className="font-black text-[#111111] text-xl mb-6">Request a Demo</h2>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    First Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Riaan"
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    placeholder="van der Merwe"
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Company Name *
                </label>
                <input
                  type="text"
                  placeholder="ABC Construction (Pty) Ltd"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="011 000 0000"
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="riaan@company.co.za"
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Products / Equipment of Interest *
                </label>
                <select className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent text-slate-700">
                  <option value="">Select category...</option>
                  <option>Diamond Saw Blades</option>
                  <option>Diamond Core Bits & Core Drilling</option>
                  <option>Floor Grinders</option>
                  <option>Floor Polishers</option>
                  <option>Vacuums & Dust Collectors</option>
                  <option>Shotblasters</option>
                  <option>Floor Strippers</option>
                  <option>Scarifiers</option>
                  <option>Glass Polishers</option>
                  <option>Multiple products</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Demo Location Preference
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["On-site (you come to us)", "At my site / project", "Online / Video call", "Flexible"].map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2.5 cursor-pointer hover:border-red-300 transition-colors"
                    >
                      <input type="radio" name="location" className="text-red-500" />
                      <span className="text-xs font-medium text-slate-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Tell us about your project or application
                </label>
                <textarea
                  rows={4}
                  placeholder="E.g. We need to core drill through 400mm reinforced concrete for a civil engineering project in Johannesburg..."
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#d83131] hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-red-500/20 text-base"
              >
                Request My Free Demo
              </button>
              <p className="text-xs text-slate-400 text-center">
                We typically respond within 2 business hours. No spam, no obligation.
              </p>
            </form>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            {/* What to expect */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <h3 className="font-bold text-[#111111] text-lg mb-4">What to Expect</h3>
              <ul className="space-y-4">
                {[
                  {
                    step: "1",
                    title: "We confirm your booking",
                    desc: "A specialist contacts you within 2 business hours to discuss your requirements and schedule your demo.",
                  },
                  {
                    step: "2",
                    title: "Expert comes to your site",
                    desc: "We bring the equipment to you — anywhere in Gauteng, KZN, Western Cape, or Eastern Cape.",
                  },
                  {
                    step: "3",
                    title: "Hands-on demonstration",
                    desc: "See real performance on your actual substrate. Ask questions. No pressure to buy.",
                  },
                  {
                    step: "4",
                    title: "Get a tailored quote",
                    desc: "If you're happy, we provide a detailed quote with the exact tooling for your project and budget.",
                  },
                ].map(({ step, title, desc }) => (
                  <li key={step} className="flex gap-4">
                    <div className="w-8 h-8 bg-[#d83131] text-white rounded-full flex items-center justify-center font-black text-sm flex-shrink-0">
                      {step}
                    </div>
                    <div>
                      <div className="font-semibold text-[#111111] text-sm">{title}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Demo available for */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-bold text-[#111111] text-base mb-3">Popular Demo Equipment</h3>
              <ul className="space-y-2">
                {[
                  "Lavina Floor Grinders (single & multi-head)",
                  "Core Drilling Machines (electric & hydraulic)",
                  "Scarifiers & Surface Preparation Equipment",
                  "Shot Blasters",
                  "Floor Strippers & Polishers",
                  "Glass Polishing Systems",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact alternatives */}
            <div className="bg-[#111111] text-white rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Prefer to Call?</h3>
              <div className="space-y-3">
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm hover:text-red-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-red-400" />
                  <span className="font-semibold">{COMPANY.phone}</span>
                  <span className="text-slate-400">(toll-free)</span>
                </a>
                <a
                  href={`tel:${COMPANY.phoneIntl.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm hover:text-red-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-red-400" />
                  <span>{COMPANY.phoneIntl}</span>
                  <span className="text-slate-400">(international)</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 text-sm hover:text-red-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-red-400" />
                  {COMPANY.email}
                </a>
                <div className="flex items-start gap-3 text-sm text-slate-300 pt-2 border-t border-white/10">
                  <Clock className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <span>Mon–Fri: 07:30–17:00 · Sat: 08:00–12:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
