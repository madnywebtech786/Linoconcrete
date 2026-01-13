"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  FiSend,
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiCheck,
  FiUser,
  FiMessageSquare,
} from "react-icons/fi";

const services = [
  "Placing & Finishing",
  "Acid-Stained Flooring",
  "Exposed Aggregate",
  "Stamp Concrete",
  "Broom Finishing",
  "Epoxy Concrete",
  "Other",
];

const contactInfo = [
  {
    icon: FiPhone,
    title: "Phone",
    value: "(403) 123-4567",
    link: "tel:+14031234567",
    color: "#036bc2",
  },
  {
    icon: FiMail,
    title: "Email",
    value: "info@linoconcrete.ca",
    link: "mailto:info@linoconcrete.ca",
    color: "#3fc5ff",
  },
  {
    icon: FiMapPin,
    title: "Location",
    value: "Calgary, Alberta",
    link: "#",
    color: "#043488",
  },
  {
    icon: FiClock,
    title: "Hours",
    value: "Mon-Sat: 7AM-7PM",
    link: null,
    color: "#036bc2",
  },
];

export default function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    }, 5000);
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden bg-white"
      ref={ref}
    >
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 gradient-bg-mesh" />
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#036bc2]/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#3fc5ff]/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-32 right-20 w-24 h-24 border-2 border-[#036bc2]/10 rounded-2xl hidden lg:block animate-pulse" />
      <div className="absolute bottom-40 left-10 w-16 h-16 bg-gradient-to-br from-[#3fc5ff]/20 to-transparent rounded-xl hidden lg:block animate-bounce" style={{ animationDuration: '3s' }} />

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
            <FiMessageSquare className="w-4 h-4" />
            Get In Touch
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Let&apos;s Start Your <span className="gradient-text">Project</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Ready to transform your space? Fill out the form below and our team
            will get back to you within 24 hours with a free quote.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-5 gap-12"
        >
          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-6"
          >
            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="group"
                >
                  {info.link ? (
                    <a
                      href={info.link}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-lg shadow-gray-100 border border-gray-100 hover:border-[#036bc2]/30 hover:shadow-xl transition-all"
                    >
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center transition-colors"
                        style={{ backgroundColor: `${info.color}15` }}
                      >
                        <info.icon
                          className="w-6 h-6"
                          style={{ color: info.color }}
                        />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{info.title}</p>
                        <p className="font-semibold text-gray-900 group-hover:text-[#036bc2] transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-lg shadow-gray-100 border border-gray-100">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${info.color}15` }}
                      >
                        <info.icon
                          className="w-6 h-6"
                          style={{ color: info.color }}
                        />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{info.title}</p>
                        <p className="font-semibold text-gray-900">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Quick Response Promise */}
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl bg-gradient-to-br from-[#036bc2] to-[#043488] text-white"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <FiClock className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Quick Response Promise</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                We understand your time is valuable. Our team responds to all
                inquiries within 24 hours, often within a few hours during
                business hours.
              </p>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3"
            >
              {["Licensed", "Insured", "BBB Accredited"].map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/10 text-[#036bc2] text-sm font-medium"
                >
                  <FiCheck className="w-4 h-4" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-3"
          >
            <div className="relative p-8 md:p-10 rounded-3xl bg-white shadow-2xl shadow-gray-100 border border-gray-100">
              {/* Form Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#036bc2]/5 to-transparent rounded-tr-3xl" />

              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
                    <FiCheck className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Thank You!
                  </h3>
                  <p className="text-gray-600">
                    We&apos;ve received your message and will get back to you within
                    24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative">
                  {/* Name & Email Row */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Smith"
                          className="input-field !pl-10"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@example.com"
                          className="input-field !pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Phone & Service Row */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="(403) 123-4567"
                          className="input-field !pl-10"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Needed *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="input-field appearance-none cursor-pointer"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      className="input-field resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-[#036bc2] to-[#043488] hover:shadow-lg hover:shadow-[#036bc2]/30"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin w-5 h-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Free Quote</span>
                        <FiSend className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>

                  {/* Privacy Note */}
                  <p className="text-center text-sm text-gray-500">
                    By submitting, you agree to our privacy policy. We never
                    share your information.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
