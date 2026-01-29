"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VyralMark from "./VyralMark";
import ScrollReveal from "./ScrollReveal";

export default function CTASection() {
  const [formState, setFormState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Something went wrong");
      }

      setFormState("success");
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (err) {
      setFormState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to send. Please try again."
      );
    }
  };

  return (
    <section className="relative bg-vyral-gray py-24 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <VyralMark />
        </ScrollReveal>

        {/* Headlines */}
        <ScrollReveal delay={0.1} className="mt-16 md:mt-20 text-center">
          <h2 className="font-clash font-bold text-display">
            virality is free CAC at scale.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-6 text-center">
          <h3 className="font-clash font-bold text-heading text-vyral-black/80">
            you can either rent attention or own it through engineered content.
          </h3>
        </ScrollReveal>

        {/* Contact Form */}
        <ScrollReveal delay={0.3} className="mt-16 md:mt-20">
          <AnimatePresence mode="wait">
            {formState === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    delay: 0.2,
                  }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-vyral-blue/10 flex items-center justify-center"
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                  >
                    <motion.path
                      d="M8 16L14 22L24 10"
                      stroke="#2b5cff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    />
                  </svg>
                </motion.div>
                <h3 className="font-clash font-bold text-2xl md:text-3xl">
                  We&apos;ll be in touch!
                </h3>
                <p className="mt-3 font-inter text-vyral-black/60">
                  Our team will reach out shortly.
                </p>
                <motion.button
                  onClick={() => setFormState("idle")}
                  className="mt-8 font-inter text-sm text-vyral-blue hover:text-vyral-blue/80 transition-colors underline underline-offset-4"
                  whileHover={{ scale: 1.02 }}
                >
                  Send another message
                </motion.button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-black/5"
              >
                <h4 className="font-clash font-bold text-xl md:text-2xl mb-8">
                  Let&apos;s make your product go viral
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-inter text-sm font-medium text-vyral-black/60 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-inter text-sm font-medium text-vyral-black/60 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="company"
                    className="block font-inter text-sm font-medium text-vyral-black/60 mb-2"
                  >
                    Company / Website
                  </label>
                  <input
                    id="company"
                    type="text"
                    className="form-input"
                    placeholder="Your company or website URL"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                  />
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block font-inter text-sm font-medium text-vyral-black/60 mb-2"
                  >
                    Tell us about your product
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="form-input resize-none"
                    placeholder="What does your product do? Who's your target audience?"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                {formState === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-red-500 text-sm font-inter"
                  >
                    {errorMessage}
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="mt-8 w-full py-4 bg-vyral-black text-white font-clash font-semibold text-lg rounded-xl transition-all hover:bg-vyral-black/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {formState === "submitting" ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Sending...
                    </span>
                  ) : (
                    "Get in touch"
                  )}
                </motion.button>

                <p className="mt-4 text-center text-sm font-inter text-vyral-black/40">
                  or email us directly at{" "}
                  <a
                    href="mailto:team@vyral-labs.com"
                    className="text-vyral-blue hover:text-vyral-blue/80 transition-colors underline underline-offset-4"
                  >
                    team@vyral-labs.com
                  </a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </ScrollReveal>

        {/* Thank you text at bottom */}
        <ScrollReveal delay={0.4} className="mt-20 md:mt-28">
          <div className="text-center overflow-hidden">
            <h2
              className="thank-you-text text-[clamp(4rem,15vw,12rem)] leading-[0.85] select-none"
              aria-hidden="true"
            >
              thank you
            </h2>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
