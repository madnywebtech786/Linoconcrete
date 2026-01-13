"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FiStar, FiChevronLeft, FiChevronRight, FiPlay, FiPause } from "react-icons/fi";
import { FaQuoteRight, FaGoogle } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Michael Thompson",
    location: "NW Calgary",
    project: "Stamped Concrete Patio",
    rating: 5,
    text: "Lino Concrete transformed our backyard with a beautiful stamped patio. The team was professional, punctual, and the quality exceeded our expectations. Highly recommend!",
    initials: "MT",
    color: "#036bc2",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    location: "Airdrie",
    project: "Epoxy Garage Floor",
    rating: 5,
    text: "Outstanding work on our garage floor! The metallic epoxy finish looks incredible. The crew was clean, efficient, and completed the job ahead of schedule.",
    initials: "SJ",
    color: "#3fc5ff",
  },
  {
    id: 3,
    name: "David Chen",
    location: "SE Calgary",
    project: "Exposed Aggregate Driveway",
    rating: 5,
    text: "After getting quotes from 5 companies, we chose Lino Concrete for our driveway. Best decision ever! The exposed aggregate looks stunning and the price was fair.",
    initials: "DC",
    color: "#043488",
  },
  {
    id: 4,
    name: "Jennifer Williams",
    location: "Cochrane",
    project: "Acid-Stained Basement",
    rating: 5,
    text: "The acid staining on our basement floor turned out beautifully. Unique patterns and rich colors. Lino's team was knowledgeable and guided us through the whole process.",
    initials: "JW",
    color: "#036bc2",
  },
  {
    id: 5,
    name: "Robert Martinez",
    location: "SW Calgary",
    project: "Commercial Flooring",
    rating: 5,
    text: "We hired Lino Concrete for our warehouse flooring. They handled a large-scale project efficiently with minimal disruption to our business. True professionals!",
    initials: "RM",
    color: "#3fc5ff",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="py-24 relative overflow-hidden bg-gray-50"
      ref={ref}
    >
      {/* Light Background */}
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
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6">
            <FiStar className="w-4 h-4 fill-current" />
            Client Testimonials
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
            What Our Clients{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
              Say
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories from Calgary homeowners and businesses who trusted us with their concrete projects.
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left - Avatar Stack & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4"
          >
            {/* Avatar Stack */}
            <div className="flex items-center justify-center lg:justify-start mb-8">
              <div className="flex -space-x-4">
                {testimonials.slice(0, 4).map((t, i) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="w-14 h-14 rounded-full border-4 border-white flex items-center justify-center text-white font-bold text-sm shadow-lg"
                    style={{ backgroundColor: t.color, zIndex: 4 - i }}
                  >
                    {t.initials}
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 }}
                  className="w-14 h-14 rounded-full border-4 border-white bg-linear-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center text-white font-bold text-sm shadow-lg"
                >
                  +50
                </motion.div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "4.9", label: "Rating", icon: "★" },
                { value: "500+", label: "Reviews" },
                { value: "98%", label: "Happy" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 rounded-2xl bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-black text-gray-900 flex items-center justify-center gap-1">
                    {stat.value}
                    {stat.icon && <span className="text-yellow-400 text-lg">{stat.icon}</span>}
                  </div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Google Badge */}
            <motion.a
              href="#"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-6 flex items-center justify-center lg:justify-start gap-3 px-6 py-3 rounded-full bg-white border border-gray-200 hover:border-[#036bc2]/30 hover:shadow-lg transition-all"
            >
              <FaGoogle className="w-5 h-5 text-[#036bc2]" />
              <span className="text-gray-900 text-sm font-medium">View on Google</span>
            </motion.a>
          </motion.div>

          {/* Right - Main Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-8"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="relative bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden min-h-100 flex flex-col">
                {/* Quote Icon */}
                <div className="absolute top-8 right-8">
                  <FaQuoteRight className="w-16 h-16 text-[#036bc2]/10" />
                </div>

                {/* Progress Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-100">
                  <motion.div
                    className="h-full bg-linear-to-r from-[#036bc2] to-[#3fc5ff]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                    key={activeIndex}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex-1 flex flex-col"
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="text-xl md:text-2xl text-gray-800 leading-relaxed mb-8 flex-1">
                      "{testimonials[activeIndex].text}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg"
                          style={{ backgroundColor: testimonials[activeIndex].color }}
                        >
                          {testimonials[activeIndex].initials}
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">
                            {testimonials[activeIndex].name}
                          </h4>
                          <p className="text-gray-500 text-sm">
                            {testimonials[activeIndex].location}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium">
                        {testimonials[activeIndex].project}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                {/* Dots */}
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === activeIndex
                          ? "bg-[#036bc2] w-8"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:border-[#036bc2] hover:text-[#036bc2] transition-colors shadow-sm"
                  >
                    {isPlaying ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={prevTestimonial}
                    className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:border-[#036bc2] hover:text-[#036bc2] transition-colors shadow-sm"
                  >
                    <FiChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-10 h-10 rounded-full bg-linear-to-r from-[#036bc2] to-[#3fc5ff] flex items-center justify-center text-white hover:shadow-lg hover:shadow-[#036bc2]/30 transition-all"
                  >
                    <FiChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-4">Join our growing list of satisfied customers</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-[#036bc2] to-[#3fc5ff] text-white font-bold rounded-full hover:shadow-xl hover:shadow-[#036bc2]/30 transition-all"
          >
            Start Your Project Today
            <FiChevronRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
