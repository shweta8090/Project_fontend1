import ServicesSection from "@/components/service-section"
import CareersSection from "@/components/careers-section"


export default function HomePage() {
  return (
    <main>
    <section className="mx-auto max-w-7xl px-4 py-16 text-center">
      <h1 className="text-4xl font-bold text-slate-900">
       <span>Welcome to<br/> QuantumCore Infotech LLP 🚀</span> 
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        At QuantumCore Infotech LLP,we craft smart,scalable digital solutions that empower modern
        businesses.From websites to automation and tech consulting - We blend precision with innovation to drive
        real results.
      </p>
    </section>
       <ServicesSection />
       <CareersSection/>
    </main>
  )
}
