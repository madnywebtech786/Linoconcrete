"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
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
  const [submitError, setSubmitError] = useState(null);

  // files state holds objects: { id, file, previewUrl }
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState(""); // for invalid file messages
  const fileInputRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);

  useEffect(() => {
    // cleanup on unmount: revoke object URLs
    return () => {
      files.forEach((f) => {
        if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
      });
    };
  }, [files]);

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

  // Helper: allow only images and PDFs
  function isValidFileType(file) {
    if (!file) return false;
    const t = (file.type || "").toLowerCase();
    if (t.startsWith("image/") || t === "application/pdf") return true;
    // fallback: check extension if file.type empty
    const name = (file.name || "").toLowerCase();
    if (/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(name)) return true;
    if (name.endsWith(".pdf")) return true;
    return false;
  }

  const normalizeAndAddFiles = (incomingFiles) => {
    if (!incomingFiles || incomingFiles.length === 0) return;

    const invalidFiles = [];
    const normalized = [];

    Array.from(incomingFiles).forEach((file, idx) => {
      if (!isValidFileType(file)) {
        invalidFiles.push(file.name || "Unknown file");
        return;
      }
      normalized.push({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 9)}_${file.name}`,
        file,
        previewUrl: file.type?.startsWith?.("image/") ? URL.createObjectURL(file) : null,
      });
    });

    if (invalidFiles.length) {
      setFileError(`Invalid file type: ${invalidFiles.join(", ")} — only images and PDFs allowed.`);
      // clear this message after a short period
      setTimeout(() => setFileError(""), 5000);
    }

    if (normalized.length) {
      setFiles((prev) => [...prev, ...normalized]);
    }
  };

  const handleFileChange = (e) => {
    const incoming = Array.from(e.target.files || []);
    if (!incoming.length) return;
    normalizeAndAddFiles(incoming);

    // reset input so same file can be selected again if needed
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (id) => {
    setFiles((prev) => {
      const toRemove = prev.find((p) => p.id === id);
      if (toRemove?.previewUrl) URL.revokeObjectURL(toRemove.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  // Drag & drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    const dtFiles = e.dataTransfer?.files;
    if (dtFiles && dtFiles.length) {
      normalizeAndAddFiles(Array.from(dtFiles));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      // Build FormData
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append("service", formData.service);
      payload.append("message", formData.message || "");

      // Attach files (key = "attachments")
      files.forEach((f) => {
        payload.append("attachments", f.file);
      });

      const res = await fetch("/api/contact", {
        method: "POST",
        // IMPORTANT: do not set Content-Type; the browser will set it with the boundary
        body: payload,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to send message");
      }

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
        // revoke previews and clear file state
        files.forEach((f) => {
          if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
        });
        setFiles([]);
      }, 5000);
    } catch (err) {
      console.error("Submit error:", err);
      setSubmitError(err.message || "Unexpected error");
      setIsSubmitting(false);
    }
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

                  {/* File attachments with drag & drop */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Attach files (images / PDF)
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-input"
                      accept="image/*,application/pdf"
                    />

                    <label
                      htmlFor="file-input"
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 border-dashed cursor-pointer select-none ${
                        isDragActive ? "border-[#036bc2] bg-[#f0fbff]" : "border-gray-200 bg-gray-50"
                      }`}
                    >
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-sm">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Click to add files or drag & drop here
                      </div>
                      <p className="text-xs text-gray-500">Allowed: images (jpg, png, gif, webp, svg) and PDFs.</p>
                    </label>

                    {/* File error */}
                    {fileError && (
                      <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-100 p-2 rounded-md">
                        {fileError}
                      </div>
                    )}

                    {/* Previews */}
                    {files.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-3">
                        {files.map((f) => (
                          <div key={f.id} className="relative w-24 h-24 rounded-md overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center">
                            {f.previewUrl ? (
                              <img src={f.previewUrl} alt={f.file.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="p-2 text-xs text-gray-700 text-center">
                                <div className="font-semibold truncate w-20" title={f.file.name}>{f.file.name}</div>
                                <div className="text-[10px] text-gray-500">{Math.round(f.file.size / 1024)} KB</div>
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => removeFile(f.id)}
                              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center text-xs text-red-600"
                              aria-label={`Remove ${f.file.name}`}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Error message */}
                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-600 bg-red-50 border border-red-100 p-3 rounded-md"
                    >
                      {submitError}
                    </motion.div>
                  )}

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
