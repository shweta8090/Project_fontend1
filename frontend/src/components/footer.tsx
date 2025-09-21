import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'





export default function Footer() {
return (
<footer className="mt-24 border-t border-slate-200">
<div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
<div>
<div className="mb-3 inline-block h-8 w-8 rounded-xl bg-brand-gradient" />
<p className="text-sm text-slate-600">© {new Date().getFullYear()} QuantumCore LLP</p>
</div>
<div>
<h4 className="mb-2 font-semibold">What we do</h4>
<ul className="space-y-1 text-sm text-slate-600">
<li><Link href="/services">Services</Link></li>
<li><Link href="/industries">Industries</Link></li>
</ul>
</div>
<div>
<h4 className="mb-2 font-semibold">Company</h4>
<ul className="space-y-1 text-sm text-slate-600">
<li><Link href="/about">About</Link></li>
<li><Link href="/careers">Careers</Link></li>
<li><Link href="/faq">FAQ</Link></li>
</ul>
</div>
<div>
<h4 className="mb-2 font-semibold">Connect</h4>
<p className="text-sm text-slate-600">quantumcoreinfotech@gmail.com</p>
<p className="text-sm text-slate-600">+91-00000 00000</p>

<div className="mt-3 flex space-x-4 text-xl">
            <Link href="https://facebook.com" target="_blank" aria-label="Facebook">
              <FaFacebookF className="text-blue-600 hover:opacity-80 transition" />
            </Link>
            <Link href="https://www.instagram.com/quantumcoreinfotechllp" target="_blank" aria-label="Instagram">
              <FaInstagram className="text-pink-500 hover:opacity-80 transition" />
            </Link>
            <Link href="https://www.linkedin.com/company/quantumcore-infotech-llp" target="_blank" aria-label="LinkedIn">
              <FaLinkedinIn className="text-blue-700 hover:opacity-80 transition" />
            </Link>
            <Link href="https://twitter.com" target="_blank" aria-label="Twitter">
              <FaTwitter className="text-sky-500 hover:opacity-80 transition" />
            </Link>
          </div>
</div>
</div>
</footer>
)
}