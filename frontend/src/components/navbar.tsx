"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/training", label: "Training" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact us" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-7">

        <Link href="/" className="flex items-center gap-3">
          <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-fuchsia-600 shadow-md shadow-fuchsia-800/40 flex items-center justify-center">
            <Image
              src="/quantumcore.jpg"
              alt="QuantumCore LLP Logo"
              width={50}
              height={50}
              className="object-cover"
            />
          </div>
          <span className="font-semibold text-white leading-tight">
            QuantumCore <br /> Infotech LLP
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "relative text-md font-bold text-slate-300 transition-colors hover:text-fuchsia-400",
                pathname === l.href && "text-fuchsia-400"
              )}
            >
              {l.label}
              {/* Animated underline */}
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-fuchsia-500 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Call-to-Action */}
        <Link
          href="/contact"
          className="rounded-2xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-4 py-2 text-white shadow-lg shadow-fuchsia-600/40 hover:opacity-90 transition"
        >
          Get In Touch
        </Link>
      </div>
    </header>
  );
}
