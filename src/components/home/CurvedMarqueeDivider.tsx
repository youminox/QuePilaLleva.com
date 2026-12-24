const TICKER_ITEMS = [
  "CR2032 LITIO 3V (20×3.2 mm)",
  "PANASONIC ENELOOP PRO 2500 mAh",
  "DURACELL OPTIMUM AA / AAA",
  "ENERGIZER ULTIMATE LITHIUM -40°C",
  "LR44 = AG13 = A76 ↔ SR44 (357)",
  "SR626SW (377) RELOJERÍA SUIZA",
  "XTAR 1.5V LI-ION VOLTAJE CONSTANTE",
  "CARGADOR PANASONIC BQ-CC55",
  "A23 12V MANDOS DE GARAJE",
  "AIRTAG SIN RECUBRIMIENTO AMARGO",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#faf3ec]">
      {/* Top copper extension smoothly arched by the dark espresso ribbon */}
      <div className="h-8 bg-[#eac2a2]" aria-hidden="true" />

      {/* Arched Espresso Ribbon inspired by Juno's curved marquee divider */}
      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#2c1d14] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#faf3ec] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#eac2a2]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Handwritten annotation + curved arrow pointing downward */}
      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#2c1d14] sm:text-3xl">
          por qué acertar con la química y el código lo cambia todo
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#2c1d14]"
          aria-hidden="true"
        >
          <path
            d="M16 4C14 12 18 19 16 27M16 27L10 21M16 27L22 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
