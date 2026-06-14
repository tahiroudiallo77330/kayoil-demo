"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";

export function KayoilHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { setOpen, count: itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-[#f0f0f0] border-b border-[#e5e5e5]">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-black text-[#1a1a1a] text-xl uppercase tracking-tight">
          Kay&apos;Oil
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {([["Accueil", "/"], ["Kay'Oil", "/collections"], ["Mon Histoire", "/la-maison"]] as [string, string][]).map(([label, href]) => (
            <Link key={href} href={href}
              className="text-sm font-semibold uppercase tracking-widest text-[#1a1a1a] hover:text-[#6b6b6b] transition-colors">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => setOpen(true)} className="relative p-2" aria-label="Panier">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#f0c417] text-[#1a1a1a] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen
              ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            }
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#f0f0f0] border-t border-[#e5e5e5] px-6 py-6 flex flex-col gap-6">
          {([["Accueil", "/"], ["Kay'Oil", "/collections"], ["Mon Histoire", "/la-maison"]] as [string, string][]).map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)}
              className="text-sm font-bold uppercase tracking-widest text-[#1a1a1a]">
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
