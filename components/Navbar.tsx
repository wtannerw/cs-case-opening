"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/cases", label: "Cases" },
    { href: "/battles", label: "Battles" },
    { href: "/coinflip", label: "Coinflip" },
    { href: "/jackpot", label: "Jackpot" },
    { href: "/inventory", label: "Inventory" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-cs-darker/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-cs-accent">CS</span>Open
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-cs-accent transition"
              >
                {link.label}
              </Link>
            ))}
            <button className="px-4 py-2 bg-cs-accent text-cs-darker font-semibold rounded-lg hover:bg-white transition">
              Login with Steam
            </button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden py-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-gray-300 hover:text-cs-accent"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/api/auth/steam"
              className="w-full mt-2 px-4 py-2 bg-cs-accent text-cs-darker font-semibold rounded-lg text-center block"
            >
              Login with Steam
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
