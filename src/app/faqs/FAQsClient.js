"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiHelpCircle, FiPlus, FiMinus } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "How long has Lino Concrete been in business?",
        a: "Lino Concrete has been serving Calgary and surrounding areas for over 26 years. We've built our reputation on quality workmanship, reliability, and exceptional customer service.",
      },
      {
        q: "What areas do you serve?",
        a: "We serve all of Calgary and surrounding communities within a 50km radius, including Airdrie, Cochrane, Okotoks, Chestermere, and Strathmore.",
      },
      {
        q: "Are you licensed and insured?",
        a: "Yes, we are fully licensed and insured. We carry comprehensive liability insurance and workers' compensation coverage for all our projects.",
      },
    ],
  },
  {
    category: "Services",
    questions: [
      {
        q: "What concrete services do you offer?",
        a: "We offer a full range of concrete services including placing & finishing, acid-stained flooring, exposed aggregate, stamp concrete, broom finishing, and epoxy concrete coatings.",
      },
      {
        q: "Do you work on both residential and commercial projects?",
        a: "Yes, we handle projects of all sizes from residential driveways and patios to large commercial foundations and industrial flooring.",
      },
      {
        q: "Can you match existing concrete?",
        a: "We do our best to match existing concrete, though perfect matches can be challenging due to weathering and aging of existing surfaces. We'll discuss expectations during the consultation.",
      },
    ],
  },
  {
    category: "Process & Timeline",
    questions: [
      {
        q: "How long does a typical project take?",
        a: "Project timelines vary based on scope. A standard driveway typically takes 2-3 days, while larger commercial projects may take several weeks. We'll provide a detailed timeline during your estimate.",
      },
      {
        q: "What is the process for getting started?",
        a: "Simply contact us for a free consultation. We'll assess your project, discuss your vision, and provide a detailed quote. Once approved, we'll schedule your project and handle all preparations.",
      },
      {
        q: "How long before I can use my new concrete?",
        a: "Light foot traffic is typically safe after 24-48 hours. Vehicle traffic should wait 7 days minimum. Full cure takes about 28 days, though the surface will continue to strengthen over time.",
      },
    ],
  },
  {
    category: "Pricing & Payment",
    questions: [
      {
        q: "How much does concrete work cost?",
        a: "Costs vary based on project size, complexity, and finish type. Basic concrete starts around $8-12 per square foot, while decorative finishes range from $15-25+ per square foot. We provide free, detailed quotes.",
      },
      {
        q: "Do you offer financing options?",
        a: "We can discuss payment plans for larger projects. Contact us to learn about available options that may work for your budget.",
      },
      {
        q: "Is a deposit required?",
        a: "Yes, we typically require a deposit to secure your project date and cover material costs. The specific amount depends on project size and is outlined in our agreement.",
      },
    ],
  },
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="text-lg font-semibold text-gray-900 group-hover:text-[#036bc2] transition-colors pr-8">
          {question}
        </span>
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            isOpen
              ? "bg-[#036bc2] text-white"
              : "bg-gray-100 text-gray-500 group-hover:bg-[#036bc2]/10 group-hover:text-[#036bc2]"
          }`}
        >
          {isOpen ? <FiMinus className="w-5 h-5" /> : <FiPlus className="w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQsClient() {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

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
                <FiHelpCircle className="w-4 h-4" />
                About Us
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                Frequently Asked <span className="text-[#3fc5ff]">Questions</span>
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Find answers to common questions about our services and process.
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            {faqs.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-[#036bc2] to-[#3fc5ff] rounded-full" />
                  {category.category}
                </h2>
                <div className="bg-gray-50 rounded-2xl p-6">
                  {category.questions.map((item, questionIndex) => (
                    <FAQItem
                      key={questionIndex}
                      question={item.q}
                      answer={item.a}
                      isOpen={openItems[`${categoryIndex}-${questionIndex}`]}
                      onClick={() => toggleItem(categoryIndex, questionIndex)}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="py-24 relative overflow-hidden bg-gray-900">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `linear-gradient(rgba(63, 197, 255, 0.1) 1px, transparent 1px),
                                  linear-gradient(90deg, rgba(63, 197, 255, 0.1) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#036bc2]/20 rounded-full blur-3xl" />
          </div>

          <div className="max-w-6xl mx-auto px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Left Side */}
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                  Still Have{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#3fc5ff] to-[#036bc2]">
                    Questions?
                  </span>
                </h2>
                <p className="text-xl text-gray-400 mb-8">
                  Our team is here to help. Reach out and we'll get back to you promptly.
                </p>

                {/* Contact Info Cards */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <div className="w-12 h-12 rounded-full bg-[#036bc2]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#3fc5ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Email Us</div>
                      <div className="text-white font-semibold">info@linoconcrete.ca</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <div className="w-12 h-12 rounded-full bg-[#036bc2]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#3fc5ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Response Time</div>
                      <div className="text-white font-semibold">Within 24 Hours</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - CTA Buttons */}
              <div className="relative">
                <div className="relative p-8 rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#3fc5ff]/20 rounded-full blur-2xl" />

                  <div className="relative space-y-4">
                    <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>

                    <a
                      href="/#contact"
                      className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#036bc2] font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                      Contact Us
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
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
