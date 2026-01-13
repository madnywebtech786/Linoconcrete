"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FiMapPin, FiCheck, FiArrowRight, FiPhone } from "react-icons/fi";

const areas = [
  {
    name: "Central Calgary",
    code: "CC",
    color: "#036bc2",
    neighborhoods: ["Downtown", "Beltline", "Mission", "Inglewood", "Kensington", "Bridgeland"],
  },
  {
    name: "Northwest",
    code: "NW",
    color: "#3fc5ff",
    neighborhoods: ["Varsity", "Dalhousie", "Edgemont", "Tuscany", "Rocky Ridge", "Royal Oak"],
  },
  {
    name: "Northeast",
    code: "NE",
    color: "#043488",
    neighborhoods: ["Skyview Ranch", "Saddleridge", "Taradale", "Falconridge", "Marlborough", "Temple"],
  },
  {
    name: "Southwest",
    code: "SW",
    color: "#036bc2",
    neighborhoods: ["Mount Royal", "Altadore", "Marda Loop", "Bankview", "Killarney", "Springbank"],
  },
  {
    name: "Southeast",
    code: "SE",
    color: "#3fc5ff",
    neighborhoods: ["Mahogany", "Auburn Bay", "Cranston", "McKenzie Towne", "Douglasdale", "New Brighton"],
  },
];

const surroundingAreas = ["Airdrie", "Cochrane", "Okotoks", "Chestermere", "Strathmore", "High River"];

export default function WorkingAreas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeArea, setActiveArea] = useState(0);

  // Auto-switch between areas every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveArea((prev) => (prev + 1) % areas.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="areas"
      className="py-24 relative overflow-hidden bg-[#0a1628]"
      ref={ref}
    >
      {/* Futuristic Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(3, 107, 194, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(3, 107, 194, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#036bc2]/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#3fc5ff]/20 rounded-full blur-[100px]" />

        {/* Animated Lines */}
        <svg className="absolute inset-0 w-full h-full">
          <motion.line
            x1="0%"
            y1="20%"
            x2="100%"
            y2="80%"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.line
            x1="100%"
            y1="30%"
            x2="0%"
            y2="70%"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#036bc2" />
              <stop offset="100%" stopColor="#3fc5ff" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#036bc2]/20 border border-[#036bc2]/30 text-[#3fc5ff] text-sm font-medium mb-6 backdrop-blur-sm">
            <FiMapPin className="w-4 h-4" />
            Service Coverage
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Serving All of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#036bc2] to-[#3fc5ff]">
              Calgary
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Professional concrete services delivered across the entire Calgary metropolitan area.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left - Interactive Map Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Central Hub */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] flex items-center justify-center shadow-2xl shadow-[#036bc2]/50"
                >
                  <div className="text-center text-white">
                    <FiMapPin className="w-8 h-8 mx-auto mb-1" />
                    <div className="text-xs font-bold">CALGARY</div>
                  </div>
                </motion.div>
              </div>

              {/* Orbiting Rings */}
              <div className="absolute inset-0">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-8 border border-[#036bc2]/20 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-[#3fc5ff]/10 rounded-full"
                />
              </div>

              {/* Area Nodes */}
              {areas.map((area, index) => {
                const angle = (360 / areas.length) * index - 90;
                const radius = 45; // percentage
                const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
                const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

                return (
                  <motion.button
                    key={index}
                    onClick={() => setActiveArea(index)}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.2 }}
                    className={`absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      activeArea === index
                        ? "bg-gradient-to-br from-[#036bc2] to-[#3fc5ff] shadow-lg shadow-[#036bc2]/50"
                        : "bg-white/10 backdrop-blur-sm border border-white/20 hover:border-[#3fc5ff]"
                    }`}
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <span className={`text-lg font-black ${activeArea === index ? "text-white" : "text-white/70"}`}>
                      {area.code}
                    </span>
                  </motion.button>
                );
              })}

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {areas.map((_, index) => {
                  const angle = (360 / areas.length) * index - 90;
                  const radius = 45;
                  const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
                  const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

                  return (
                    <motion.line
                      key={index}
                      x1="50%"
                      y1="50%"
                      x2={`${x}%`}
                      y2={`${y}%`}
                      stroke={activeArea === index ? "#3fc5ff" : "#036bc2"}
                      strokeWidth={activeArea === index ? 2 : 1}
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: activeArea === index ? 0.8 : 0.2 } : {}}
                      transition={{ duration: 0.3 }}
                    />
                  );
                })}
              </svg>
            </div>
          </motion.div>

          {/* Right - Area Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5"
          >
            {/* Active Area Card */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 mb-6">
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-black text-xl"
                  style={{ background: `linear-gradient(135deg, ${areas[activeArea].color}, #3fc5ff)` }}
                >
                  {areas[activeArea].code}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{areas[activeArea].name}</h3>
                  <p className="text-gray-400 text-sm">{areas[activeArea].neighborhoods.length} Neighborhoods</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {areas[activeArea].neighborhoods.map((neighborhood, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-2 text-gray-300"
                  >
                    <FiCheck className="w-4 h-4 text-[#3fc5ff] flex-shrink-0" />
                    <span className="text-sm">{neighborhood}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Area Selector Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {areas.map((area, index) => (
                <button
                  key={index}
                  onClick={() => setActiveArea(index)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeArea === index
                      ? "bg-gradient-to-r from-[#036bc2] to-[#3fc5ff] text-white shadow-lg shadow-[#036bc2]/30"
                      : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
                  }`}
                >
                  {area.name}
                </button>
              ))}
            </div>

            {/* Surrounding Areas */}
            <div className="bg-gradient-to-br from-[#036bc2]/20 to-[#3fc5ff]/10 backdrop-blur-sm border border-[#036bc2]/30 rounded-2xl p-6 mb-6">
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#3fc5ff] animate-pulse" />
                Surrounding Areas
              </h4>
              <div className="flex flex-wrap gap-2">
                {surroundingAreas.map((area, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-sm border border-white/10"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#036bc2] to-[#3fc5ff] text-white font-bold rounded-xl hover:shadow-xl hover:shadow-[#036bc2]/30 transition-all"
              >
                Check Your Area
                <FiArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:+14031234567"
                className="flex items-center justify-center gap-2 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
              >
                <FiPhone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "5", label: "Calgary Zones", suffix: "" },
            { value: "30", label: "Neighborhoods", suffix: "+" },
            { value: "50", label: "Service Radius", suffix: "km" },
            { value: "100", label: "Coverage", suffix: "%" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#036bc2] to-[#3fc5ff]">
                {stat.value}
                <span className="text-2xl">{stat.suffix}</span>
              </div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
