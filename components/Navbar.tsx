"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(async (data) => {
      if (data.loggedIn) {
        const prof = await fetch(`/api/steam/profile?steamId=${data.steamId}`).then(r => r.json());
        setUser(prof);
      }
    });
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0e17]/90 backdrop-blur border-b border-[#d4af37]/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-bold text-[#f5f0e6]">
          CS<span className="text-[#d4af37]">Open</span>
        </Link>
        <div className="hidden md:flex gap-8 text-sm text-[#c9c2b0]">
          <Link href="/cases" className="hover:text-[#d4af37]">Cases</Link>
          <Link href="/battles" className="hover:text-[#d4af37]">Battles</Link>
          <Link href="/coinflip" className="hover:text-[#d4af37]">Coinflip</Link>
          <Link href="/inventory" className="hover:text-[#d4af37]">Inventory</Link>
        </div>
        {user ? (
          <div className="flex items-center gap-3 text-sm">
            <span className="text-[#d4af37]">${(10).toFixed(2)}</span>
            {user.avatar && <img src={user.avatar} className="w-8 h-8 rounded-full" />}
            <span>{user.name}</span>
          </div>
        ) : (
          <Link href="/api/auth/steam" className="px-4 py-2 border border-[#d4af37] text-[#d4af37] rounded-full text-sm hover:bg-[#d4af37] hover:text-[#0a0e17]">
            Login with Steam
          </Link>
        )}
      </div>
    </nav>
  );
}
