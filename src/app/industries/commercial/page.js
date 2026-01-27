import CommercialClient from "./CommercialClient";

export const metadata = {
  title: "Commercial Concrete Services Calgary | Industrial & Business Flooring",
  description: "Calgary's trusted commercial concrete contractor. Warehouse floors, retail spaces, parking structures & industrial flooring. 26+ years experience. Licensed, insured. Free quotes!",
  keywords: [
    "commercial concrete Calgary",
    "industrial concrete flooring",
    "warehouse floor Calgary",
    "commercial concrete contractor",
    "parking lot concrete Calgary",
    "retail concrete flooring",
    "office concrete floors",
    "industrial epoxy flooring Calgary",
  ],
  openGraph: {
    title: "Commercial Concrete Services Calgary | Lino Concrete",
    description: "Industrial-strength concrete solutions for Calgary businesses. Warehouses, retail, parking structures & more.",
    url: "https://linoconcrete.ca/industries/commercial",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca/industries/commercial",
  },
};

// JSON-LD for Commercial Services
const commercialJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Commercial Concrete Services",
  description: "Industrial-strength concrete solutions for businesses including warehouses, retail spaces, parking structures, and office buildings.",
  provider: {
    "@type": "LocalBusiness",
    name: "Lino Concrete",
    telephone: "+1-403-123-4567",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Calgary",
      addressRegion: "AB",
      addressCountry: "CA",
    },
  },
  areaServed: {
    "@type": "City",
    name: "Calgary",
  },
  serviceType: "Commercial Concrete Installation",
};

export default function CommercialPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(commercialJsonLd) }}
      />
      <CommercialClient />
    </>
  );
}
