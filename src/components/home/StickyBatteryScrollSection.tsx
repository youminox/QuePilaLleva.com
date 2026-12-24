"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "⚡",
    title: "VOLTAJE EXACTO",
    doodle: "squiggle",
    text: "1.2V NiMH, 1.5V alcalina/Li-ion, 1.55V óxido de plata o 3.0V litio: te indicamos cuándo un tensiómetro o cerradura inteligente exige 1.5V constantes para no marcar batería baja.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🛡️",
    title: "CERO SULFATACIÓN",
    doodle: "zigzag",
    text: "Protege tus relojes suizos, llaves de automóvil, calibres digitales y mandos caros eligiendo químicas selladas y libres de fugas corrosivas de hidróxido potásico.",
  },
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "📏",
    title: "MEDIDA AL MILÍMETRO",
    doodle: "heart",
    text: "CR2032 (3.2 mm), CR2025 (2.5 mm) y CR2016 (1.6 mm) miden igual de ancho (20 mm) pero tienen distinto grosor y capacidad. Jamás fuerces una tapa ni pierdas contacto.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🔁",
    title: "EQUIVALENCIA REAL",
    doodle: "cross",
    text: "Traducimos al instante entre IEC 60086, ANSI y códigos de relojería (LR44 = AG13 = A76, mejorable a SR44 / 357; SR626SW = 377) para comprar sin errores en Amazon.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#2C1D14" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#2C1D14" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#2C1D14" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#2C1D14" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyBatteryScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-8);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      // Smooth sine sway between -12deg and +12deg as user scrolls past the 4 cards
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 11);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="por-que-importa"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#faf3ec] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind the sticky battery cell (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
            diseñada para elegir bien a la primera
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
            4 Reglas que Salvan tus Dispositivos
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards (1 & 3) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#eac2a2] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(44,29,20,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#2c1d14]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Animated Battery Cell (Desktop sticky) */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="190"
                  height="310"
                  viewBox="0 0 190 310"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(44,29,20,0.22)]"
                >
                  <defs>
                    <linearGradient id="stickyCopper" x1="35" y1="30" x2="155" y2="30" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#9C572C" />
                      <stop offset="35%" stopColor="#EAA976" />
                      <stop offset="60%" stopColor="#F8D8BA" />
                      <stop offset="100%" stopColor="#8A4A23" />
                    </linearGradient>
                    <linearGradient id="stickyDark" x1="35" y1="120" x2="155" y2="120" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1E130D" />
                      <stop offset="40%" stopColor="#4C3528" />
                      <stop offset="100%" stopColor="#1B100A" />
                    </linearGradient>
                  </defs>
                  <rect x="74" y="10" width="42" height="18" rx="6" fill="#D9CFC7" />
                  <path d="M38 40C38 31 45 25 54 25H136C145 25 152 31 152 40V116H38V40Z" fill="url(#stickyCopper)" />
                  <path d="M38 116H152V274C152 283 145 290 136 290H54C45 290 38 283 38 274V116Z" fill="url(#stickyDark)" />
                  <rect x="38" y="112" width="114" height="7" fill="#F8D8BA" />
                  <text x="95" y="84" textAnchor="middle" fill="#2C1D14" fontFamily="sans-serif" fontSize="18" fontWeight="900">
                    + 1.5V
                  </text>
                  <text x="95" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="22" fontWeight="900">
                    quepilalleva
                  </text>
                  <text x="95" y="204" textAnchor="middle" fill="#EAC2A2" fontFamily="monospace" fontSize="11" fontWeight="700">
                    VERIFICADO · 0% FUGAS
                  </text>
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#2c1d14]">
                precisión técnica real
              </p>
            </div>
          </div>

          {/* Right Alternating Cards (2 & 4) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#eac2a2] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(44,29,20,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#2c1d14]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
