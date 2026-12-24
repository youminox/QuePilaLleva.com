"use client";

import Link from "next/link";
import { scrollToFinder } from "@/lib/chat-constants";

export default function HeroJunoStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Top oversized lowercase brand wordmark inspired by Juno */}
        <div className="text-center">
          <p className="font-display text-4xl font-black tracking-[-0.05em] text-[#2c1d14] lowercase sm:text-6xl">
            quepilalleva
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#594133]">
            Guía Técnica en Español · Equivalencias IEC &amp; Comparativas Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition: White Ring + Tilted Battery Cell + 3 Floating Cream Badges (Left) | Stacked Two-Tone Display Headline + CTA (Right) */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow (top-left) */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-6">
              <p className="font-script-note text-xl font-bold leading-none text-[#2c1d14] sm:text-2xl">
                Código real.
                <br />
                Medida al milímetro.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#2c1d14]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted Copper-Top Cylindrical AA + CR2032 Silver Coin Cell */}
              <div className="juno-cell-float relative z-10 flex items-center justify-center">
                <svg
                  width="240"
                  height="310"
                  viewBox="0 0 240 310"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D de pila cilíndrica cobre-top AA y pila de botón CR2032 de litio"
                  className="drop-shadow-[0_24px_30px_rgba(44,29,20,0.28)]"
                >
                  <defs>
                    <linearGradient id="copperCap" x1="65" y1="45" x2="175" y2="45" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#9C572C" />
                      <stop offset="32%" stopColor="#E6A673" />
                      <stop offset="55%" stopColor="#F8D2AE" />
                      <stop offset="85%" stopColor="#B86B38" />
                      <stop offset="100%" stopColor="#7A401E" />
                    </linearGradient>
                    <linearGradient id="espressoBody" x1="65" y1="120" x2="175" y2="120" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1D120C" />
                      <stop offset="30%" stopColor="#463125" />
                      <stop offset="55%" stopColor="#5C4233" />
                      <stop offset="85%" stopColor="#261810" />
                      <stop offset="100%" stopColor="#160D08" />
                    </linearGradient>
                    <linearGradient id="coinSilver" x1="138" y1="185" x2="225" y2="270" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="45%" stopColor="#E5DDD6" />
                      <stop offset="78%" stopColor="#B8ACA2" />
                      <stop offset="100%" stopColor="#8E8177" />
                    </linearGradient>
                  </defs>

                  {/* Positive Terminal Nub */}
                  <rect x="100" y="18" width="40" height="18" rx="6" fill="url(#coinSilver)" />
                  {/* Main Copper Top Collar */}
                  <path d="M68 46C68 38 75 32 84 32H156C165 32 172 38 172 46V118H68V46Z" fill="url(#copperCap)" />
                  {/* Subtle Metallic Specular Highlight */}
                  <rect x="86" y="34" width="14" height="238" rx="7" fill="#FFFFFF" opacity="0.14" />
                  {/* Main Espresso Cylindrical Body */}
                  <path d="M68 118H172V264C172 272 165 278 156 278H84C75 278 68 272 68 264V118Z" fill="url(#espressoBody)" />
                  {/* Copper Divider Ring */}
                  <rect x="68" y="114" width="104" height="7" fill="#F5CFA9" opacity="0.9" />
                  {/* Clean Editorial Badge on Cell */}
                  <text
                    x="120"
                    y="92"
                    textAnchor="middle"
                    fill="#2C1D14"
                    fontFamily="sans-serif"
                    fontSize="16"
                    fontWeight="900"
                    letterSpacing="2"
                  >
                    + 1.5V
                  </text>
                  <text
                    x="120"
                    y="174"
                    textAnchor="middle"
                    fill="#FAF3EC"
                    fontFamily="sans-serif"
                    fontSize="26"
                    fontWeight="900"
                    letterSpacing="-1"
                  >
                    LR6 · AA
                  </text>
                  <text
                    x="120"
                    y="200"
                    textAnchor="middle"
                    fill="#EAC2A2"
                    fontFamily="monospace"
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="1.5"
                  >
                    IEC 60086
                  </text>
                  <rect x="92" y="218" width="56" height="4" rx="2" fill="#EAC2A2" opacity="0.65" />

                  {/* Foreground Silver Lithium Coin Cell CR2032 */}
                  <g transform="translate(128, 178)">
                    <circle cx="50" cy="50" r="46" fill="url(#coinSilver)" stroke="#FFFFFF" strokeWidth="3" />
                    <circle cx="50" cy="50" r="36" fill="none" stroke="#8E8177" strokeWidth="1.5" strokeDasharray="3 3" />
                    <text
                      x="50"
                      y="43"
                      textAnchor="middle"
                      fill="#2C1D14"
                      fontFamily="monospace"
                      fontSize="13"
                      fontWeight="900"
                    >
                      CR2032
                    </text>
                    <text
                      x="50"
                      y="60"
                      textAnchor="middle"
                      fill="#594133"
                      fontFamily="monospace"
                      fontSize="10"
                      fontWeight="700"
                    >
                      + 3V LITIO
                    </text>
                  </g>
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges overlapping the left arc of the white ring */}
              <div className="juno-badge-float-1 absolute -left-2 top-[24%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f7ece4] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#2c1d14] sm:text-xl">
                  1.5–12V
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#594133]">
                  voltaje real
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[53%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f7ece4] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#2c1d14] sm:text-xl">
                  36+
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#594133]">
                  códigos IEC
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f7ece4] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#2c1d14] sm:text-xl">
                  0%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#594133]">
                  error medida
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Copy + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(44,29,20,0.08)]">
                LA PILA
              </span>
              <span className="block text-[#2c1d14]">EXACTA PARA</span>
              <span className="block text-[#2c1d14]">TU EQUIPO</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#3d2b20] sm:text-lg">
              Identifica al instante qué pila lleva tu llave de coche, reloj, mando a distancia, AirTag, báscula o calculadora. Verifica equivalencias reales entre Duracell, Energizer, Panasonic, Varta y Renata antes de comprar.
            </p>

            {/* Hand-drawn white wavy underline inspired by Juno */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToFinder({ tab: "devices" })}
                className="inline-flex items-center gap-3 rounded-full bg-[#2c1d14] px-6 py-3.5 text-sm font-extrabold text-[#faf3ec] shadow-lg hover:bg-[#432d20] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eac2a2] text-xs font-black text-[#2c1d14]">
                  →
                </span>
                <span>Buscar qué pila lleva</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToFinder({ tab: "equivalences" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#f7ece4] px-5 py-3.5 text-sm font-extrabold text-[#2c1d14] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Tabla de Equivalencias</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#4f392c]">
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {imagesCount} comparativas visuales Amazon
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno-inspired Pill Navigation Strip inside Hero */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#2c1d14]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#buscador-pilas"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              Buscador
            </a>
            <a
              href="#por-que-importa"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              Claves Técnicas
            </a>
            <a
              href="#formatos-pilas"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              Formatos
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/buscador/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f7ece4] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#2c1d14] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c1d14] text-xs text-[#faf3ec]">
              →
            </span>
            <span>Abrir Buscador Completo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
