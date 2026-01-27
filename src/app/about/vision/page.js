import VisionClient from "./VisionClient";

export const metadata = {
  title: "Our Vision | Future of Concrete Construction Calgary",
  description:
    "Lino Concrete's vision for the future: leading Western Canada in innovative, sustainable concrete solutions. Industry leadership, eco-friendly practices & cutting-edge technology.",
  keywords: [
    "Lino Concrete vision",
    "Calgary concrete future",
    "sustainable concrete Calgary",
    "innovative concrete solutions",
    "eco-friendly concrete",
    "concrete industry leadership",
  ],
  openGraph: {
    title: "Our Vision | Lino Concrete Calgary",
    description:
      "Shaping the future of concrete construction through innovation, sustainability, and excellence.",
    url: "https://linoconcrete.ca/about/vision",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca/about/vision",
  },
};

// JSON-LD for About Page
const visionJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Our Vision - Lino Concrete",
  description:
    "Lino Concrete's vision to be the most trusted and innovative concrete contractor in Western Canada.",
  url: "https://linoconcrete.ca/about/vision",
  mainEntity: {
    "@type": "LocalBusiness",
    name: "Lino Concrete",
    slogan: "Shaping the Future of Concrete Construction",
    areaServed: {
      "@type": "Place",
      name: "Western Canada",
    },
  },
};

export default function VisionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(visionJsonLd) }}
      />
      <VisionClient />
    </>
  );
}
