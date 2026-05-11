import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({ name: "", email: "", projectType: "Software Development", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setForm({ name: "", email: "", projectType: "3D Modeling", message: "" });
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="relative w-full max-w-lg bg-[#111113] border border-[#2d3139]/40 rounded-[32px] p-6 md:p-8 overflow-hidden shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-all p-2 bg-[#1a1c20] hover:bg-[#252830] rounded-full cursor-pointer"
            >
              <X size={18} />
            </button>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-8"
              >
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={36} className="animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-wider text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400 text-sm max-w-xs mb-8">
                  Thank you for reaching out! Teja will review your details and get back to you shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="rounded-full uppercase tracking-widest font-medium text-white px-8 py-3 text-xs cursor-pointer hover:scale-105 active:scale-95 transition-all"
                  style={{
                    background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
                    boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1",
                  }}
                >
                  Close Window
                </button>
              </motion.div>
            ) : (
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-1">
                  Get In Touch
                </h3>
                <p className="text-[#96a2b0] text-sm mb-6">
                  Drop me a message — I&apos;ll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-medium mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Sarah Connor"
                      className="w-full bg-[#18181b] border border-[#2d3139]/50 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7621B0] transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-medium mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. sarah@example.com"
                      className="w-full bg-[#18181b] border border-[#2d3139]/50 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7621B0] transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-medium mb-1.5">
                      Project Category
                    </label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full bg-[#18181b] border border-[#2d3139]/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#4DA8FF] transition-all text-sm"
                    >
                      <option value="Software Development">Software Development</option>
                      <option value="Java / Spring Boot">Java / Spring Boot</option>
                      <option value="Full Stack Development">Full Stack Development</option>
                      <option value="AI / ML Integration">AI / ML Integration</option>
                      <option value="Cloud & DevOps">Cloud & DevOps</option>
                      <option value="Job Opportunity">Job Opportunity</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-medium mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your vision, budget, or timeline..."
                      className="w-full bg-[#18181b] border border-[#2d3139]/50 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7621B0] transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full uppercase tracking-widest font-medium text-white px-8 py-3.5 mt-2 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer text-xs sm:text-sm"
                    style={{
                      background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
                      boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1",
                      outline: "2px solid white",
                      outlineOffset: "-3px",
                    }}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
