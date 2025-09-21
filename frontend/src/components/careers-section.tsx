// src/app/careers/page.tsx

import Link from 'next/link'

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
  ]

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Careers Opportunity</h1>
      <p className="mt-4 text-slate-600">
        Kickstart your journey and grow with us at QuantumCore Infotech LLP!
      </p>

      <div className="mt-10 space-y-8">
        {jobs.map((job) => (
          <div
            key={job.role}
            className="rounded-2xl border border-slate-200 p-6 shadow-soft hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                {job.role}
              </h2>
              <span className="text-sm text-indigo-600 drop-shadow-sm">
                {job.duration}
              </span>
            </div>
            <p className="mt-3 text-slate-600">{job.description}</p>
            <div className="mt-4 space-y-1 text-sm text-slate-700">
              <p><span className="font-medium">Type:</span> {job.type}</p>
              <p><span className="font-medium">Perks:</span> {job.perks}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Common section */}
      <div className="mt-16 text-center">
        <h3 className="text-xl font-semibold text-slate-900">How to Apply?</h3>
        <p className="mt-2 text-slate-600">
          Interested candidates can send their CV to{" "}
          <span className="font-semibold text-indigo-600">
            quantumcoreinfotech@gmail.com
          </span>
        </p>
        <Link
          href="https://mail.google.com/mail/?view=cm&fs=1&to=quantumcoreinfotech.com"
          className="mt-6 inline-block rounded-2xl bg-indigo-600 px-6 py-3 text-white font-medium shadow-soft hover:bg-indigo-700 transition"
        >
          Send CV
        </Link>
      </div>
    </section>
  )
}
