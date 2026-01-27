import FAQsClient from "./FAQsClient";

export const metadata = {
  title: "Frequently Asked Questions | Calgary Concrete Contractor",
  description: "Get answers to common questions about concrete services in Calgary. Learn about our process, pricing, timelines, warranties & more. Lino Concrete - 26+ years experience.",
  keywords: [
    "concrete FAQ Calgary",
    "concrete questions answers",
    "concrete pricing Calgary",
    "how long does concrete take",
    "concrete warranty Calgary",
    "concrete contractor questions",
  ],
  openGraph: {
    title: "FAQs | Lino Concrete Calgary",
    description: "Answers to your concrete questions. Process, pricing, timelines & more from Calgary's trusted concrete contractor.",
    url: "https://linoconcrete.ca/faqs",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca/faqs",
  },
};

// JSON-LD for FAQ Page
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long has Lino Concrete been in business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Lino Concrete has been serving Calgary and surrounding areas for over 26 years. We've built our reputation on quality workmanship, reliability, and exceptional customer service.",
      },
    },
    {
      "@type": "Question",
      name: "What areas do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We serve all of Calgary and surrounding communities within a 50km radius, including Airdrie, Cochrane, Okotoks, Chestermere, and Strathmore.",
      },
    },
    {
      "@type": "Question",
      name: "Are you licensed and insured?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we are fully licensed and insured. We carry comprehensive liability insurance and workers' compensation coverage for all our projects.",
      },
    },
    {
      "@type": "Question",
      name: "What concrete services do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer a full range of concrete services including placing & finishing, acid-stained flooring, exposed aggregate, stamp concrete, broom finishing, and epoxy concrete coatings.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a typical project take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Project timelines vary based on scope. A standard driveway typically takes 2-3 days, while larger commercial projects may take several weeks.",
      },
    },
    {
      "@type": "Question",
      name: "How much does concrete work cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Costs vary based on project size, complexity, and finish type. Basic concrete starts around $8-12 per square foot, while decorative finishes range from $15-25+ per square foot.",
      },
    },
  ],
};

export default function FAQsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FAQsClient />
    </>
  );
}
