'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import Image from 'next/image'



const links = [
{ href: '/', label: 'Home' },
{ href: '/services', label: 'Services' },
{ href: '/industries', label: 'Industries' },
{ href: '/about', label: 'About' },
{ href: '/careers', label: 'Careers' },
{ href: '/faq', label: 'FAQ' },
{ href: '/contact', label: 'Contact us' }
]


export default function Navbar() {
const pathname = usePathname()
return (
<header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/75 backdrop-blur">
<div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
<Link href="/" className="flex items-center gap-2">
<span className="inline-block h-8 w-8 rounded-xl bg-brand-gradient" />
 <div className="h-15 w-15 overflow-hidden rounded-full border-2 border-brand-600 shadow-soft flex items-center justify-center">
            <Image
              src="/quantumcore.jpg" // place your logo in public/logo.png
              alt="QuantumCore LLP Logo"
              width={70}
              height={50}
              className="object-cover"
            />
          </div>
<span className="font-semibold">QuantumCore<br></br> Infotech LLP</span>
</Link>
<nav className="hidden gap-8 md:flex">
{links.map(l => (
<Link
key={l.href}
href={l.href}
className={cn('text-sm font-medium hover:text-brand-600',
pathname === l.href && 'text-brand-600')}
>
{l.label}
</Link>
))}
</nav>
<Link href="/contact" className="rounded-2xl bg-brand-gradient px-4 py-2 text-white shadow-soft">Get in touch</Link>
</div>
</header>
)
}