import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import MobileBar from "@/components/MobileBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://sineklikfransa.com"),
  title: {
    default: "Fransa Plise Sineklik: Hemen Sipariş Veriniz Şimdi",
    template: "%s | Sineklik Fransa",
  },
  description:
    "Keşfedin Fransa'da evlerinize özel plise sineklik ve perde çözümleri. 4-10 günde hızlı teslimat, Avrupa kalitesi ve uygun fiyatlarla sipariş verin.",
  keywords: [
    "sineklik fransa",
    "fransa sineklik",
    "plise sineklik",
    "moustiquaire france",
    "moustiquaire plissée",
    "plise perde",
    "jaluzi perde",
    "honeycomb perde",
    "zip perde",
    "store plissé",
    "store vénitien france",
  ],
  alternates: {
    canonical: "https://sineklikfransa.com",
    languages: {
      "tr": "https://sineklikfransa.com",
      "fr": "https://sineklikfransa.com",
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: "fr_FR",
    url: "https://sineklikfransa.com",
    siteName: "Sineklik Fransa",
    title: "Sineklik Fransa | Plise Sineklik ve Perde Sistemleri",
    description:
      "Fransa'nın tüm bölgelerine 4–10 günde teslim. Avrupa standartlarında plise sineklik, jaluzi, honeycomb ve zip perde.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sineklik Fransa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sineklikfransa",
    title: "Sineklik Fransa | Plise Sineklik",
    description: "Fransa'ya 4–10 günde plise sineklik ve perde teslimatı.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  authors: [{ name: "Sineklik Fransa", url: "https://sineklikfransa.com" }],
  creator: "Sineklik Fransa",
  publisher: "Sineklik Fransa",
  category: "Home Improvement",
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sineklikfransa.com/#organization",
      name: "Sineklik Fransa",
      url: "https://sineklikfransa.com",
      logo: "https://sineklikfransa.com/logo.png",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+90-540-336-3873",
        contactType: "customer service",
        availableLanguage: ["Turkish", "French"],
      },
      sameAs: [
        "https://www.facebook.com/sineklikfransa",
        "https://www.instagram.com/sineklikfransa",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://sineklikfransa.com/#website",
      url: "https://sineklikfransa.com",
      name: "Sineklik Fransa",
      publisher: { "@id": "https://sineklikfransa.com/#organization" },
      inLanguage: ["tr", "fr"],
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://sineklikfransa.com/#business",
      name: "Sineklik Fransa",
      url: "https://sineklikfransa.com",
      telephone: "+90-540-336-3873",
      email: "info@fenetresystems.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Cumhuriyet Mah. 2233 Sok. No:4/A",
        addressLocality: "Gebze",
        addressRegion: "Kocaeli",
        postalCode: "41400",
        addressCountry: "TR",
      },
      areaServed: { "@type": "Country", name: "France" },
      priceRange: "€€",
      openingHours: "Mo-Fr 09:00-18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#83bd81" />
        <meta name="geo.region" content="FR" />
        <meta name="geo.placename" content="France" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        <LanguageProvider>
          {children}
          <MobileBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
