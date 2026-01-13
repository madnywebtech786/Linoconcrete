"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  FiMenu,
  FiX,
  FiPhone,
  FiMail,
  FiMapPin,
  FiChevronDown,
  FiLayers,
  FiDroplet,
  FiGrid,
  FiStar,
  FiWind,
  FiBox,
  FiTarget,
  FiEye,
  FiUsers,
  FiHome,
  FiBriefcase,
} from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const services = [
  { id: 1, icon: FiLayers, title: "Placing & Finishing", slug: "placing-finishing", shortDesc: "Expert concrete placement and finishing" },
  { id: 2, icon: FiDroplet, title: "Acid-Stained Flooring", slug: "acid-stained-flooring", shortDesc: "Unique artistic concrete finishes" },
  { id: 3, icon: FiGrid, title: "Exposed Aggregate", slug: "exposed-aggregate", shortDesc: "Natural stone beauty revealed" },
  { id: 4, icon: FiStar, title: "Stamp Concrete", slug: "stamp-concrete", shortDesc: "Premium decorative patterns" },
  { id: 5, icon: FiWind, title: "Broom Finishing", slug: "broom-finishing", shortDesc: "Functional textured surfaces" },
  { id: 6, icon: FiBox, title: "Epoxy Concrete", slug: "epoxy-concrete", shortDesc: "Industrial-strength flooring" },
];

const aboutLinks = [
  { id: 1, icon: FiTarget, title: "Our Mission", slug: "mission", shortDesc: "Our purpose and goals" },
  { id: 2, icon: FiEye, title: "Our Vision", slug: "vision", shortDesc: "Where we're heading" },
  { id: 3, icon: FiUsers, title: "Our Team", slug: "team", shortDesc: "Meet our experts" },
];

const industriesLinks = [
  { id: 1, icon: FiBriefcase, title: "Commercial", slug: "commercial", shortDesc: "Business & industrial projects" },
  { id: 2, icon: FiHome, title: "Residential", slug: "residential", shortDesc: "Home improvement solutions" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about", hasDropdown: true, dropdownType: "about" },
  { name: "Services", href: "#services", hasDropdown: true, dropdownType: "services" },
  { name: "Industries", href: "/industries", hasDropdown: true, dropdownType: "industries" },
  { name: "FAQs", href: "/faqs" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = navLinks.map((link) => link.href.substring(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const getDropdownItems = (type) => {
    switch (type) {
      case "services": return services;
      case "about": return aboutLinks;
      case "industries": return industriesLinks;
      default: return [];
    }
  };

  const getDropdownPath = (type, slug) => {
    switch (type) {
      case "services": return `/services/${slug}`;
      case "about": return `/about/${slug}`;
      case "industries": return `/industries/${slug}`;
      default: return "/";
    }
  };

  const renderDropdown = (type) => {
    const items = getDropdownItems(type);
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
        className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl shadow-[#036bc2]/10 border border-gray-100 overflow-hidden z-50"
      >
        <div className="p-3">
          <div className="grid gap-1">
            {items.map((item) => {
              const ItemIcon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={getDropdownPath(type, item.slug)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-[#036bc2]/5 hover:to-[#3fc5ff]/5 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <ItemIcon className="w-5 h-5 text-[#036bc2]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#036bc2] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">{item.shortDesc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      {/* Top Bar */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`hidden lg:block bg-gradient-to-r from-[#036bc2] via-[#043488] to-[#036bc2] text-white py-2 transition-all duration-300 ${
          isScrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6 text-sm">
            <a href="tel:+14031234567" className="flex items-center gap-2 hover:text-[#3fc5ff] transition-colors">
              <FiPhone className="text-[#3fc5ff]" />
              <span>(403) 123-4567</span>
            </a>
            <a href="mailto:info@linoconcrete.ca" className="flex items-center gap-2 hover:text-[#3fc5ff] transition-colors">
              <FiMail className="text-[#3fc5ff]" />
              <span>info@linoconcrete.ca</span>
            </a>
            <div className="flex items-center gap-2">
              <FiMapPin className="text-[#3fc5ff]" />
              <span>Calgary, Alberta</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[#3fc5ff]">Follow Us:</span>
            <div className="flex gap-3">
              {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#3fc5ff] hover:scale-110 transition-all duration-300"
                >
                  <Icon size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-lg shadow-lg shadow-[#036bc2]/10"
            : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="relative z-10 flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative">
                <div className="w-14 h-14 rounded-xl overflow-hidden shadow-lg shadow-[#036bc2]/20">
                  <Image src="/images/lino-concrete-logo.jpeg" alt="Lino Concrete Logo" width={56} height={56} className="object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-br from-[#3fc5ff] to-[#036bc2] rounded-full animate-pulse" />
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold gradient-text">LINO CONCRETE</h1>
                <p className="text-xs text-gray-500 tracking-widest">EXCELLENCE IN CONCRETE</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center" ref={dropdownRef}>
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="relative flex items-center"
                  onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.dropdownType)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {link.hasDropdown ? (
                    <div className="flex items-center h-full">
                      <Link
                        href={link.href}
                        className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 group flex items-center gap-1 whitespace-nowrap ${
                          activeSection === link.href.substring(1) ? "text-[#036bc2]" : "text-gray-700 hover:text-[#036bc2]"
                        }`}
                      >
                        {link.name}
                        <FiChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openDropdown === link.dropdownType ? "rotate-180" : ""}`} />
                        <span
                          className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#036bc2] to-[#3fc5ff] transition-all duration-300 ${
                            openDropdown === link.dropdownType ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </Link>
                      <AnimatePresence>{openDropdown === link.dropdownType && renderDropdown(link.dropdownType)}</AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 group flex items-center whitespace-nowrap ${
                        activeSection === link.href.substring(1) ? "text-[#036bc2]" : "text-gray-700 hover:text-[#036bc2]"
                      }`}
                    >
                      {link.name}
                      <span
                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#036bc2] to-[#3fc5ff] transition-all duration-300 ${
                          activeSection === link.href.substring(1) ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <motion.a href="#contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary flex items-center gap-2 text-sm">
                <span>Get Free Quote</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative z-[100] w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-gray-700 hover:bg-[#036bc2] hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu - Full Screen Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] lg:hidden"
            />

            {/* Full Screen Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-white z-[95] lg:hidden overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg">
                    <Image src="/images/lino-concrete-logo.jpeg" alt="Lino Concrete" width={48} height={48} className="object-cover" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold gradient-text">LINO CONCRETE</h2>
                    <p className="text-xs text-gray-500">Menu</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-12 h-12 rounded-full bg-gray-100 hover:bg-[#036bc2] hover:text-white text-gray-700 flex items-center justify-center transition-colors"
                >
                  <FiX className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="p-6">
                <nav className="space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index }}
                    >
                      {link.hasDropdown ? (
                        <div className="border-b border-gray-100">
                          <button
                            onClick={() => setMobileAccordion(mobileAccordion === link.dropdownType ? null : link.dropdownType)}
                            className="w-full flex items-center justify-between py-4 text-lg font-semibold text-gray-900 hover:text-[#036bc2] transition-colors"
                          >
                            <span>{link.name}</span>
                            <FiChevronDown
                              className={`w-5 h-5 text-[#036bc2] transition-transform duration-300 ${
                                mobileAccordion === link.dropdownType ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {mobileAccordion === link.dropdownType && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="pb-4 space-y-1">
                                  {getDropdownItems(link.dropdownType).map((item) => {
                                    const ItemIcon = item.icon;
                                    return (
                                      <Link
                                        key={item.id}
                                        href={getDropdownPath(link.dropdownType, item.slug)}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors group"
                                      >
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 flex items-center justify-center">
                                          <ItemIcon className="w-5 h-5 text-[#036bc2]" />
                                        </div>
                                        <div>
                                          <span className="text-sm font-semibold text-gray-900 group-hover:text-[#036bc2]">{item.title}</span>
                                          <p className="text-xs text-gray-500">{item.shortDesc}</p>
                                        </div>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-4 text-lg font-semibold text-gray-900 hover:text-[#036bc2] transition-colors border-b border-gray-100"
                        >
                          {link.name}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </nav>

                {/* CTA Button */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8">
                  <a
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
                  >
                    <span>Get Free Quote</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </motion.div>

                {/* Contact Info */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 space-y-4">
                  <a href="tel:+14031234567" className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-[#036bc2] flex items-center justify-center">
                      <FiPhone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Call us</p>
                      <p className="font-semibold text-gray-900">(403) 123-4567</p>
                    </div>
                  </a>
                  <a href="mailto:info@linoconcrete.ca" className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-[#036bc2] flex items-center justify-center">
                      <FiMail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email us</p>
                      <p className="font-semibold text-gray-900">info@linoconcrete.ca</p>
                    </div>
                  </a>
                </motion.div>

                {/* Social Links */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-8 pt-6 border-t border-gray-100">
                  <p className="text-sm font-semibold text-gray-900 mb-4">Follow Us</p>
                  <div className="flex gap-3">
                    {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, index) => (
                      <a
                        key={index}
                        href="#"
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#036bc2] to-[#043488] flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg"
                      >
                        <Icon size={18} />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
