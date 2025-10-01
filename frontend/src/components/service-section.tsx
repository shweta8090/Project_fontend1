"use client"

import { Code2, Wrench, Settings, Cpu, Globe } from "lucide-react"
import ServiceCard from "@/components/service-card"
import { motion, Variants } from "framer-motion"

const containerVariants: Variants = {
  hidden: {opacity: 0},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

export default function ServicesPage() {
  return (
    <section className="mx-auto w-full bg-gradient-to-tr from-slate-900 via-indigo-900 to-fuchsia-900 px-24 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1 className="mb-6 text-3xl font-bold text-white">Our Services</h1>
        <p className="mb-12 max-w-2xl text-slate-400">
          QuantumCore LLP helps businesses grow digitally with adaptive, secure,
          and scalable solutions. Explore our core services designed for modern
          enterprises.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants}>
          <ServiceCard
            title="Website Development"
            desc="Modern, responsive, and scalable websites tailored to your business goals."
            icon={<Code2 className="h-5 w-5" />}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ServiceCard
            title="Technical Consulting"
            desc="Expert guidance to optimize technology, improve efficiency, and drive innovation."
            icon={<Cpu className="h-5 w-5" />}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ServiceCard
            title="Software Maintenance & Support"
            desc="Keep your applications secure, reliable, and up-to-date with ongoing support."
            icon={<Wrench className="h-5 w-5" />}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ServiceCard
            title="Basic Automation Services"
            desc="Automate repetitive workflows to save time and boost productivity."
            icon={<Settings className="h-5 w-5" />}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ServiceCard
            title="Digital Presence Setup"
            desc="Enhance your visibility with complete branding, social media, and SEO solutions."
            icon={<Globe className="h-5 w-5" />}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
