"use client";

import ServicesSection from "@/components/service-section";
import CareersSection from "@/components/careers-section";
import ImageCarousel from "@/components/image-carousel";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main>
      <section className="relative w-full bg-gradient-to-br from-slate-900 via-indigo-900 to-fuchsia-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-48 text-center flex flex-col justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
            }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-fuchsia-500 to-indigo-400 bg-clip-text text-transparent">
                Welcome to
              </span>
              <br />
              QuantumCore Infotech LLP 🚀
            </h1>
          </motion.div>

          <p className="mt-6 max-w-2xl text-lg md:text-xl text-slate-300">
            At QuantumCore Infotech LLP, we craft smart, scalable digital
            solutions that empower modern businesses. From websites to
            automation and tech consulting – we blend precision with innovation
            to drive real results.
          </p>

          <div className="mt-8 flex gap-4">
            <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.8 }}>
              <a
                href="/services"
                className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 px-6 py-3 font-medium text-white shadow-lg hover:opacity-90 transition mr-3"
              >
                Explore Services
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.8 }}>
              <a
                href="/contact"
                className="rounded-xl border border-fuchsia-500 px-6 py-3 font-medium text-fuchsia-300 hover:bg-fuchsia-800/30 transition"
              >
                Get In Touch
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rest of Page */}

      <ImageCarousel />

      <ServicesSection />

      <CareersSection />
    </main>
  );
}
