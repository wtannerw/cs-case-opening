"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface User {
  loggedIn: boolean;
  steamId?: string;
  name?: string;
  avatar?: string;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(async (data) => {
        if (data.loggedIn && data.steamId) {
          const prof = await fetch(`/api/steam/profile?steamId=${data.steamId}`).then((r) => r.json());
          setUser({ loggedIn: true, ...prof });
          // Demo balance
          const saved = localStorage.getItem("cs-balance");
          setBalance(saved ? parseFloat(saved) : 10.0);
        } else {
          setUser({ loggedIn: false });
        }
      })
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
    <nav className="sticky top-0 z-50 bg-[#07070c]/90 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tight">
          <span className="text-[#00ff9d]">CS</span>Open
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-gray-300 hover:text-white transition">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {user?.loggedIn ? (
            <>
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full text-sm">
                <span className="text-[#00ff9d] font-semibold">${balance.toFixed(2)}</span>
                <button className="text-xs bg-[#00ff9d] text-black px-2 py-0.5 rounded-full font-bold">+ TOP UP</button>
              </div>
              <div className="flex items-center gap-2">
                {user.avatar && (
                  <img src={user.avatar} alt="" className="w-8 h-8 rounded-full border border-white/20" />
                )}
                <span className="text-sm font-medium hidden sm:block">{user.name}</span>
                <button onClick={logout} className="text-xs text-red-400 hover:text-red-300 ml-1">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              href="/api/auth/steam"
              className="px-4 py-2 bg-[#1b2838] hover:bg-[#2a475e] text-white text-sm font-medium rounded-lg flex items-center gap-2"
            >
              Login with Steam
            </Link>
          )}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-3 space-y-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block py-2 text-gray-300" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
