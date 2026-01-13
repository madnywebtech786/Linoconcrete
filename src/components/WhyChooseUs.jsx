"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  FiAward,
  FiClock,
  FiDollarSign,
  FiUsers,
  FiShield,
  FiTool,
  FiThumbsUp,
  FiHeadphones,
  FiArrowRight,
} from "react-icons/fi";

const reasons = [
  {
    icon: FiAward,
    title: "26 Years Excellence",
    description: "Over two decades of trusted concrete expertise serving Calgary and surrounding areas with unmatched quality and dedication to every project.",
    stat: "26+",
    statLabel: "Years",
    color: "#3fc5ff",
    isLarge: true,
  },
  {
    icon: FiUsers,
    title: "Expert Craftsmen",
    description: "Highly skilled team with specialized training and certifications.",
    stat: "50+",
    statLabel: "Experts",
    color: "#036bc2",
  },
  {
    icon: FiShield,
    title: "Quality & Technology",
    description: "Industry-leading warranties backed by modern equipment and cutting-edge techniques.",
    stat: "100%",
    statLabel: "Guaranteed",
    color: "#3fc5ff",
  },
  {
    icon: FiClock,
    title: "On-Time Delivery",
    description: "Projects completed on schedule with precise planning and execution.",
    stat: "98%",
    statLabel: "On Time",
    color: "#036bc2",
  },
  {
    icon: FiDollarSign,
    title: "Competitive Pricing",
    description: "Premium quality at fair, transparent prices with no hidden fees.",
    stat: "Best",
    statLabel: "Value",
    color: "#3fc5ff",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      id="why-choose-us"
      className="py-24 relative overflow-hidden bg-white"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-[#036bc2]/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-linear-to-tr from-[#3fc5ff]/5 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-[#036bc2]" />
            Why Choose Us
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
            The Lino Concrete{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
              Advantage
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the difference that 26 years of excellence, innovation, and dedication brings to every project.
          </p>
        </motion.div>

        {/* Grid Layout - Large card left, 4 small cards right (2x2) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Large Card - 26 Years */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:row-span-2"
          >
            <div className="relative h-full overflow-hidden rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] p-10 min-h-100">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px'
                }} />
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#3fc5ff]/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl" />

              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/20 backdrop-blur-sm">
                    <FiAward className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-right text-white">
                    <div className="text-4xl font-black">26+</div>
                    <div className="text-xs uppercase tracking-wider text-white/60">Years</div>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl font-bold mb-4 text-white">26 Years Excellence</h3>
                  <p className="text-white/80 text-lg leading-relaxed">
                    Over two decades of trusted concrete expertise serving Calgary and surrounding areas with unmatched quality and dedication to every project.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-[#3fc5ff] font-semibold hover:text-white transition-colors"
                  >
                    Start Your Project
                    <FiArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4 Smaller Cards */}
          {reasons.slice(1).map((reason, index) => {
            const Icon = reason.icon;
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative"
              >
                <div className="relative h-full overflow-hidden rounded-3xl bg-gray-50 hover:bg-white p-6 border border-gray-100 hover:border-[#036bc2]/20 hover:shadow-2xl hover:shadow-[#036bc2]/10 transition-all duration-500">
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-linear-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="w-6 h-6 text-[#036bc2]" />
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-[#036bc2]">{reason.stat}</div>
                        <div className="text-xs uppercase tracking-wider text-gray-400">{reason.statLabel}</div>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2 text-gray-900">{reason.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
                    </div>

                    {/* Hover Line Accent */}
                    <div
                      className="absolute bottom-0 left-0 h-1 bg-linear-to-r from-[#036bc2] to-[#3fc5ff] transition-all duration-500"
                      style={{ width: isHovered ? '100%' : '0%' }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 p-8 rounded-3xl bg-linear-to-r from-[#036bc2] to-[#043488] relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(90deg, white 1px, transparent 1px), linear-gradient(white 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "2,500+", label: "Projects Completed" },
              { value: "98%", label: "Customer Satisfaction" },
              { value: "24/7", label: "Support Available" },
              { value: "50km", label: "Service Radius" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
