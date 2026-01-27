import ResidentialClient from "./ResidentialClient";

export const metadata = {
  title: "Residential Concrete Services Calgary | Driveways, Patios & More",
  description: "Calgary's trusted residential concrete contractor. Beautiful driveways, patios, garage floors & walkways. 26+ years experience. 5-year warranty. Free estimates!",
  keywords: [
    "residential concrete Calgary",
    "concrete driveway Calgary",
    "concrete patio Calgary",
    "garage floor Calgary",
    "stamped concrete driveway",
    "decorative concrete patio",
    "concrete walkway Calgary",
    "home concrete services",
  ],
  openGraph: {
    title: "Residential Concrete Services Calgary | Lino Concrete",
    description: "Transform your home with beautiful, durable concrete. Driveways, patios, garage floors & more. Free estimates!",
    url: "https://linoconcrete.ca/industries/residential",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca/industries/residential",
  },
};

// JSON-LD for Residential Services
const residentialJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Residential Concrete Services",
  description: "Beautiful, durable concrete solutions for homeowners including driveways, patios, garage floors, walkways, and basement floors.",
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
  serviceType: "Residential Concrete Installation",
};

export default function ResidentialPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(residentialJsonLd) }}
      />
      <ResidentialClient />
    </>
  );
}
