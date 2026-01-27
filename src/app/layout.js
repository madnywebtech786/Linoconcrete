import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata = {
  metadataBase: new URL("https://linoconcrete.ca"),
  title: {
    default: "Lino Concrete | Calgary's #1 Concrete Contractor | 26+ Years Experience",
    template: "%s | Lino Concrete Calgary",
  },
  description: "Calgary's most trusted concrete contractor with 26+ years of excellence. Expert stamped concrete, decorative concrete, epoxy flooring, exposed aggregate & acid-stained floors. Licensed, insured & BBB accredited. Free quotes!",
  keywords: [
    "concrete contractor Calgary",
    "stamped concrete Calgary",
    "decorative concrete Calgary",
    "epoxy flooring Calgary",
    "exposed aggregate Calgary",
    "acid stained concrete Calgary",
    "concrete finishing Calgary",
    "concrete driveway Calgary",
    "concrete patio Calgary",
    "commercial concrete Calgary",
    "residential concrete Calgary",
    "concrete repair Calgary",
    "Calgary concrete company",
    "best concrete contractor Calgary",
    "affordable concrete Calgary",
  ],
  authors: [{ name: "Lino Concrete", url: "https://linoconcrete.ca" }],
  creator: "Lino Concrete",
  publisher: "Lino Concrete",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Lino Concrete | Calgary's #1 Concrete Contractor",
    description: "Calgary's most trusted concrete contractor with 26+ years of excellence. Stamped concrete, epoxy flooring, exposed aggregate & more. Free quotes!",
    url: "https://linoconcrete.ca",
    siteName: "Lino Concrete",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lino Concrete - Calgary's Premier Concrete Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lino Concrete | Calgary's #1 Concrete Contractor",
    description: "Calgary's most trusted concrete contractor with 26+ years of excellence. Free quotes available!",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://linoconcrete.ca",
  },
  category: "construction",
};

// JSON-LD Structured Data for Local Business
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://linoconcrete.ca",
  name: "Lino Concrete",
  image: "https://linoconcrete.ca/images/og-image.jpg",
  description: "Calgary's most trusted concrete contractor with 26+ years of excellence. Expert stamped concrete, decorative concrete, epoxy flooring, exposed aggregate & acid-stained floors.",
  url: "https://linoconcrete.ca",
  telephone: "+1-403-123-4567",
  email: "info@linoconcrete.ca",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Concrete Way",
    addressLocality: "Calgary",
    addressRegion: "AB",
    postalCode: "T2P 1A1",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 51.0447,
    longitude: -114.0719,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Calgary",
    },
    {
      "@type": "State",
      name: "Alberta",
    },
  ],
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "16:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/linoconcrete",
    "https://www.instagram.com/linoconcrete",
    "https://www.linkedin.com/company/linoconcrete",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "150",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Concrete Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Stamped Concrete",
          description: "Premium decorative stamped concrete for patios, driveways, and walkways",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Epoxy Flooring",
          description: "Industrial-strength epoxy coatings for garages and commercial spaces",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Exposed Aggregate",
          description: "Natural stone beauty with exposed aggregate concrete finishes",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Acid-Stained Flooring",
          description: "Unique artistic concrete finishes with acid staining",
        },
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://linoconcrete.ca" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#036bc2" />
        <meta name="geo.region" content="CA-AB" />
        <meta name="geo.placename" content="Calgary" />
        <meta name="geo.position" content="51.0447;-114.0719" />
        <meta name="ICBM" content="51.0447, -114.0719" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${poppins.variable} ${montserrat.variable} font-sans antialiased`}
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
