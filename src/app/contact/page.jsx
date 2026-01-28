"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    const token = await grecaptcha.execute(
      process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
      { action: "submit" }
    );

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, token }),
    });

    if (res.ok) {
      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } else {
      alert("Spam detected or error occurred.");
    }
  };

  return (
    <>
      <script
        src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
      ></script>

      {/* Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <motion.form
          onSubmit={submitHandler}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full max-w-md space-y-5 rounded-2xl bg-black/40 dark:bg-white/40 backdrop-blur-xl border border-white/10 p-8 shadow-xl"
        >
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-white text-center"
          >
            Contact Me
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-sm text-gray-900 text-center"
          >
            Let’s build something amazing together 🚀
          </motion.p>

          {/* Name */}
          <motion.input
            whileFocus={{ scale: 1.02 }}
            required
            placeholder="Your Name"
            className="w-full rounded-lg bg-black/40 border border-white/10 p-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          {/* Email */}
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="email"
            required
            placeholder="Your Email"
            className="w-full rounded-lg bg-black/40 border border-white/10 p-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          {/* Message */}
          <motion.textarea
            whileFocus={{ scale: 1.02 }}
            required
            placeholder="Your Message"
            rows={4}
            className="w-full rounded-lg bg-black/40 border border-white/10 p-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </section>
    </>
  );
}

