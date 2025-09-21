'use client'
import { motion } from 'framer-motion'
import Container from './container'
import Link from 'next/link'


export default function Hero() {
return (
<section className="relative overflow-hidden">
<div className="absolute inset-0 -z-10 bg-brand-gradient opacity-10" />
<Container className="py-20">
<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
<span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">QuantumCore LLP</span>
<h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
Digital solutions that <span className="bg-brand-gradient bg-clip-text text-transparent">adapt and scale</span>
</h1>
<p className="mt-3 text-lg text-slate-600">
We help startups and enterprises ship reliable products across web, cloud, mobile, and AI.
</p>
<div className="mt-6 flex items-center justify-center gap-3">
<Link href="/services" className="rounded-2xl bg-brand-gradient px-5 py-2.5 font-medium text-white shadow-soft">Explore services</Link>
<Link href="/contact" className="rounded-2xl border border-slate-300 px-5 py-2.5 font-medium">Get a quote</Link>
</div>
</motion.div>
</Container>
</section>
)
}