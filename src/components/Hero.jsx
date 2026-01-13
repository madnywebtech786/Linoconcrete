"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { FiArrowRight, FiPlay, FiAward, FiUsers, FiCheckCircle } from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    title: "Transform Your Space",
    subtitle: "With Premium Concrete Solutions",
    description:
      "Calgary's trusted concrete experts delivering exceptional craftsmanship for over 26 years. From stunning stamped patios to durable commercial flooring.",
    image: "https://images.unsplash.com/photo-1590496793929-36417d3117de?q=80&w=2070",
    cta: "Explore Our Work",
  },
  {
    id: 2,
    title: "Decorative Excellence",
    subtitle: "Stunning Stamped & Stained Concrete",
    description:
      "Elevate your property with our artistic concrete finishes. Custom patterns, colors, and textures that transform ordinary surfaces into extraordinary features.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070",
    cta: "View Gallery",
  },
  {
    id: 3,
    title: "Industrial Strength",
    subtitle: "Commercial & Residential Epoxy Flooring",
    description:
      "High-performance epoxy solutions for garages, warehouses, and commercial spaces. Durable, beautiful, and built to last.",
    image: "https://images.unsplash.com/photo-1541123603104-512919d6a96c?q=80&w=2070",
    cta: "Get Started",
  },
];

const stats = [
  { icon: FiAward, value: "26+", label: "Years Experience" },
  { icon: FiUsers, value: "2500+", label: "Happy Clients" },
  { icon: FiCheckCircle, value: "3000+", label: "Projects Done" },
];

export default function Hero() {
  return (
    <section id="home" className="relative">
      {/* Main Slider */}
      <div className="relative h-[90vh] min-h-[800px] max-h-[900px]">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          speed={1000}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          loop={true}
          className="h-full w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-full w-full">
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#043488]/95 via-[#036bc2]/80 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
                  <div className="max-w-2xl text-white">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                      <span className="w-2 h-2 rounded-full bg-[#3fc5ff] animate-pulse" />
                      <span className="text-sm font-medium">
                        Calgary&apos;s Premier Concrete Experts
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-2">
                      {slide.title}
                    </h2>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-[#3fc5ff] mb-6">
                      {slide.subtitle}
                    </h3>

                    {/* Description */}
                    <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
                      {slide.description}
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-4">
                      <a
                        href="#contact"
                        className="btn-primary flex items-center gap-2 text-base"
                      >
                        <span>Get Free Quote</span>
                        <FiArrowRight />
                      </a>
                      <a
                        href="#services"
                        className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300"
                      >
                        <FiPlay className="text-[#3fc5ff]" />
                        <span>{slide.cta}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 right-0 w-1/3 h-full hidden lg:block">
                  <div className="absolute bottom-20 right-20 w-64 h-64 border-2 border-white/10 rounded-3xl transform rotate-12" />
                  <div className="absolute bottom-32 right-32 w-48 h-48 border-2 border-[#3fc5ff]/20 rounded-3xl transform -rotate-6" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Stats Bar */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 z-10"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-white rounded-t-3xl shadow-2xl shadow-[#036bc2]/20 px-8 py-6">
              <div className="grid grid-cols-3 gap-8">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 justify-center"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#036bc2]/10 to-[#3fc5ff]/10 flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-[#036bc2]" />
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-bold gradient-text">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-500">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
