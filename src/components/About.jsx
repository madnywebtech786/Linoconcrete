"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiCheckCircle, FiTarget, FiHeart, FiShield } from "react-icons/fi";

const features = [
  {
    icon: FiTarget,
    title: "Precision Work",
    description: "Every project completed with meticulous attention to detail",
  },
  {
    icon: FiHeart,
    title: "Customer First",
    description: "Your satisfaction is our top priority on every job",
  },
  {
    icon: FiShield,
    title: "Quality Guaranteed",
    description: "Industry-leading warranties on all our concrete work",
  },
];

const milestones = [
  { year: "1998", event: "Founded in Calgary" },
  { year: "2005", event: "Expanded to Commercial Projects" },
  { year: "2012", event: "Introduced Decorative Concrete" },
  { year: "2018", event: "1500+ Projects Milestone" },
  { year: "2024", event: "26 Years of Excellence" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white" ref={ref}>
      {/* Background Decorations */}
      <div className="absolute inset-0 gradient-bg-mesh" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#3fc5ff]/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#036bc2]/10 to-transparent rounded-full blur-3xl" />

      {/* Floating Geometric Shapes */}
      <div className="absolute top-40 right-20 w-20 h-20 border-2 border-[#036bc2]/20 rounded-2xl hidden lg:block animate-pulse" />
      <div className="absolute bottom-40 left-20 w-16 h-16 bg-gradient-to-br from-[#3fc5ff]/20 to-transparent rounded-full hidden lg:block animate-bounce" style={{ animationDuration: '3s' }} />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Content - Visual */}
          <motion.div variants={itemVariants} className="relative">
            {/* Main Image Container */}
            <div className="relative">
              {/* Experience Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="absolute -top-6 -left-6 z-20"
              >
                <div className="relative">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#036bc2] to-[#043488] flex flex-col items-center justify-center text-white shadow-xl shadow-[#036bc2]/30">
                    <span className="text-4xl font-bold">26</span>
                    <span className="text-xs font-medium uppercase tracking-wider">Years</span>
                    <span className="text-xs opacity-80">Experience</span>
                  </div>
                  <div className="absolute inset-0 rounded-2xl animate-pulse-glow" />
                </div>
              </motion.div>

              {/* Primary Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#036bc2]/20">
                <div
                  className="aspect-[4/5] bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#043488]/60 via-transparent to-transparent" />

                {/* Overlay Content */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center">
                        <FiCheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">Certified Professionals</p>
                        <p className="text-sm text-gray-600">Licensed & Insured</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Image */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
                className="absolute -bottom-8 -right-8 w-48 h-64 rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden md:block"
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1590496793929-36417d3117de?q=80&w=2070')",
                  }}
                />
              </motion.div>

              {/* Decorative Dots */}
              <div className="absolute -bottom-4 left-1/4 w-24 h-24 dot-pattern rounded-full opacity-50" />
            </div>
          </motion.div>

          {/* Right Content - Text */}
          <motion.div variants={itemVariants} className="lg:pl-8">
            {/* Section Label */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#036bc2]" />
              About Lino Concrete
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Building Calgary&apos;s{" "}
              <span className="gradient-text">Foundation</span> Since 1998
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 leading-relaxed mb-8"
            >
              For over <strong className="text-[#036bc2]">26 years</strong>, Lino Concrete has been
              Calgary&apos;s trusted partner for exceptional concrete solutions. What started as a
              family passion has grown into one of Alberta&apos;s most respected concrete contractors,
              serving thousands of residential and commercial clients.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 leading-relaxed mb-8"
            >
              Our team of skilled craftsmen combines traditional techniques with modern innovation
              to deliver results that exceed expectations. From decorative stamped patios to
              industrial epoxy flooring, we bring expertise and artistry to every project.
            </motion.p>

            {/* Features Grid */}
            <motion.div
              variants={containerVariants}
              className="grid sm:grid-cols-3 gap-4 mb-10"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="p-4 rounded-2xl bg-white shadow-lg shadow-gray-100 border border-gray-100 hover:border-[#036bc2]/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 flex items-center justify-center mb-3">
                    <feature.icon className="w-5 h-5 text-[#036bc2]" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">
                Start Your Project
              </a>
              <a href="#services" className="btn-secondary">
                Our Services
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
