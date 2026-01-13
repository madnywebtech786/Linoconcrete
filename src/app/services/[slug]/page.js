"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowLeft,
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiPhone,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";
import { getServiceBySlug, getAllServices } from "@/data/servicesData";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function ServiceDetailPage() {
  const params = useParams();
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const allServices = getAllServices();
  const relatedServices = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  const heroRef = useRef(null);
  const benefitsRef = useRef(null);
  const processRef = useRef(null);
  const galleryRef = useRef(null);
  const faqRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isBenefitsInView = useInView(benefitsRef, { once: true, margin: "-100px" });
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" });
  const isGalleryInView = useInView(galleryRef, { once: true, margin: "-100px" });
  const isFaqInView = useInView(faqRef, { once: true, margin: "-100px" });

  const [openFaq, setOpenFaq] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section
          ref={heroRef}
          className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#043488] via-[#036bc2] to-[#3fc5ff]"
        >
          {/* Background Decorations */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 concrete-texture opacity-10" />
            <div className="absolute top-20 right-20 w-64 h-64 border border-white/10 rounded-full hidden lg:block animate-spin" style={{ animationDuration: '30s' }} />
            <div className="absolute bottom-20 left-20 w-40 h-40 bg-white/5 rounded-2xl hidden lg:block animate-pulse" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-white/80 mb-8"
            >
              <Link
                href="/"
                className="hover:text-white transition-colors flex items-center gap-2"
              >
                <FiArrowLeft className="w-4 h-4" />
                <span>Home</span>
              </Link>
              <span>/</span>
              <Link href="/#services" className="hover:text-white transition-colors">
                Services
              </Link>
              <span>/</span>
              <span className="text-white">{service.title}</span>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6"
                >
                  Professional Service
                </motion.div>

                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                  {service.title}
                </h1>

                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  {service.description}
                </p>

                {/* Features Pills */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {service.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium"
                    >
                      <FiCheck className="w-4 h-4" />
                      {feature}
                    </motion.div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link
                    href="/#contact"
                    className="px-8 py-4 rounded-full bg-white text-[#036bc2] font-bold flex items-center justify-center gap-2 hover:bg-[#3fc5ff] hover:text-white transition-all shadow-lg"
                  >
                    <span>Get Free Quote</span>
                    <FiArrowRight />
                  </Link>
                  <a
                    href="tel:+14031234567"
                    className="px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
                  >
                    <FiPhone />
                    <span>(403) 123-4567</span>
                  </a>
                </motion.div>
              </motion.div>

              {/* Right Image */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/20">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent z-10" />
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#3fc5ff]/30 rounded-3xl -z-10 animate-pulse" />
                <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-white/30 rounded-2xl -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Full Description Section */}
        <section className="py-20 bg-gradient-to-b from-white to-[#f0f9ff]">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                {service.fullDescription}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section
          ref={benefitsRef}
          className="py-24 relative overflow-hidden bg-white"
        >
          {/* Background Decorations */}
          <div className="absolute inset-0">
            <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-[#036bc2]/5 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tl from-[#3fc5ff]/10 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isBenefitsInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              >
                Key <span className="gradient-text">Benefits</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                Discover the advantages of choosing {service.title} for your project
              </motion.p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isBenefitsInView ? "visible" : "hidden"}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {service.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group p-8 rounded-3xl bg-white shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-xl hover:shadow-[#036bc2]/10 hover:border-[#036bc2]/30 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <FiCheck className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Process Section */}
        <section
          ref={processRef}
          className="py-24 relative overflow-hidden bg-gradient-to-b from-[#f0f9ff] to-white"
        >
          <div className="max-w-7xl mx-auto px-6 relative">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isProcessInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              >
                Our <span className="gradient-text">Process</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                We follow a systematic approach to ensure perfect results every time
              </motion.p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isProcessInView ? "visible" : "hidden"}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {service.process.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  <div className="relative p-8 rounded-3xl bg-white shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-xl hover:border-[#036bc2]/30 transition-all duration-300 h-full">
                    {/* Step Number */}
                    <div className="absolute -top-6 left-8 w-12 h-12 rounded-xl bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center shadow-lg shadow-[#036bc2]/30">
                      <span className="text-white font-bold text-lg">
                        {step.step}
                      </span>
                    </div>

                    <div className="pt-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Connector Line */}
                    {index < service.process.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-7 w-6 h-0.5 bg-gradient-to-r from-[#036bc2] to-transparent" />
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Gallery Section */}
        <section
          ref={galleryRef}
          className="py-24 relative overflow-hidden bg-white"
        >
          <div className="max-w-7xl mx-auto px-6 relative">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isGalleryInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              >
                Project <span className="gradient-text">Gallery</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                See our {service.title.toLowerCase()} work in action
              </motion.p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isGalleryInView ? "visible" : "hidden"}
              className="grid md:grid-cols-3 gap-6"
            >
              {service.gallery.map((image, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  className="group relative rounded-3xl overflow-hidden shadow-lg shadow-gray-200 aspect-[4/3]"
                >
                  <img
                    src={image}
                    alt={`${service.title} Gallery ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#036bc2]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-semibold">
                      {service.title} Project
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          ref={faqRef}
          className="py-24 relative overflow-hidden bg-gradient-to-b from-[#f0f9ff] to-white"
        >
          <div className="max-w-4xl mx-auto px-6 relative">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isFaqInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              >
                Frequently Asked <span className="gradient-text">Questions</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                Common questions about {service.title.toLowerCase()}
              </motion.p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isFaqInView ? "visible" : "hidden"}
              className="space-y-4"
            >
              {service.faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="rounded-2xl bg-white shadow-lg shadow-gray-100 border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#036bc2]/10 flex items-center justify-center">
                      {openFaq === index ? (
                        <FiChevronUp className="w-5 h-5 text-[#036bc2]" />
                      ) : (
                        <FiChevronDown className="w-5 h-5 text-[#036bc2]" />
                      )}
                    </div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === index ? "auto" : 0,
                      opacity: openFaq === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden bg-gradient-to-r from-[#043488] via-[#036bc2] to-[#043488]">
          <div className="absolute inset-0 concrete-texture opacity-10" />

          <div className="max-w-4xl mx-auto px-6 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Contact us today for a free consultation and quote for your {service.title.toLowerCase()} project
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/#contact"
                  className="px-8 py-4 rounded-full bg-white text-[#036bc2] font-bold flex items-center justify-center gap-2 hover:bg-[#3fc5ff] hover:text-white transition-all shadow-lg"
                >
                  <span>Get Free Quote</span>
                  <FiArrowRight />
                </Link>
                <a
                  href="tel:+14031234567"
                  className="px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
                >
                  <FiPhone />
                  <span>Call Now</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Related Services */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Other <span className="gradient-text">Services</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our other professional concrete services
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {relatedServices.map((relatedService, index) => (
                <motion.div
                  key={relatedService.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <Link href={`/services/${relatedService.slug}`}>
                    <div className="relative rounded-3xl overflow-hidden shadow-lg shadow-gray-200 border border-gray-100 hover:shadow-xl hover:border-[#036bc2]/30 transition-all duration-300">
                      <div className="relative h-64">
                        <img
                          src={relatedService.heroImage}
                          alt={relatedService.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="text-xl font-bold text-white mb-2">
                            {relatedService.title}
                          </h3>
                          <p className="text-white/90 text-sm">
                            {relatedService.shortDesc}
                          </p>
                        </div>
                      </div>
                      <div className="p-6 bg-white">
                        <div className="flex items-center gap-2 text-[#036bc2] font-semibold group-hover:gap-3 transition-all">
                          <span>Learn More</span>
                          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
