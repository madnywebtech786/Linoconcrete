"use client";

import { motion } from "framer-motion";
import { FiUsers, FiAward, FiClock, FiStar } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const teamMembers = [
  {
    name: "Lino Martinez",
    role: "Founder & CEO",
    experience: "26+ Years",
    description: "Visionary leader with deep expertise in concrete craftsmanship and business excellence.",
    image: "/images/team/lino.jpg",
  },
  {
    name: "Carlos Rodriguez",
    role: "Operations Manager",
    experience: "18 Years",
    description: "Expert in project coordination and ensuring seamless delivery of all concrete projects.",
    image: "/images/team/carlos.jpg",
  },
  {
    name: "Maria Santos",
    role: "Lead Estimator",
    experience: "12 Years",
    description: "Precision-focused professional delivering accurate quotes and project assessments.",
    image: "/images/team/maria.jpg",
  },
  {
    name: "David Chen",
    role: "Senior Foreman",
    experience: "15 Years",
    description: "Hands-on leader ensuring every pour meets our exacting quality standards.",
    image: "/images/team/david.jpg",
  },
];

const stats = [
  { icon: FiClock, value: "26+", label: "Years Experience" },
  { icon: FiUsers, value: "50+", label: "Team Members" },
  { icon: FiAward, value: "1000+", label: "Projects Completed" },
  { icon: FiStar, value: "4.9", label: "Average Rating" },
];

export default function TeamClient() {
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
                <FiUsers className="w-4 h-4" />
                About Us
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                Our <span className="text-[#3fc5ff]">Team</span>
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Meet the dedicated professionals who make excellence happen every day.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-[#036bc2]" />
                    </div>
                    <div className="text-3xl font-black text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Leadership <span className="gradient-text">Team</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Experienced professionals dedicated to delivering exceptional results.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-[#036bc2]/10 transition-all duration-300">
                    {/* Avatar Placeholder */}
                    <div className="aspect-square bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center">
                          <FiUsers className="w-16 h-16 text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                          {member.experience}
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                      <p className="text-[#036bc2] font-medium text-sm mb-3">{member.role}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>

                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <a
                          href="#"
                          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#036bc2] transition-colors"
                        >
                          <FaLinkedinIn className="w-4 h-4" />
                          Connect on LinkedIn
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Join Team CTA */}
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
                  <FiUsers className="w-4 h-4" />
                  Our Team
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                  Join the{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#036bc2] to-[#3fc5ff]">
                    Best Team
                  </span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Build your career with Calgary's premier concrete contractor. We're always looking for talented professionals.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">50+</div>
                    <div className="text-xs text-gray-500 mt-1">Team Members</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white shadow-sm">
                    <div className="text-2xl font-black text-[#036bc2]">Growth</div>
                    <div className="text-xs text-gray-500 mt-1">Career Opportunities</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative p-8 rounded-3xl bg-linear-to-br from-[#036bc2] to-[#043488] shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#3fc5ff]/20 rounded-full blur-2xl" />

                  <div className="relative">
                    <h3 className="text-2xl font-bold text-white mb-4">Work With Us</h3>
                    <p className="text-white/80 mb-6">
                      Explore career opportunities and become part of our growing team.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="/#contact"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#036bc2] font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        View Opportunities
                      </a>
                      <a
                        href="tel:+14031234567"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Call HR Team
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
