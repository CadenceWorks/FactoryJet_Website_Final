import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title:
    "Professional Website Design & Development Services in India - FactoryJet",
  description:
    "FactoryJet creates stunning, high-performance websites that convert visitors into customers. WordPress, Webflow, Framer, and custom platforms. Annual maintenance starting at ₹2,999/month.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Website Design",
    provider: {
      "@type": "Organization",
      name: "FactoryJet",
    },
    areaServed: "India",
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "40000",
      highPrice: "5000000",
      priceCurrency: "INR",
    },
  };

  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
