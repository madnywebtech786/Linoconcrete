"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiArrowUp,
  FiChevronRight,
} from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

const services = [
  "Placing & Finishing",
  "Acid-Stained Flooring",
  "Exposed Aggregate",
  "Stamp Concrete",
  "Broom Finishing",
  "Epoxy Concrete",
];

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Main Footer */}
      <div className="bg-gradient-to-b from-gray-900 to-gray-950 pt-20 pb-8">
        {/* Background Decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#036bc2]/50 to-transparent" />
          <div className="absolute top-20 left-10 w-64 h-64 bg-[#036bc2]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#3fc5ff]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          {/* Footer Top - CTA */}
          <div className="relative -mt-32 mb-16">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#036bc2] to-[#043488] shadow-2xl shadow-[#036bc2]/20"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Ready to Start Your Concrete Project?
                  </h3>
                  <p className="text-white/70">
                    Get a free consultation and quote from Calgary&apos;s trusted
                    concrete experts.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 md:justify-end">
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-full bg-white text-[#036bc2] font-bold text-center hover:bg-[#3fc5ff] hover:text-white transition-all"
                  >
                    Get Free Quote
                  </motion.a>
                  <motion.a
                    href="tel:+14031234567"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold text-center hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                  >
                    <FiPhone />
                    <span>(403) 123-4567</span>
                  </motion.a>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 border-2 border-white/10 rounded-2xl transform rotate-12 hidden md:block" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-[#3fc5ff]/20 rounded-xl transform -rotate-6 hidden md:block" />
            </motion.div>
          </div>

          {/* Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl overflow-hidden">
                  <Image
                    src="/images/lino-concrete-logo.jpeg"
                    alt="Lino Concrete"
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">LINO CONCRETE</h2>
                  <p className="text-xs text-gray-400 tracking-widest">
                    EXCELLENCE IN CONCRETE
                  </p>
                </div>
              </Link>
              <p className="text-gray-400 leading-relaxed mb-6">
                Calgary&apos;s premier concrete contractors with 26 years of
                experience delivering exceptional craftsmanship for residential
                and commercial projects.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#036bc2] hover:text-white transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-[#036bc2] to-[#3fc5ff]" />
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-[#3fc5ff] transition-colors flex items-center gap-2 group"
                    >
                      <FiChevronRight className="w-4 h-4 text-[#036bc2] group-hover:translate-x-1 transition-transform" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-[#036bc2] to-[#3fc5ff]" />
                Our Services
              </h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href="#services"
                      className="text-gray-400 hover:text-[#3fc5ff] transition-colors flex items-center gap-2 group"
                    >
                      <FiChevronRight className="w-4 h-4 text-[#036bc2] group-hover:translate-x-1 transition-transform" />
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-[#036bc2] to-[#3fc5ff]" />
                Contact Us
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:+14031234567"
                    className="flex items-start gap-3 text-gray-400 hover:text-[#3fc5ff] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#036bc2]/20 transition-colors">
                      <FiPhone className="w-4 h-4 text-[#036bc2]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium">(403) 123-4567</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@linoconcrete.ca"
                    className="flex items-start gap-3 text-gray-400 hover:text-[#3fc5ff] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#036bc2]/20 transition-colors">
                      <FiMail className="w-4 h-4 text-[#036bc2]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">info@linoconcrete.ca</p>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-gray-400">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                      <FiMapPin className="w-4 h-4 text-[#036bc2]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">Calgary, Alberta, Canada</p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-gray-400">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                      <FiClock className="w-4 h-4 text-[#036bc2]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Business Hours</p>
                      <p className="font-medium">Mon - Sat: 7AM - 7PM</p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm text-center md:text-left">
                &copy; {new Date().getFullYear()} Lino Concrete. All rights
                reserved. | Calgary&apos;s Premier Concrete Experts
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <Link
                  href="#"
                  className="hover:text-[#3fc5ff] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="#"
                  className="hover:text-[#3fc5ff] transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-32 right-8 w-12 h-12 rounded-full bg-gradient-to-br from-[#036bc2] to-[#043488] text-white shadow-lg shadow-[#036bc2]/30 flex items-center justify-center z-40 hover:shadow-xl transition-shadow"
        aria-label="Scroll to top"
      >
        <FiArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}
