"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<{ loggedIn: boolean; steamId?: string } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then(setUser)
      .catch(() => setUser({ loggedIn: false }));
  }, []);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser({ loggedIn: false });
    window.location.href = "/";
  };

  const links = [
    { href: "/cases", label: "Cases" },
    { href: "/battles", label: "Battles" },
    { href: "/coinflip", label: "Coinflip" },
    { href: "/jackpot", label: "Jackpot" },
    { href: "/inventory", label: "Inventory" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-cs-darker/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-cs-accent">CS</span>Open
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-gray-300 hover:text-cs-accent transition text-sm">
                {link.label}
              </Link>
            ))}
            {user?.loggedIn ? (
              <div className="flex items-center gap-3 ml-4">
                <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded">
                  ID …{user.steamId?.slice(-6)}
                </span>
                <button onClick={logout} className="px-3 py-1.5 border border-red-500/40 text-red-400 rounded text-sm hover:bg-red-500/10">
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/api/auth/steam"
                className="px-4 py-2 bg-[#1b2838] hover:bg-[#2a475e] text-white font-medium rounded-lg transition text-sm flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
                Login with Steam
              </Link>
            )}
          </div>

          <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden py-4 space-y-3 border-t border-white/10">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="block py-2 text-gray-300" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            {user?.loggedIn ? (
              <button onClick={logout} className="w-full text-left py-2 text-red-400">Logout</button>
            ) : (
              <Link href="/api/auth/steam" className="block py-2 text-cs-accent font-medium" onClick={() => setOpen(false)}>
                Login with Steam
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
