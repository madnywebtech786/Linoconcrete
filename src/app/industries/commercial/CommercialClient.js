"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiCheck, FiArrowRight, FiTruck, FiShield, FiClock } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const commercialServices = [
  {
    title: "Warehouse & Industrial Floors",
    description: "Heavy-duty concrete solutions designed to withstand forklifts, machinery, and high traffic.",
    features: ["High PSI concrete", "Chemical resistant coatings", "Load-bearing design"],
  },
  {
    title: "Retail & Office Spaces",
    description: "Polished and decorative concrete floors that combine aesthetics with durability.",
    features: ["Polished finishes", "Custom colors", "Low maintenance"],
  },
  {
    title: "Parking Structures",
    description: "Durable parking lot and garage solutions built to last for decades.",
    features: ["Traffic coating", "Line striping", "ADA compliance"],
  },
  {
    title: "Restaurant & Hospitality",
    description: "Attractive, slip-resistant flooring solutions for food service environments.",
    features: ["Anti-slip textures", "Easy cleaning", "FDA compliant"],
  },
];

const benefits = [
  { icon: FiTruck, title: "Minimal Downtime", description: "Efficient project execution to keep your business running" },
  { icon: FiShield, title: "Long-Term Durability", description: "Industrial-grade solutions built to last decades" },
  { icon: FiClock, title: "On-Time Delivery", description: "Reliable scheduling that respects your timelines" },
];

const projects = [
  { name: "Calgary Distribution Center", sqft: "50,000", type: "Warehouse Floor" },
  { name: "Downtown Office Tower", sqft: "25,000", type: "Polished Concrete" },
  { name: "Retail Shopping Center", sqft: "75,000", type: "Parking Structure" },
  { name: "Restaurant Chain Locations", sqft: "15,000", type: "Decorative Floor" },
];

export default function CommercialClient() {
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
                <FiBriefcase className="w-4 h-4" />
                Industries
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                <span className="text-[#3fc5ff]">Commercial</span> Concrete
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                Industrial-strength concrete solutions for businesses that demand excellence.
              </p>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#036bc2] font-bold rounded-full hover:shadow-xl hover:shadow-white/20 transition-all"
              >
                Request Commercial Quote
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
                Commercial <span className="gradient-text">Services</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive concrete solutions tailored for commercial and industrial applications.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {commercialServices.map((service, index) => (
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

        {/* Featured Projects */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Featured <span className="gradient-text">Projects</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A selection of our commercial concrete work across Calgary.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-[#036bc2] to-[#043488] p-6 rounded-2xl text-white"
                >
                  <div className="text-3xl font-black mb-2">{project.sqft}</div>
                  <div className="text-sm text-white/70 mb-4">Square Feet</div>
                  <h3 className="font-bold text-lg mb-1">{project.name}</h3>
                  <p className="text-sm text-[#3fc5ff]">{project.type}</p>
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
                  <FiBriefcase className="w-4 h-4" />
                  Commercial Projects
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                  Partner With{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
                    The Best
                  </span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Trust Calgary's leading commercial concrete contractor for your next project. We deliver on time, on budget, and beyond expectations.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">500+</div>
                    <div className="text-xs text-gray-500 mt-1">Commercial Projects</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">100%</div>
                    <div className="text-xs text-gray-500 mt-1">Licensed & Insured</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative p-8 rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#3fc5ff]/20 rounded-full blur-2xl" />

                  <div className="relative">
                    <h3 className="text-2xl font-bold text-white mb-4">Request a Commercial Quote</h3>
                    <p className="text-white/80 mb-6">
                      Get a detailed proposal for your commercial concrete project. Our team will respond within 24 hours.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="/#contact"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#036bc2] font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all"
                      >
                        Get Commercial Quote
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
