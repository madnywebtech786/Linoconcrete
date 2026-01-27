"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiImage, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

const galleryItems = [
  { id: 1, image: "/images/gallery/gallery1.webp" },
  { id: 2, image: "/images/gallery/gallery2.webp" },
  { id: 3, image: "/images/gallery/gallery3.webp" },
  { id: 4, image: "/images/gallery/gallery4.webp" },
  { id: 5, image: "/images/gallery/gallery5.webp" },
  { id: 6, image: "/images/gallery/gallery6.webp" },
  { id: 7, image: "/images/gallery/gallery7.webp" },
  { id: 8, image: "/images/gallery/gallery8.webp" },
  { id: 9, image: "/images/gallery/gallery9.webp" },
  { id: 10, image: "/images/gallery/gallery10.webp" },
  { id: 11, image: "/images/gallery/gallery11.webp" },
  { id: 12, image: "/images/gallery/gallery12.webp" },
  { id: 13, image: "/images/gallery/gallery13.webp" },
  { id: 14, image: "/images/gallery/gallery14.webp" },
  { id: 15, image: "/images/gallery/gallery15.webp" },
  { id: 16, image: "/images/gallery/gallery16.webp" },
  { id: 17, image: "/images/gallery/gallery17.webp" },
  { id: 18, image: "/images/gallery/gallery18.webp" },
  { id: 19, image: "/images/gallery/gallery19.webp" },
  { id: 20, image: "/images/gallery/gallery20.webp" },
  { id: 21, image: "/images/gallery/gallery21.webp" },
  { id: 22, image: "/images/gallery/gallery22.webp" },
  { id: 23, image: "/images/gallery/gallery23.webp" },
  { id: 24, image: "/images/gallery/gallery24.webp" },
  { id: 25, image: "/images/gallery/gallery25.webp" },
];

export default function GalleryClient() {
  const [selectedImage, setSelectedImage] = useState(null);

  const currentIndex = selectedImage
    ? galleryItems.findIndex((item) => item.id === selectedImage.id)
    : -1;

  const navigateImage = (direction) => {
    if (currentIndex === -1) return;
    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % galleryItems.length
        : (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    setSelectedImage(galleryItems[newIndex]);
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

        {/* Gallery Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            {/* Masonry Grid using CSS columns */}
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
              {galleryItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                  onClick={() => setSelectedImage(item)}
                  className="group cursor-pointer mb-4 break-inside-avoid"
                >
                  <div className="relative overflow-hidden rounded-xl shadow-md hover:shadow-2xl hover:shadow-[#036bc2]/20 transition-all duration-500">
                    <Image
                      src={item.image}
                       width={400}
                    height={400}
                      alt={`Gallery image ${item.id}`}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <FiImage className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white text-sm font-medium">View Project</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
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
                className="max-w-5xl w-full"
              >
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src={selectedImage.image}
                     width={500}
                    height={500}
                    alt={`Gallery image ${selectedImage.id}`}
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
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
