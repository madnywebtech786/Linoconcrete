"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FiPhone,
  FiClipboard,
  FiTool,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";

const steps = [
  {
    step: "01",
    icon: FiPhone,
    title: "Free Consultation & Quote",
    description:
      "Contact us for a no-obligation consultation. We'll assess your site, discuss your vision, and provide a detailed transparent quote with all costs and timelines.",
    details: ["Site Assessment", "Expert Recommendations", "Transparent Pricing"],
    color: "#036bc2",
  },
  {
    step: "02",
    icon: FiTool,
    title: "Expert Execution",
    description:
      "Our skilled craftsmen bring your vision to life using premium materials and proven techniques. We keep you informed every step of the way with quality control.",
    details: ["Premium Materials", "Skilled Craftsmen", "Quality Control"],
    color: "#3fc5ff",
  },
  {
    step: "03",
    icon: FiCheckCircle,
    title: "Final Inspection & Handover",
    description:
      "We conduct a thorough walkthrough to ensure every detail meets our high standards and your complete satisfaction before project completion with warranty coverage.",
    details: ["Quality Assurance", "Client Walkthrough", "Warranty Coverage"],
    color: "#043488",
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="process"
      className="py-24 relative overflow-hidden bg-white"
      ref={ref}
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-bg-mesh" />

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-[#036bc2]/10 to-transparent rounded-full hidden lg:block animate-pulse" />
      <div className="absolute bottom-40 right-20 w-16 h-16 border-2 border-[#3fc5ff]/20 rounded-xl transform rotate-45 hidden lg:block animate-bounce" style={{ animationDuration: '2s' }} />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#036bc2]" />
            How We Work
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Our Simple <span className="gradient-text">3-Step Process</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            From initial consultation to final inspection, we make your concrete
            project seamless and stress-free.
          </motion.p>
        </motion.div>

        {/* Process Steps - Zigzag Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative max-w-6xl mx-auto"
        >
          {/* Vertical Timeline Line - Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#036bc2] via-[#3fc5ff] to-[#043488] hidden lg:block transform -translate-x-1/2 opacity-20" />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#036bc2] via-[#3fc5ff] to-[#043488] hidden lg:block transform -translate-x-1/2"
            style={{ transformOrigin: "top" }}
          />

          {/* Steps */}
          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 0 ? "" : "lg:direction-rtl"
                }`}
              >
                {/* Content Side */}
                <motion.div
                  whileHover={{ x: index % 2 === 0 ? 10 : -10 }}
                  className={`relative ${index % 2 === 0 ? "lg:text-right" : "lg:text-left lg:direction-ltr"}`}
                >
                  {/* Step Number */}
                  <div className={`inline-flex items-center gap-3 mb-4 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}, ${
                          index % 2 === 0 ? "#3fc5ff" : "#043488"
                        })`,
                      }}
                    >
                      {step.step}
                    </div>
                    <div className="h-1 w-12 bg-gradient-to-r from-[#036bc2] to-[#3fc5ff] hidden lg:block" />
                  </div>

                  <h3 className="text-3xl font-bold text-gray-900 mb-4 hover:text-[#036bc2] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Details List */}
                  <div className={`space-y-2 ${index % 2 === 0 ? "lg:items-end" : "lg:items-start"} flex flex-col`}>
                    {step.details.map((detail, idx) => (
                      <div
                        key={idx}
                        className={`inline-flex items-center gap-2 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}
                      >
                        <div className="w-2 h-2 rounded-full bg-[#036bc2]" />
                        <span className="text-sm font-medium text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Icon Side */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 5 : -5 }}
                  className={`relative ${index % 2 === 0 ? "lg:order-first lg:direction-ltr" : ""}`}
                >
                  <div className="relative">
                    {/* Icon Container */}
                    <div className="w-full aspect-square max-w-xs mx-auto rounded-3xl bg-gradient-to-br from-[#036bc2]/5 via-[#3fc5ff]/10 to-[#043488]/5 p-12 flex items-center justify-center shadow-2xl shadow-gray-200 border border-gray-100 hover:border-[#036bc2]/30 transition-all">
                      <step.icon
                        className="w-24 h-24"
                        style={{ color: step.color, opacity: 0.8 }}
                      />
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-gradient-to-br from-[#3fc5ff]/20 to-transparent -z-10 animate-pulse" />
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full border-2 border-[#036bc2]/20 -z-10" />
                  </div>

                  {/* Center Timeline Dot - Desktop */}
                  <div className="absolute top-1/2 -translate-y-1/2 hidden lg:block"
                    style={{
                      [index % 2 === 0 ? 'right' : 'left']: '-2.3rem'
                    }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.3 }}
                      className="relative"
                    >
                      <div
                        className="w-6 h-6 rounded-full border-4 border-white shadow-lg"
                        style={{ backgroundColor: step.color }}
                      />
                      <div
                        className="absolute inset-0 rounded-full animate-ping"
                        style={{ backgroundColor: step.color, opacity: 0.4 }}
                      />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Arrow Connector - Mobile */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center lg:hidden col-span-full">
                    <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center text-white shadow-lg"
                    >
                      <FiArrowRight className="w-6 h-6 transform rotate-90" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-[#036bc2]/5 to-[#3fc5ff]/5 border border-[#036bc2]/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center text-white">
                <FiPhone className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-500">Ready to start?</p>
                <p className="font-bold text-gray-900">Call (403) 123-4567</p>
              </div>
            </div>
            <span className="text-gray-300 hidden sm:block">|</span>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2"
            >
              <span>Schedule Consultation</span>
              <FiArrowRight />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
