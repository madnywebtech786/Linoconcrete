"use client";

import { motion } from "framer-motion";
import { FiHome, FiCheck, FiArrowRight, FiStar, FiHeart, FiShield } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const residentialServices = [
  {
    title: "Driveways & Walkways",
    description: "Beautiful, durable driveways that enhance your home's curb appeal and last for generations.",
    features: ["Stamped patterns", "Colored concrete", "Exposed aggregate options"],
  },
  {
    title: "Patios & Pool Decks",
    description: "Transform your outdoor living space with stylish, slip-resistant concrete surfaces.",
    features: ["Custom designs", "Non-slip textures", "Heat-resistant finishes"],
  },
  {
    title: "Garage Floors",
    description: "Durable, easy-to-clean garage floor coatings that protect and beautify.",
    features: ["Epoxy coatings", "Stain resistance", "Chemical proof"],
  },
  {
    title: "Basement Floors",
    description: "Moisture-resistant basement flooring solutions for comfortable living spaces.",
    features: ["Vapor barriers", "Insulation options", "Decorative finishes"],
  },
];

const benefits = [
  { icon: FiStar, title: "Premium Quality", description: "Only the finest materials for lasting beauty" },
  { icon: FiHeart, title: "Personal Service", description: "Dedicated attention to every homeowner" },
  { icon: FiShield, title: "Warranty Protection", description: "Comprehensive coverage for peace of mind" },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "NW Calgary",
    text: "Our new stamped concrete patio is absolutely stunning. The team was professional and finished on time.",
  },
  {
    name: "Mike & Jennifer K.",
    location: "SE Calgary",
    text: "Best driveway on the block! We've received so many compliments from our neighbors.",
  },
  {
    name: "David R.",
    location: "SW Calgary",
    text: "The garage floor transformation was incredible. Clean, professional, and beautiful results.",
  },
];

export default function ResidentialClient() {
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
                <FiHome className="w-4 h-4" />
                Industries
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                <span className="text-[#3fc5ff]">Residential</span> Concrete
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                Transform your home with beautiful, durable concrete solutions crafted with care.
              </p>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#036bc2] font-bold rounded-full hover:shadow-xl hover:shadow-white/20 transition-all"
              >
                Get Free Home Estimate
                <FiArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-[#036bc2]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Residential <span className="gradient-text">Services</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From driveways to patios, we bring your outdoor vision to life.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {residentialServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-[#036bc2]/10 transition-all duration-300 group"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#036bc2] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#036bc2]/10 flex items-center justify-center flex-shrink-0">
                          <FiCheck className="w-4 h-4 text-[#036bc2]" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Happy <span className="gradient-text">Homeowners</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See what Calgary homeowners say about our work.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 p-8 rounded-3xl relative"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our <span className="gradient-text">Process</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Simple, transparent, and focused on your satisfaction.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Free Consultation", desc: "We visit your home and discuss your vision" },
                { step: "02", title: "Detailed Quote", desc: "Transparent pricing with no hidden fees" },
                { step: "03", title: "Expert Installation", desc: "Our skilled team brings your project to life" },
                { step: "04", title: "Final Walkthrough", desc: "We ensure your complete satisfaction" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center mx-auto mb-4 text-white font-black text-xl shadow-lg shadow-[#036bc2]/30">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-linear-to-br from-gray-50 to-gray-100">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#036bc2]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3fc5ff]/5 rounded-full blur-3xl" />
          </div>

          <div className="max-w-6xl mx-auto px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6">
                  <FiHome className="w-4 h-4" />
                  Residential Projects
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                  Transform{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
                    Your Home
                  </span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Let's create a beautiful and functional concrete solution that enhances your property's value and appeal.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">1000+</div>
                    <div className="text-xs text-gray-500 mt-1">Happy Homeowners</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">5 Year</div>
                    <div className="text-xs text-gray-500 mt-1">Warranty</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative p-8 rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#3fc5ff]/20 rounded-full blur-2xl" />

                  <div className="relative">
                    <h3 className="text-2xl font-bold text-white mb-4">Request Your Free Estimate</h3>
                    <p className="text-white/80 mb-6">
                      Get a personalized quote for your residential concrete project. We'll respond within 24 hours.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="/#contact"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#036bc2] font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all"
                      >
                        Get Free Estimate
                        <FiArrowRight className="w-5 h-5" />
                      </a>
                      <a
                        href="tel:+14031234567"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Call Now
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
