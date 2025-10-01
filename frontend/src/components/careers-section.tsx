// src/app/careers/page.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CareersPage() {
  const jobs = [
    {
      role: "Design Intern",
      duration: "3 months",
      type: "Unpaid (Remote)",
      perks: "Internship Certification, Performance-based LOR",
      description:
        "Work with our design team to create UI/UX designs, branding assets, social media graphics, and more.",
    },
    {
      role: "Web Developer Intern",
      duration: "3 months",
      type: "Unpaid (Remote)",
      perks: "Internship Certification, Performance-based LOR",
      description:
        "Assist in building responsive websites, collaborate with backend and frontend teams, write clean code.",
    },
    {
      role: "Business Development Intern",
      duration: "3 months",
      type: "Unpaid (Remote)",
      perks: "Internship Certification, Performance-based LOR",
      description:
        "Support outreach, strategy planning, market research, client communications.",
    },
    {
      role: "Content Writer Intern",
      duration: "3 months",
      type: "Unpaid (Remote)",
      perks: "Internship Certification, Performance-based LOR",
      description:
        "Write blog posts, case studies, website copy, social media content, aided by marketing team.",
    },
  ];

  return (
    <section className="mx-auto w-full px-24 py-16 bg-gradient-to-br from-slate-900 via-indigo-900 to-fuchsia-900">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-white text-center"
      >
        Careers Opportunity
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-4 text-slate-200 text-center"
      >
        Kickstart your journey and grow with us at QuantumCore Infotech LLP!
      </motion.p>

      {/* Jobs Grid */}
      <div className="mt-10 space-y-8">
        {jobs.map((job, index) => (
          <motion.div
            key={job.role}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-slate-700 bg-slate-900  p-6 shadow-md hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">{job.role}</h2>
              <span className="text-sm text-fuchsia-400 drop-shadow-sm">
                {job.duration}
              </span>
            </div>
            <p className="mt-3 text-slate-300">{job.description}</p>
            <div className="mt-4 space-y-1 text-sm text-slate-400">
              <p>
                <span className="font-medium text-white">Type:</span> {job.type}
              </p>
              <p>
                <span className="font-medium text-white">Perks:</span>{" "}
                {job.perks}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Common Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <h3 className="text-xl font-semibold text-white">How to Apply?</h3>
        <p className="mt-2 text-slate-300">
          Interested candidates can send their CV to{" "}
          <span className="font-semibold text-fuchsia-400">
            quantumcoreinfotech@gmail.com
          </span>
        </p>
        <Link
          href="https://mail.google.com/mail/?view=cm&fs=1&to=quantumcoreinfotech.com"
          className="mt-6 inline-block rounded-2xl bg-fuchsia-600 px-6 py-3 text-white font-medium shadow-md hover:bg-fuchsia-700 transition"
        >
          Send CV
        </Link>
      </motion.div>
    </section>
  );
}
