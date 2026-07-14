import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["600", "700", "800"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Al Umar Trading | International Scrap Trading & Recycling",
    template: "%s | Al Umar Trading"
  },
  description: siteConfig.description,
  keywords: [
    "scrap trading",
    "metal recycling",
    "international scrap export",
    "ferrous scrap",
    "non-ferrous scrap",
    "Dubai scrap trading",
    "Mumbai scrap trading",
    "USA scrap trading"
  ],
  openGraph: {
    title: "Al Umar Trading",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "Al Umar Trading",
    images: [
      {
        url: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "International cargo port and industrial shipping"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Umar Trading",
    description: siteConfig.description
  },
  alternates: {
    canonical: siteConfig.url
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: [
      {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE"
      },
      {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressCountry: "IN"
      },
      {
        "@type": "PostalAddress",
        addressLocality: "United States",
        addressCountry: "US"
      }
    ],
    sameAs: []
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-body antialiased`}>
        <ThemeProvider>
          {children}
          <Analytics />
        </ThemeProvider>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
