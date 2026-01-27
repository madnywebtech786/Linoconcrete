import MissionClient from "./MissionClient";

export const metadata = {
  title: "Our Mission | Calgary Concrete Contractor Values & Commitment",
  description:
    "Discover Lino Concrete's mission: delivering exceptional concrete services in Calgary with 26+ years of quality, integrity, and customer commitment. Learn our core values.",
  keywords: [
    "Lino Concrete mission",
    "Calgary concrete contractor values",
    "concrete company mission statement",
    "quality concrete Calgary",
    "trusted concrete contractor",
    "Calgary concrete commitment",
  ],
  openGraph: {
    title: "Our Mission | Lino Concrete Calgary",
    description:
      "Building foundations that last. 26+ years of quality concrete craftsmanship in Calgary.",
    url: "https://linoconcrete.ca/about/mission",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca/about/mission",
  },
};

// JSON-LD for About Page
const missionJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Our Mission - Lino Concrete",
  description:
    "Lino Concrete's mission is to deliver exceptional concrete services that transform spaces and exceed expectations in Calgary.",
  url: "https://linoconcrete.ca/about/mission",
  mainEntity: {
    "@type": "LocalBusiness",
    name: "Lino Concrete",
    foundingDate: "1998",
    slogan: "Building Foundations That Last",
    knowsAbout: [
      "Concrete placing and finishing",
      "Stamped concrete",
      "Exposed aggregate",
      "Epoxy flooring",
      "Decorative concrete",
    ],
  },
};

export default function MissionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(missionJsonLd) }}
      />
      <MissionClient />
    </>
  );
}
