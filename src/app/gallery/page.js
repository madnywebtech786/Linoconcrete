"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiImage, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const galleryItems = [
  { id: 1, title: "Modern Stamped Patio", category: "Residential", image: "/images/gallery/project-1.jpg" },
  { id: 2, title: "Commercial Warehouse Floor", category: "Commercial", image: "/images/gallery/project-2.jpg" },
  { id: 3, title: "Exposed Aggregate Driveway", category: "Residential", image: "/images/gallery/project-3.jpg" },
  { id: 4, title: "Acid-Stained Showroom", category: "Commercial", image: "/images/gallery/project-4.jpg" },
  { id: 5, title: "Decorative Pool Deck", category: "Residential", image: "/images/gallery/project-5.jpg" },
  { id: 6, title: "Industrial Epoxy Floor", category: "Commercial", image: "/images/gallery/project-6.jpg" },
  { id: 7, title: "Custom Colored Sidewalk", category: "Residential", image: "/images/gallery/project-7.jpg" },
  { id: 8, title: "Retail Store Foundation", category: "Commercial", image: "/images/gallery/project-8.jpg" },
  { id: 9, title: "Backyard Entertainment Area", category: "Residential", image: "/images/gallery/project-9.jpg" },
  { id: 10, title: "Office Building Entrance", category: "Commercial", image: "/images/gallery/project-10.jpg" },
  { id: 11, title: "Garage Floor Coating", category: "Residential", image: "/images/gallery/project-11.jpg" },
  { id: 12, title: "Restaurant Patio", category: "Commercial", image: "/images/gallery/project-12.jpg" },
];

const categories = ["All", "Residential", "Commercial"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const currentIndex = selectedImage
    ? filteredItems.findIndex((item) => item.id === selectedImage.id)
    : -1;

  const navigateImage = (direction) => {
    if (currentIndex === -1) return;
    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % filteredItems.length
        : (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedImage(filteredItems[newIndex]);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden bg-gradient-to-br from-[#043488] via-[#036bc2] to-[#3fc5ff]">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[url('/images/concrete-texture.png')] opacity-10" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3fc5ff]/20 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center text-white"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm font-medium mb-6">
                <FiImage className="w-4 h-4" />
                About Us
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                Our <span className="text-[#3fc5ff]">Gallery</span>
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Explore our portfolio of completed projects showcasing our craftsmanship.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all ${
                    activeCategory === category
                      ? "bg-gradient-to-r from-[#036bc2] to-[#043488] text-white shadow-lg shadow-[#036bc2]/30"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              layout
              className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-0 auto-rows-[150px]"
              style={{ gridAutoFlow: 'dense' }}
            >
              <AnimatePresence>
                {filteredItems.map((item, index) => {
                  // Create varied span patterns that work with dense packing
                  const spanPatterns = [
                    { col: 'col-span-2', row: 'row-span-2' }, // Square medium
                    { col: 'col-span-2', row: 'row-span-1' }, // Wide short
                    { col: 'col-span-2', row: 'row-span-3' }, // Tall
                    { col: 'col-span-4', row: 'row-span-2' }, // Large wide
                    { col: 'col-span-2', row: 'row-span-2' }, // Square medium
                    { col: 'col-span-2', row: 'row-span-1' }, // Wide short
                    { col: 'col-span-2', row: 'row-span-2' }, // Square medium
                    { col: 'col-span-4', row: 'row-span-3' }, // Extra large
                    { col: 'col-span-2', row: 'row-span-1' }, // Wide short
                    { col: 'col-span-2', row: 'row-span-3' }, // Tall
                    { col: 'col-span-2', row: 'row-span-2' }, // Square medium
                    { col: 'col-span-2', row: 'row-span-1' }, // Wide short
                  ];
                  const pattern = spanPatterns[index % spanPatterns.length];

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      onClick={() => setSelectedImage(item)}
                      className={`group cursor-pointer ${pattern.col} ${pattern.row}`}
                    >
                      <div className="w-full h-full overflow-hidden bg-linear-to-br from-[#036bc2] to-[#3fc5ff] relative hover:shadow-2xl hover:shadow-[#036bc2]/20 transition-all duration-300">
                        {/* Placeholder - replace with actual images */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <FiImage className="w-16 h-16 text-white/50" />
                        </div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <span className="text-xs font-medium text-[#3fc5ff] uppercase tracking-wider">
                            {item.category}
                          </span>
                          <h3 className="text-white font-bold mt-1">{item.title}</h3>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>

              {/* Navigation */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage("prev");
                }}
                className="absolute left-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <FiChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage("next");
                }}
                className="absolute right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <FiChevronRight className="w-6 h-6" />
              </button>

              {/* Image Container */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full"
              >
                <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FiImage className="w-24 h-24 text-white/50" />
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-[#3fc5ff] text-sm font-medium uppercase tracking-wider">
                    {selectedImage.category}
                  </span>
                  <h3 className="text-white text-2xl font-bold mt-1">{selectedImage.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-white">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, #036bc2 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute top-0 left-0 w-96 h-96 bg-[#036bc2]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#3fc5ff]/10 rounded-full blur-3xl" />
          </div>

          <div className="max-w-6xl mx-auto px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Left Side - Text */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Start Your Project
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                  Ready to Create{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
                    Your Vision?
                  </span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Let's bring your concrete project to life with our expert craftsmanship and 26 years of experience.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-black text-[#036bc2]">26+</div>
                    <div className="text-xs text-gray-500 mt-1">Years</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-black text-[#036bc2]">500+</div>
                    <div className="text-xs text-gray-500 mt-1">Projects</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-black text-[#036bc2]">98%</div>
                    <div className="text-xs text-gray-500 mt-1">Satisfied</div>
                  </div>
                </div>
              </div>

              {/* Right Side - CTA Card */}
              <div className="relative">
                <div className="relative p-8 rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] shadow-2xl">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#3fc5ff]/20 rounded-full blur-2xl" />

                  <div className="relative">
                    <h3 className="text-2xl font-bold text-white mb-4">Get Your Free Quote Today</h3>
                    <p className="text-white/80 mb-6">
                      Fill out a quick form or give us a call. We'll respond within 24 hours with a detailed quote.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="/#contact"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#036bc2] font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                        Request Quote
                      </a>
                      <a
                        href="tel:+14031234567"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Call (403) 123-4567
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
