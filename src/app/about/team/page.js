import TeamClient from "./TeamClient";

export const metadata = {
  title: "Our Team | Meet Calgary's Expert Concrete Professionals",
  description:
    "Meet the Lino Concrete team: 50+ experienced professionals with 26+ years in Calgary concrete. Expert leadership, skilled craftsmen & dedicated project managers.",
  keywords: [
    "Lino Concrete team",
    "Calgary concrete experts",
    "concrete professionals Calgary",
    "experienced concrete contractors",
    "concrete craftsmen Calgary",
    "concrete company team",
  ],
  openGraph: {
    title: "Our Team | Lino Concrete Calgary",
    description:
      "Meet the dedicated professionals who make excellence happen every day. 50+ team members, 26+ years experience.",
    url: "https://linoconcrete.ca/about/team",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca/about/team",
  },
};

// JSON-LD for Team Page
const teamJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Our Team - Lino Concrete",
  description:
    "Meet the experienced professionals at Lino Concrete who deliver exceptional concrete services in Calgary.",
  url: "https://linoconcrete.ca/about/team",
  mainEntity: {
    "@type": "LocalBusiness",
    name: "Lino Concrete",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: 50,
    },
    employee: [
      {
        "@type": "Person",
        name: "Lino Martinez",
        jobTitle: "Founder & CEO",
      },
      {
        "@type": "Person",
        name: "Carlos Rodriguez",
        jobTitle: "Operations Manager",
      },
      {
        "@type": "Person",
        name: "Maria Santos",
        jobTitle: "Lead Estimator",
      },
      {
        "@type": "Person",
        name: "David Chen",
        jobTitle: "Senior Foreman",
      },
    ],
  },
};

export default function TeamPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }}
      />
      <TeamClient />
    </>
  );
}
