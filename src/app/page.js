import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import CTABanner from "@/components/CTABanner";
import WorkingAreas from "@/components/WorkingAreas";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Calgary's #1 Concrete Contractor | Stamped, Decorative & Epoxy Flooring",
  description: "Lino Concrete is Calgary's most trusted concrete contractor with 26+ years of excellence. We specialize in stamped concrete, decorative concrete, epoxy flooring, exposed aggregate, acid-stained floors & more. Licensed, insured & BBB accredited. Get your FREE quote today!",
  keywords: [
    "concrete contractor Calgary",
    "stamped concrete Calgary",
    "decorative concrete Calgary",
    "epoxy flooring Calgary",
    "concrete driveway Calgary",
    "concrete patio Calgary",
    "exposed aggregate Calgary",
    "concrete finishing Calgary",
  ],
  openGraph: {
    title: "Lino Concrete | Calgary's #1 Concrete Contractor",
    description: "26+ years of excellence in stamped concrete, decorative concrete, epoxy flooring & more. Free quotes available!",
    url: "https://linoconcrete.ca",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca",
  },
};

// JSON-LD for Homepage
const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Lino Concrete - Calgary's Premier Concrete Contractor",
  description: "Calgary's most trusted concrete contractor with 26+ years of excellence.",
  url: "https://linoconcrete.ca",
  mainEntity: {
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
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Header />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Process />
      <CTABanner />
      <WorkingAreas />
      <Testimonials />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
