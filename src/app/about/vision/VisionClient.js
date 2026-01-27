"use client";

import { motion } from "framer-motion";
import { FiEye, FiTrendingUp, FiGlobe, FiZap } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const visionPillars = [
  {
    icon: FiTrendingUp,
    title: "Industry Leadership",
    description: "Setting the standard for excellence in concrete services across Western Canada.",
  },
  {
    icon: FiGlobe,
    title: "Sustainable Practices",
    description: "Pioneering eco-friendly concrete solutions for a greener future.",
  },
  {
    icon: FiZap,
    title: "Innovation First",
    description: "Continuously adopting cutting-edge techniques and technologies.",
  },
];

export default function VisionClient() {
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
                <FiEye className="w-4 h-4" />
                About Us
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                Our <span className="text-[#3fc5ff]">Vision</span>
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Shaping the future of concrete construction through innovation, sustainability, and excellence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Vision Statement */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative order-2 lg:order-1"
              >
                <div className="aspect-square rounded-3xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#036bc2]/20 to-[#3fc5ff]/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="w-80 h-80 rounded-full border-4 border-dashed border-[#036bc2]/30 animate-spin" style={{ animationDuration: '20s' }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center shadow-2xl">
                          <FiEye className="w-24 h-24 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                  Looking <span className="gradient-text">Forward</span>
                </h2>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Our vision is to be the most trusted and innovative concrete contractor in Western Canada, recognized for our unwavering commitment to quality, sustainability, and customer satisfaction.
                  </p>
                  <p>
                    We envision a future where Lino Concrete leads the industry in adopting sustainable practices, utilizing eco-friendly materials, and implementing cutting-edge technologies that minimize environmental impact while maximizing durability and aesthetics.
                  </p>
                  <p>
                    By 2030, we aim to expand our reach across Alberta while maintaining the personalized service and attention to detail that has defined our success for over two decades.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision Pillars */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Pillars of Our <span className="gradient-text">Vision</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The foundations that guide our path to the future.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {visionPillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-[#036bc2]/10 transition-all duration-300 group overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#036bc2]/5 to-transparent rounded-bl-full" />
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[#036bc2]/30">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{pillar.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                    </div>
                  </motion.div>
                );
              })}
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
                  <FiEye className="w-4 h-4" />
                  Our Vision
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                  Join Us on{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
                    Our Journey
                  </span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Be part of Calgary's concrete evolution. Let's build the future together with innovation and excellence.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">Future</div>
                    <div className="text-xs text-gray-500 mt-1">Forward Thinking</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">Innovation</div>
                    <div className="text-xs text-gray-500 mt-1">Driven Excellence</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative p-8 rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#3fc5ff]/20 rounded-full blur-2xl" />

                  <div className="relative">
                    <h3 className="text-2xl font-bold text-white mb-4">Start Your Project</h3>
                    <p className="text-white/80 mb-6">
                      Experience our vision in action. Get a free quote today.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="/#contact"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#036bc2] font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                        Get Started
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
