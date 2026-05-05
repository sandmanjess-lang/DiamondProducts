import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Diamond Products Group | South Africa's #1 Diamond Tool Specialist",
    template: "%s | Diamond Products Group South Africa",
  },
  description:
    "South Africa's leading manufacturer and supplier of diamond saw blades, core bits, floor grinders, polishers, scarifiers and construction diamond tools. Laser welding facility. Nationwide delivery.",
  keywords: [
    "diamond saw blades South Africa",
    "diamond core bits",
    "floor grinders South Africa",
    "core drilling machines",
    "floor polishers",
    "scarifiers",
    "dust collectors",
    "shotblasters",
    "glass polishers",
    "diamond tools",
    "construction equipment South Africa",
    "concrete cutting tools",
  ],
  authors: [{ name: "Diamond Products Group" }],
  creator: "Diamond Products Group",
  publisher: "Diamond Products Group",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://www.diamondpc.co.za",
    siteName: "Diamond Products Group",
    title: "Diamond Products Group | South Africa's #1 Diamond Tool Specialist",
    description:
      "South Africa's leading manufacturer and supplier of diamond saw blades, core bits, floor grinders, polishers, and construction tools. Laser welding. 4 locations. Nationwide delivery.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Diamond Products Group - South Africa's #1 Diamond Tool Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diamond Products Group | South Africa's #1 Diamond Tool Specialist",
    description:
      "South Africa's leading manufacturer and supplier of diamond tools. Shop online for diamond saw blades, core bits, floor grinders and more.",
  },
  alternates: {
    canonical: "https://www.diamondpc.co.za",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${jost.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Diamond Products Group",
              alternateName: "Diamond Products",
              url: "https://www.diamondpc.co.za",
              logo: "https://www.diamondpc.co.za/images/logo.png",
              description:
                "South Africa's #1 diamond tool specialist. Manufacturer and supplier of diamond saw blades, core bits, floor grinders, and construction equipment.",
              foundingDate: "1998",
              telephone: "+27-11-552-8310",
              email: "sales@diamondpc.co.za",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Jet Park",
                addressLocality: "Ekurhuleni",
                addressRegion: "Gauteng",
                addressCountry: "ZA",
              },
              areaServed: {
                "@type": "Country",
                name: "South Africa",
              },
              sameAs: [
                "https://facebook.com/diamondproductsgroup",
                "https://instagram.com/diamondproductsgroup",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
