"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiX, FiSend } from "react-icons/fi";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");

  const phoneNumber = "14031234567"; // Replace with actual WhatsApp number
  const defaultMessage = "Hi! I'm interested in your concrete services. Can you help me?";

  useEffect(() => {
    // Show button after a delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = () => {
    const text = message || defaultMessage;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setIsOpen(false);
    setMessage("");
  };

  const quickMessages = [
    "I need a quote for my driveway",
    "Interested in stamped concrete",
    "Looking for epoxy flooring",
    "Need concrete repair services",
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-50">
          {/* Chat Widget */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="absolute bottom-20 right-0 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl shadow-gray-200 border border-gray-100 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-[#25D366] to-[#128C7E] p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <FaWhatsapp className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-bold">Lino Concrete</h3>
                        <p className="text-sm text-white/80 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                          Usually replies instantly
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Chat Body */}
                <div className="p-4 bg-[#e5ddd5] min-h-[200px]">
                  {/* Welcome Message */}
                  <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[80%] mb-4">
                    <p className="text-gray-700 text-sm">
                      Hi there! 👋
                      <br />
                      <br />
                      Thanks for reaching out to Lino Concrete. How can we help
                      you today?
                    </p>
                    <span className="text-xs text-gray-400 mt-1 block text-right">
                      Just now
                    </span>
                  </div>

                  {/* Quick Replies */}
                  <div className="space-y-2">
                    <p className="text-xs text-gray-500 mb-2">Quick replies:</p>
                    {quickMessages.map((msg, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setMessage(msg);
                        }}
                        className="block w-full text-left px-3 py-2 rounded-xl bg-white/80 text-sm text-gray-700 hover:bg-white transition-colors shadow-sm"
                      >
                        {msg}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-gray-100">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-grow px-4 py-3 rounded-full bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleSendMessage();
                        }
                      }}
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleSendMessage}
                      className="w-12 h-12 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/30"
                    >
                      <FiSend className="w-5 h-5" />
                    </motion.button>
                  </div>
                  <p className="text-xs text-gray-400 text-center mt-2">
                    Powered by WhatsApp
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Button */}
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-16 h-16 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-[#25D366]/40 flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiX className="w-7 h-7" />
                </motion.div>
              ) : (
                <motion.div
                  key="whatsapp"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaWhatsapp className="w-8 h-8" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pulse Ring */}
            {!isOpen && (
              <>
                <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
                <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse opacity-20" />
              </>
            )}

            {/* Notification Badge */}
            {!isOpen && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold"
              >
                1
              </motion.span>
            )}
          </motion.button>

          {/* Tooltip */}
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-5 right-20 bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium text-gray-700 whitespace-nowrap hidden sm:block"
            >
              Need help? Chat with us!
              <div className="absolute top-1/2 -right-2 -translate-y-1/2 border-8 border-transparent border-l-white" />
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
