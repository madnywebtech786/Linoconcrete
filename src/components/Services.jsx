"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiLayers,
  FiDroplet,
  FiGrid,
  FiStar,
  FiWind,
  FiBox,
} from "react-icons/fi";
import Image from "next/image";

const services = [
  {
    id: 1,
    icon: FiLayers,
    title: "Placing & Finishing",
    slug: "placing-finishing",
    shortDesc: "Expert concrete placement and finishing",
    description:
      "Professional concrete placement with precision finishing techniques. From foundations to flatwork, we deliver smooth, durable surfaces that stand the test of time.",
    features: [
      "Residential Driveways",
      "Commercial Floors",
      "Foundation Work",
      "Sidewalks & Patios",
    ],
    image: "/images/services/Placing & Finishing.webp",
    color: "#036bc2",
  },
  {
    id: 2,
    icon: FiDroplet,
    title: "Acid-Stained Flooring",
    slug: "acid-stained-flooring",
    shortDesc: "Unique artistic concrete finishes",
    description:
      "Transform ordinary concrete into extraordinary art with our acid-staining services. Each floor becomes a unique masterpiece with rich, variegated colors.",
    features: [
      "Custom Color Blends",
      "Marbled Effects",
      "Interior & Exterior",
      "Sealed Protection",
    ],
    image: "/images/services/Acid-Stained Flooring.webp",
    color: "#3fc5ff",
  },
  {
    id: 3,
    icon: FiGrid,
    title: "Exposed Aggregate",
    slug: "exposed-aggregate",
    shortDesc: "Natural stone beauty revealed",
    description:
      "Reveal the natural beauty beneath the surface. Our exposed aggregate finishes showcase decorative stones and pebbles for stunning, slip-resistant surfaces.",
    features: [
      "Custom Aggregates",
      "Pool Decks",
      "Walkways",
      "Natural Textures",
    ],
    image: "/images/services/Exposed Aggregate.webp",
    color: "#043488",
  },
  {
    id: 4,
    icon: FiStar,
    title: "Stamp Concrete",
    slug: "stamp-concrete",
    shortDesc: "Premium decorative patterns",
    description:
      "Achieve the look of natural stone, brick, or slate at a fraction of the cost. Our stamped concrete adds elegance and value to any property.",
    features: [
      "Stone Patterns",
      "Brick Designs",
      "Wood Textures",
      "Custom Colors",
    ],
    image: "/images/services/Stamp Concrete.webp",
    color: "#036bc2",
  },
  {
    id: 5,
    icon: FiWind,
    title: "Broom Finishing",
    slug: "broom-finishing",
    shortDesc: "Functional textured surfaces",
    description:
      "Classic broom finish provides excellent traction and timeless appeal. Perfect for driveways, sidewalks, and high-traffic areas requiring slip resistance.",
    features: [
      "Anti-Slip Surface",
      "Uniform Texture",
      "Weather Resistant",
      "Cost Effective",
    ],
    image: "/images/services/Broom Finishing.webp",
    color: "#3fc5ff",
  },
  {
    id: 6,
    icon: FiBox,
    title: "Epoxy Concrete",
    slug: "epoxy-concrete",
    shortDesc: "Industrial-strength flooring",
    description:
      "High-performance epoxy coatings for garages, warehouses, and commercial spaces. Durable, chemical-resistant, and available in stunning metallic finishes.",
    features: [
      "Garage Floors",
      "Commercial Spaces",
      "Metallic Finishes",
      "Chemical Resistant",
    ],
    image: "/images/services/Epoxy Concrete.webp",
    color: "#043488",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredService, setHoveredService] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
      id="services"
      className="py-24 relative overflow-hidden bg-white"
      ref={ref}
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 gradient-bg-mesh" />
      <div
        className="absolute top-20 right-10 w-64 h-64 border border-[#036bc2]/10 rounded-full hidden lg:block animate-spin"
        style={{ animationDuration: "30s" }}
      />
      <div
        className="absolute bottom-20 left-10 w-48 h-48 border border-[#3fc5ff]/10 rounded-full hidden lg:block animate-spin"
        style={{ animationDuration: "25s", animationDirection: "reverse" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#036bc2]" />
            Our Expertise
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Premium <span className="gradient-text">Concrete Services</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            From classic finishes to decorative masterpieces, we offer
            comprehensive concrete solutions tailored to your vision and budget.
          </motion.p>
        </motion.div>

        {/* Services Grid - Bento Style */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className={`group relative rounded-3xl overflow-hidden bg-white shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-2xl hover:shadow-[#036bc2]/10 transition-all duration-500 ${
                index === 0 || index === 5 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={600}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#043488]/95 via-[#036bc2]/80 to-[#036bc2]/60" />
              </div>

              {/* Content */}
              <div className="relative p-8 h-full flex flex-col min-h-[380px]">
                {/* Icon */}
                <motion.div
                  animate={{
                    scale: hoveredService === service.id ? 1.1 : 1,
                    rotate: hoveredService === service.id ? 5 : 0,
                  }}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${
                    hoveredService === service.id
                      ? "bg-white/20 text-white"
                      : "bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 text-[#036bc2]"
                  }`}
                >
                  <service.icon className="w-8 h-8" />
                </motion.div>

                {/* Title & Description */}
                <h3
                  className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                    hoveredService === service.id
                      ? "text-white"
                      : "text-gray-900"
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`text-sm mb-4 transition-colors duration-300 ${
                    hoveredService === service.id
                      ? "text-[#3fc5ff]"
                      : "text-[#036bc2]"
                  }`}
                >
                  {service.shortDesc}
                </p>
                <p
                  className={`leading-relaxed mb-6 flex-grow transition-colors duration-300 ${
                    hoveredService === service.id
                      ? "text-white/80"
                      : "text-gray-600"
                  }`}
                >
                  {service.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
                        hoveredService === service.id
                          ? "text-white/90"
                          : "text-gray-600"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          hoveredService === service.id
                            ? "bg-[#3fc5ff]"
                            : "bg-[#036bc2]"
                        }`}
                      />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link href={`/services/${service.slug}`}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className={`inline-flex items-center gap-2 font-semibold transition-colors duration-300 cursor-pointer ${
                      hoveredService === service.id
                        ? "text-[#3fc5ff]"
                        : "text-[#036bc2]"
                    }`}
                  >
                    <span>Learn More</span>
                    <FiArrowRight className="w-4 h-4" />
                  </motion.div>
                </Link>

                {/* Corner Decoration */}
                <div
                  className={`absolute top-0 right-0 w-24 h-24 transition-opacity duration-300 ${
                    hoveredService === service.id ? "opacity-20" : "opacity-5"
                  }`}
                >
                  <svg viewBox="0 0 100 100" fill="none">
                    <circle
                      cx="100"
                      cy="0"
                      r="80"
                      stroke={service.color}
                      strokeWidth="2"
                    />
                    <circle
                      cx="100"
                      cy="0"
                      r="60"
                      stroke={service.color}
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>

              {/* Animated Border on Hover */}
              <div
                className={`absolute inset-0 rounded-3xl border-2 transition-colors duration-300 pointer-events-none ${
                  hoveredService === service.id
                    ? "border-[#3fc5ff]/50"
                    : "border-transparent"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Not sure which service is right for you?
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2"
          >
            <span>Get Expert Consultation</span>
            <FiArrowRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
