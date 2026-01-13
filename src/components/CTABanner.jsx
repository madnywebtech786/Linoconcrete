"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiArrowRight, FiPhone, FiClock, FiCheckCircle } from "react-icons/fi";

export default function CTABanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 relative overflow-hidden" ref={ref}>
      {/* Background with Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#043488] via-[#036bc2] to-[#043488]" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Concrete Texture Overlay */}
        <div className="absolute inset-0 concrete-texture" />

        {/* Floating Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white/10 rounded-3xl hidden lg:block animate-pulse" />
        <div className="absolute bottom-10 right-10 w-24 h-24 border-2 border-[#3fc5ff]/20 rounded-2xl hidden lg:block animate-spin" style={{ animationDuration: '20s' }} />

        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#3fc5ff]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        {/* Grid Lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-6"
            >
              <FiClock className="text-[#3fc5ff]" />
              Limited Time Offer
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Ready to Transform
              <br />
              <span className="text-[#3fc5ff]">Your Property?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-lg text-white/80 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Get a free consultation and detailed quote for your concrete project.
              Our experts are ready to bring your vision to life.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10"
            >
              {[
                "Free Consultation",
                "Competitive Pricing",
                "Quality Guaranteed",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-white">
                  <FiCheckCircle className="text-[#3fc5ff]" />
                  <span>{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-white text-[#036bc2] font-bold flex items-center justify-center gap-2 shadow-xl shadow-white/20 hover:bg-[#3fc5ff] hover:text-white transition-all"
              >
                <span>Get Free Quote</span>
                <FiArrowRight />
              </motion.a>
              <motion.a
                href="tel:+14031234567"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
              >
                <FiPhone />
                <span>(403) 123-4567</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              {/* Shine Effect */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <motion.div
                  animate={{
                    x: ["-100%", "200%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 5,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                />
              </div>

              {/* Card Content */}
              <div className="relative">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Why Calgary Trusts Us
                  </h3>
                  <p className="text-white/60">Our numbers speak for themselves</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "26+", label: "Years Experience", icon: "award" },
                    { value: "2500+", label: "Happy Clients", icon: "users" },
                    { value: "3000+", label: "Projects Done", icon: "check" },
                    { value: "100%", label: "Satisfaction", icon: "star" },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="text-center p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
                    >
                      <div className="text-3xl md:text-4xl font-bold text-[#3fc5ff] mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-white/70">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 }}
                  className="mt-8 p-4 rounded-xl bg-gradient-to-r from-[#3fc5ff]/20 to-white/5 border border-[#3fc5ff]/30 text-center"
                >
                  <p className="text-white font-medium">
                    <span className="text-[#3fc5ff]">Special Offer:</span> 10% off
                    your first project!
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#3fc5ff]/30 rounded-2xl transform rotate-12 hidden lg:block" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#3fc5ff]/20 rounded-xl transform -rotate-6 hidden lg:block" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
