"use client";

import { motion } from "framer-motion";
import { FiTarget, FiCheckCircle, FiAward, FiHeart } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const missionPoints = [
  {
    icon: FiCheckCircle,
    title: "Quality Excellence",
    description: "Delivering superior concrete solutions that exceed industry standards and client expectations.",
  },
  {
    icon: FiAward,
    title: "Professional Integrity",
    description: "Maintaining the highest ethical standards in every project we undertake.",
  },
  {
    icon: FiHeart,
    title: "Customer Commitment",
    description: "Building lasting relationships through exceptional service and reliable results.",
  },
];

export default function MissionClient() {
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
                <FiTarget className="w-4 h-4" />
                About Us
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                Our <span className="text-[#3fc5ff]">Mission</span>
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Transforming Calgary's landscape through innovative concrete solutions and unwavering commitment to excellence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                  Building <span className="gradient-text">Foundations</span> That Last
                </h2>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    At Lino Concrete, our mission is to deliver exceptional concrete services that transform spaces and exceed expectations. With over 26 years of experience serving Calgary and surrounding areas, we've built our reputation on quality, reliability, and innovation.
                  </p>
                  <p>
                    We believe that every project, regardless of size, deserves the same level of dedication and craftsmanship. From residential driveways to commercial foundations, we approach each job with the expertise and attention to detail that our clients have come to expect.
                  </p>
                  <p>
                    Our commitment extends beyond the concrete we pour—we're dedicated to building lasting relationships with our clients and contributing to the growth and development of our community.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 p-8 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center shadow-2xl shadow-[#036bc2]/30">
                    <FiTarget className="w-32 h-32 text-white" />
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#3fc5ff] rounded-2xl flex items-center justify-center shadow-xl">
                  <span className="text-4xl font-black text-white">26+</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Core <span className="gradient-text">Values</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These principles guide everything we do at Lino Concrete.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {missionPoints.map((point, index) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-[#036bc2]/10 transition-all duration-300 group"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[#036bc2]/30">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{point.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{point.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-white">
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
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6">
                  <FiTarget className="w-4 h-4" />
                  Our Mission
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                  Ready to Build{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
                    Something Great?
                  </span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Let's discuss your project and bring your vision to life with our expert team and proven expertise.
                </p>

                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-black text-[#036bc2]">26+</div>
                    <div className="text-xs text-gray-500 mt-1">Years</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-black text-[#036bc2]">1500+</div>
                    <div className="text-xs text-gray-500 mt-1">Projects</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-black text-[#036bc2]">98%</div>
                    <div className="text-xs text-gray-500 mt-1">Satisfied</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative p-8 rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#3fc5ff]/20 rounded-full blur-2xl" />

                  <div className="relative">
                    <h3 className="text-2xl font-bold text-white mb-4">Start Your Project Today</h3>
                    <p className="text-white/80 mb-6">
                      Get a free quote and consultation. We'll respond within 24 hours.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="/#contact"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#036bc2] font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                        Get Free Quote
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
