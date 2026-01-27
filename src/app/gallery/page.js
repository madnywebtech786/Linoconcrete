import GalleryClient from "./GalleryClient";

export const metadata = {
  title: "Project Gallery | Calgary Concrete Work Portfolio",
  description: "Browse our portfolio of completed concrete projects in Calgary. Stamped concrete, decorative patios, driveways, epoxy floors & more. See our 26+ years of quality craftsmanship.",
  keywords: [
    "concrete project gallery Calgary",
    "stamped concrete photos",
    "decorative concrete portfolio",
    "Calgary concrete work examples",
    "concrete driveway photos",
    "patio concrete gallery",
  ],
  openGraph: {
    title: "Project Gallery | Lino Concrete Calgary",
    description: "Browse our portfolio of stunning concrete projects. 26+ years of quality craftsmanship in Calgary.",
    url: "https://linoconcrete.ca/gallery",
    type: "website",
  },
  alternates: {
    canonical: "https://linoconcrete.ca/gallery",
  },
};

// JSON-LD for Image Gallery
const galleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Lino Concrete Project Gallery",
  description: "Portfolio of completed concrete projects by Lino Concrete in Calgary, Alberta.",
  url: "https://linoconcrete.ca/gallery",
  author: {
    "@type": "LocalBusiness",
    name: "Lino Concrete",
  },
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <GalleryClient />
    </>
  );
}
