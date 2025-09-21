import { Code2, Wrench, Settings, Cpu, Globe } from "lucide-react"
import ServiceCard from "@/components/service-card"

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Our Services</h1>
      <p className="mb-12 max-w-2xl text-slate-600">
        QuantumCore LLP helps businesses grow digitally with adaptive, secure,
        and scalable solutions. Explore our core services designed for modern
        enterprises.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <ServiceCard
          title="Website Development"
          desc="Modern, responsive, and scalable websites tailored to your business goals."
          icon={<Code2 className="h-5 w-5" />}
        />
        <ServiceCard
          title="Technical Consulting"
          desc="Expert guidance to optimize technology, improve efficiency, and drive innovation."
          icon={<Cpu className="h-5 w-5" />}
        />
        <ServiceCard
          title="Software Maintenance & Support"
          desc="Keep your applications secure, reliable, and up-to-date with ongoing support."
          icon={<Wrench className="h-5 w-5" />}
        />
        <ServiceCard
          title="Basic Automation Services"
          desc="Automate repetitive workflows to save time and boost productivity."
          icon={<Settings className="h-5 w-5" />}
        />
        <ServiceCard
          title="Digital Presence Setup"
          desc="Enhance your visibility with complete branding, social media, and SEO solutions."
          icon={<Globe className="h-5 w-5" />}
        />
      </div>
    </section>
  )
}
