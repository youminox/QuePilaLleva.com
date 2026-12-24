"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qpll-region-change", onChange);
    return () => window.removeEventListener("qpll-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#2c1d14]/10 bg-[#faf3ec]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2c1d14] text-xs font-black text-[#eac2a2] shadow-sm transition-transform group-hover:scale-105">
            ⚡
          </span>
          <span className="font-display text-xl font-black tracking-tight text-[#2c1d14] lowercase">
            quepilalleva<span className="text-[#c87d4b]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/buscador/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#2c1d14] hover:bg-[#eac2a2]/45 transition-colors"
          >
            Buscador y Equivalencias
          </Link>
          <Link
            href="/categoria/pilas-alcalinas-litio/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#594133] hover:bg-[#eac2a2]/45 hover:text-[#2c1d14] transition-colors"
          >
            Alcalinas y Litio
          </Link>
          <Link
            href="/categoria/pilas-recargables/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#594133] hover:bg-[#eac2a2]/45 hover:text-[#2c1d14] transition-colors"
          >
            Recargables
          </Link>
          <Link
            href="/categoria/pilas-de-boton/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#594133] hover:bg-[#eac2a2]/45 hover:text-[#2c1d14] transition-colors"
          >
            Botón CR/LR
          </Link>
          <Link
            href="/categoria/cargadores-de-pilas/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#594133] hover:bg-[#eac2a2]/45 hover:text-[#2c1d14] transition-colors"
          >
            Cargadores
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#594133] hover:bg-[#eac2a2]/45 hover:text-[#2c1d14] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#2c1d14]/15 bg-[#f7ece4] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#2c1d14] text-[#faf3ec]"
                  : "text-[#594133] hover:text-[#2c1d14]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#2c1d14] text-[#faf3ec]"
                  : "text-[#594133] hover:text-[#2c1d14]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#2c1d14] px-4 py-2 text-xs font-extrabold text-[#faf3ec] hover:bg-[#432d20] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2c1d14]/15 bg-white text-sm font-bold text-[#2c1d14] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#2c1d14]/10 bg-[#faf3ec] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#2c1d14]">
            <Link href="/buscador/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#eac2a2]/50 px-3.5 py-2.5">
              🔍 Buscador de Pilas y Equivalencias
            </Link>
            <Link href="/categoria/pilas-alcalinas-litio/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⚡ Alcalinas y Litio Desechables
            </Link>
            <Link href="/categoria/pilas-recargables/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ♻️ Recargables NiMH y Li-ion 1.5V
            </Link>
            <Link href="/categoria/pilas-de-boton/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🪙 Pilas de Botón CR2032 / LR44
            </Link>
            <Link href="/categoria/pilas-relojes-audifonos/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⌚ Relojes y Audífonos
            </Link>
            <Link href="/categoria/cargadores-de-pilas/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🔌 Cargadores Inteligentes
            </Link>
            <Link href="/categoria/comprobadores-organizadores/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📊 Comprobadores y Organizadores
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
