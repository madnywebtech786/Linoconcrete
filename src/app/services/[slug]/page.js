import { notFound } from "next/navigation";
import { getServiceBySlug, getAllServices } from "@/data/servicesData";
import ServiceDetailClient from "./ServiceDetailClient";

// Generate static params for all services
export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Generate dynamic metadata for each service
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const serviceMetadata = {
    "placing-finishing": {
      title: "Concrete Placing & Finishing Services Calgary | Expert Installation",
      description: "Professional concrete placing & finishing in Calgary. 26+ years experience in driveways, patios, foundations & commercial floors. Licensed & insured. Free quotes!",
      keywords: ["concrete placing Calgary", "concrete finishing Calgary", "concrete driveway installation", "concrete patio Calgary", "foundation concrete Calgary"],
    },
    "acid-stained-flooring": {
      title: "Acid-Stained Concrete Floors Calgary | Decorative Concrete Finishes",
      description: "Beautiful acid-stained concrete flooring in Calgary. Unique, artistic finishes for homes & businesses. Custom colors, permanent results. Free estimates!",
      keywords: ["acid stained concrete Calgary", "decorative concrete floors", "stained concrete floors Calgary", "concrete floor staining", "artistic concrete finishes"],
    },
    "exposed-aggregate": {
      title: "Exposed Aggregate Concrete Calgary | Pool Decks & Driveways",
      description: "Premium exposed aggregate concrete in Calgary. Slip-resistant, beautiful natural stone finishes for pool decks, driveways & patios. Get a free quote today!",
      keywords: ["exposed aggregate Calgary", "exposed aggregate driveway", "exposed aggregate pool deck", "decorative concrete Calgary", "aggregate concrete finishes"],
    },
    "stamp-concrete": {
      title: "Stamped Concrete Calgary | Decorative Patios, Driveways & Walkways",
      description: "Calgary's best stamped concrete contractor. Stone, brick & slate patterns for patios, driveways & walkways. 26+ years experience. Free estimates!",
      keywords: ["stamped concrete Calgary", "decorative stamped concrete", "stamped concrete patio", "stamped concrete driveway", "concrete stamping Calgary"],
    },
    "broom-finishing": {
      title: "Broom Finish Concrete Calgary | Slip-Resistant Surfaces",
      description: "Expert broom finish concrete in Calgary. Durable, slip-resistant surfaces for driveways, sidewalks & commercial areas. Affordable & long-lasting. Free quotes!",
      keywords: ["broom finish concrete Calgary", "textured concrete finish", "slip resistant concrete", "concrete sidewalk Calgary", "commercial concrete finishing"],
    },
    "epoxy-concrete": {
      title: "Epoxy Flooring Calgary | Garage Floors & Commercial Coatings",
      description: "Professional epoxy flooring in Calgary for garages, warehouses & commercial spaces. Durable, chemical-resistant, stunning metallic finishes. Free estimates!",
      keywords: ["epoxy flooring Calgary", "garage floor epoxy Calgary", "commercial epoxy flooring", "epoxy concrete coating", "metallic epoxy floors Calgary"],
    },
  };

  const meta = serviceMetadata[slug] || {
    title: `${service.title} Calgary | Lino Concrete`,
    description: service.description,
    keywords: [service.title.toLowerCase(), "concrete Calgary", "concrete services"],
  };

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://linoconcrete.ca/services/${slug}`,
      type: "website",
      images: [
        {
          url: service.heroImage,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [service.heroImage],
    },
    alternates: {
      canonical: `https://linoconcrete.ca/services/${params.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const allServices = getAllServices();
  const relatedServices = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  // JSON-LD structured data for service
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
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
    url: `https://linoconcrete.ca/services/${slug}`,
    image: `https://linoconcrete.ca${service.heroImage}`,
  };

  // FAQ structured data
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServiceDetailClient service={service} relatedServices={relatedServices} />
    </>
  );
}
