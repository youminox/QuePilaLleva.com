import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos códigos IEC 60086, equivalencias de pilas entre fabricantes y comparativas independientes de baterías y cargadores en QuePilaLleva.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#2c1d14] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eac2a2]">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
            Sobre Nosotros y Cómo Evaluamos Cada Pila
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3d2b20]">
            {SITE_DOMAIN} es una publicación independiente en español propiedad de <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}), dedicada a eliminar las compras erróneas de pilas, baterías domésticas, cargadores y comprobadores.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5 text-[15px] leading-relaxed text-[#3d2b20]">
          <h2 className="font-display text-2xl font-black text-[#2c1d14]">
            Nuestro Proceso Técnico en 4 Pasos
          </h2>
          <ol className="list-decimal space-y-3 pl-5">
            <li>
              <strong>Verificación de norma IEC 60086 y ANSI:</strong> Contrastamos el código exacto del dispositivo frente a las hojas técnicas oficiales de fabricantes como Panasonic, Duracell, Energizer, Varta, Renata, Murata y Maxell, comprobando diámetro y grosor en décimas de milímetro.
            </li>
            <li>
              <strong>Análisis de química y voltaje bajo carga:</strong> Diferenciamos con rigor entre 1.2V NiMH, 1.5V alcalina/litio/Li-ion regulada, 1.55V óxido de plata (SW vs W), 1.45V zinc-aire y 3.0V litio moneda, indicando cuándo una sustitución provoca falsos avisos de batería baja o sulfatación.
            </li>
            <li>
              <strong>Evaluación independiente de productos reales en Amazon:</strong> Analizamos especificaciones verificables, curvas de descarga, autodescarga anual, ciclos reales de recarga, protección infantil (Bitrex) y relación coste por hora de uso en Amazon España y Amazon USA/Latinoamérica.
            </li>
            <li>
              <strong>Actualización transparente:</strong> Ningún fabricante paga por aparecer primero en nuestros rankings. Si detectas una nueva revisión de hardware de un reloj, llave o sensor, escríbenos a{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#2c1d14] underline">
                {LEGAL_OWNER.email}
              </a>
              .
            </li>
          </ol>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/carlos-eden-lingan-borja/"
              className="rounded-full bg-[#2c1d14] px-5 py-2.5 text-xs font-extrabold text-[#faf3ec]"
            >
              Conocer al Propietario Editorial →
            </Link>
            <Link
              href="/buscador/"
              className="rounded-full border border-[#2c1d14]/20 bg-[#faf3ec] px-5 py-2.5 text-xs font-bold text-[#2c1d14]"
            >
              Probar el Buscador Interactivo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
