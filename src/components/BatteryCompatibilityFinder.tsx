"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  DEVICE_BATTERY_DB,
  DEVICE_CATEGORIES,
  EQUIVALENCE_DB,
  type DeviceBatteryEntry,
} from "@/lib/battery-finder-data";
import AmazonButton from "@/components/AmazonButton";
import { openChat, PREFILL_FINDER_EVENT } from "@/lib/chat-constants";

interface FinderProps {
  publishedSlugs?: string[];
  initialTab?: "devices" | "equivalences";
}

export default function BatteryCompatibilityFinder({
  publishedSlugs = [],
  initialTab = "devices",
}: FinderProps) {
  const [tab, setTab] = useState<"devices" | "equivalences">(initialTab);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Todas");
  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{ query?: string; category?: string; tab?: "devices" | "equivalences" }>
      ).detail;
      if (detail?.tab) setTab(detail.tab);
      if (detail?.category) setCategory(detail.category);
      if (typeof detail?.query === "string") setQuery(detail.query);
    };
    window.addEventListener(PREFILL_FINDER_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_FINDER_EVENT, onPrefill);
  }, []);

  const filteredDevices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEVICE_BATTERY_DB.filter((item) => {
      if (category !== "Todas" && item.category !== category) return false;
      if (!q) return true;
      const hay = `${item.brand} ${item.model} ${item.batteryCode} ${item.chemistry} ${item.category} ${item.criticalNote}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  const filteredEquivalences = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EQUIVALENCE_DB.filter((row) => {
      if (!q) return true;
      const hay = `${row.iec} ${row.ansi} ${row.commonAlias} ${row.duracell} ${row.energizer} ${row.varta} ${row.renata} ${row.murataMaxell} ${row.chemistry} ${row.voltage}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <section id="buscador-pilas" className="scroll-mt-20 py-14 sm:py-20">
      <div className="wrap">
        <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
              herramienta gratuita verificada
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
              Buscador de Pilas y Conversor de Equivalencias
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#594133]">
              Busca por marca, modelo de aparato (llave de coche, reloj Casio, AirTag, báscula, calculadora, termómetro) o introduce cualquier código grabado en tu pila agotada para ver sus equivalentes oficiales entre fabricantes.
            </p>
          </div>

          <div
            className="inline-flex rounded-full border border-[#2c1d14]/15 bg-[#f7ece4] p-1 self-start"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "devices"}
              onClick={() => setTab("devices")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === "devices"
                  ? "bg-[#2c1d14] text-[#faf3ec]"
                  : "text-[#594133] hover:text-[#2c1d14]"
              }`}
            >
              🔍 Por Dispositivo ({DEVICE_BATTERY_DB.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "equivalences"}
              onClick={() => setTab("equivalences")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === "equivalences"
                  ? "bg-[#2c1d14] text-[#faf3ec]"
                  : "text-[#594133] hover:text-[#2c1d14]"
              }`}
            >
              🔁 Equivalencias IEC ({EQUIVALENCE_DB.length})
            </button>
          </div>
        </div>

        <div className="mt-7 rounded-[2rem] border border-[#e6d4c3] bg-white p-5 sm:p-7 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  tab === "devices"
                    ? "Escribe un dispositivo, marca o código: ej. AirTag, Casio F-91W, Volkswagen, báscula Xiaomi, Mitutoyo..."
                    : "Escribe un código de pila: ej. CR2032, LR44, AG13, 377, SR626SW, A23, 357, LR41..."
                }
                className="w-full rounded-full border border-[#e6d4c3] bg-[#faf3ec] px-5 py-3.5 text-sm font-medium text-[#2c1d14] placeholder:text-[#7c6050] outline-none focus:border-[#2c1d14] focus:bg-white transition-colors"
              />
            </div>
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("Todas");
                }}
                className="rounded-full border border-[#e6d4c3] px-5 py-3 text-xs font-bold text-[#594133] hover:border-[#2c1d14] hover:text-[#2c1d14] cursor-pointer"
              >
                Limpiar filtro
              </button>
            )}
          </div>

          {tab === "devices" && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Todas", ...DEVICE_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    category === cat
                      ? "bg-[#2c1d14] text-[#faf3ec]"
                      : "bg-[#f7ece4] text-[#594133] hover:bg-[#eac2a2]/60 hover:text-[#2c1d14]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {tab === "devices" ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredDevices.slice(0, 12).map((item: DeviceBatteryEntry) => {
                const hasGuide = Boolean(item.guideSlug && publishedSet.has(item.guideSlug));
                return (
                  <div
                    key={item.id}
                    className="qpll-card flex flex-col justify-between rounded-3xl border border-[#e6d4c3] bg-[#faf3ec]/55 p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#eac2a2]/65 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#2c1d14]">
                          {item.category}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#8c5e42]">
                          {item.voltage}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-base font-black text-[#2c1d14]">
                        {item.brand}
                      </h3>
                      <p className="text-xs font-medium text-[#594133]">{item.model}</p>

                      <div className="mt-3.5 rounded-2xl border border-[#2c1d14]/10 bg-white p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7c6050]">
                          Pila Exacta Verificada
                        </span>
                        <p className="mt-0.5 font-mono text-sm font-black text-[#2c1d14]">
                          {item.batteryCode}
                        </p>
                        <p className="mt-1 text-[11px] text-[#594133]">
                          {item.quantity} · {item.chemistry} · {item.dimensionsMm}
                        </p>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#4f392c]">
                        {item.criticalNote}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-[#e6d4c3]/70">
                      <AmazonButton
                        queryES={item.queryES}
                        queryUS={item.queryUS}
                        label="Comprar compatible"
                        compact
                      />
                      {hasGuide && item.guideSlug && (
                        <Link
                          href={`/${item.guideSlug}/`}
                          className="rounded-full border border-[#2c1d14]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#2c1d14] hover:border-[#2c1d14]"
                        >
                          Ver guía →
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
              {filteredDevices.length === 0 && (
                <div className="col-span-full rounded-3xl bg-[#faf3ec] p-8 text-center">
                  <p className="font-display text-lg font-bold text-[#2c1d14]">
                    ¿No aparece tu modelo exacto en el listado rápido?
                  </p>
                  <p className="mt-1 text-xs text-[#594133]">
                    Pregunta directamente a nuestro asesor técnico con la marca y referencia impresa en la tapa o batería antigua.
                  </p>
                  <button
                    type="button"
                    onClick={() => openChat(`¿Qué pila lleva exactamente ${query || "mi dispositivo"}?`)}
                    className="mt-4 rounded-full bg-[#2c1d14] px-5 py-2.5 text-xs font-extrabold text-[#faf3ec] cursor-pointer"
                  >
                    Preguntar al Asesor Técnico →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div id="equivalencias" className="mt-6 qpll-table-wrap">
              <table className="qpll-table">
                <thead>
                  <tr>
                    <th>Código IEC</th>
                    <th>Equivalencias Comerciales</th>
                    <th>Duracell / Energizer / Varta</th>
                    <th>Renata / Murata</th>
                    <th>Química y Medidas</th>
                    <th>Advertencia y Compra</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEquivalences.map((row) => (
                    <tr key={row.iec}>
                      <td>
                        <span className="font-mono text-sm font-black text-[#2c1d14]">
                          {row.iec}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] text-[#7c6050]">
                          ANSI: {row.ansi}
                        </span>
                      </td>
                      <td className="font-mono text-xs font-bold text-[#594133]">
                        {row.commonAlias}
                      </td>
                      <td className="text-xs">
                        <div><strong>D:</strong> {row.duracell}</div>
                        <div><strong>E:</strong> {row.energizer}</div>
                        <div><strong>V:</strong> {row.varta}</div>
                      </td>
                      <td className="text-xs">
                        <div><strong>R:</strong> {row.renata}</div>
                        <div><strong>M:</strong> {row.murataMaxell}</div>
                      </td>
                      <td className="text-xs">
                        <div className="font-bold text-[#2c1d14]">{row.chemistry} ({row.voltage})</div>
                        <div className="font-mono text-[11px] text-[#7c6050]">{row.dimensionsMm}</div>
                        <div className="text-[11px] text-[#594133]">{row.typicalCapacity}</div>
                      </td>
                      <td className="max-w-xs text-xs">
                        <p className="text-[#4f392c] leading-relaxed">{row.interchangeNote}</p>
                        <div className="mt-2">
                          <AmazonButton
                            queryES={row.queryES}
                            queryUS={row.queryUS}
                            label={`Ver ${row.iec}`}
                            compact
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
