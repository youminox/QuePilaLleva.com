import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de QuePilaLleva.com, nuestra misión técnica y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#2c1d14] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eac2a2]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#3d2b20]">
              Fundador, propietario legal y director editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita la titularidad transparente del sitio conforme a las directrices de calidad E-E-A-T de Google, Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#2c1d14] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3d2b20]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y creé <strong>{SITE_DOMAIN}</strong> con un objetivo muy concreto y práctico: ayudarte a resolver en segundos una duda cotidiana que suele terminar en compras equivocadas, pilas que no encajan por décimas de milímetro o dispositivos arruinados por sulfatación.
            </p>
            <p className="text-[15px] leading-relaxed text-[#3d2b20]">
              Cuando se agota la pila de una llave inteligente de coche, un Apple AirTag, un reloj de pulsera, una báscula digital, un glucómetro, un calibre o un mando de garaje, casi nunca resulta evidente qué código IEC equivale al de otro fabricante ni cuándo conviene elegir litio de 3V, óxido de plata de 1.55V, NiMH recargable o Li-ion regulado a 1.5V. Por eso construimos un buscador interactivo, una base de datos verificada de equivalencias y comparativas honestas de modelos reales disponibles en Amazon España y Amazon USA/Latinoamérica.
            </p>
            <p className="text-[15px] leading-relaxed text-[#3d2b20]">
              Puedes conocer más sobre mi trabajo digital, proyectos editoriales y trayectoria en mi sitio web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#c87d4b] underline decoration-[#c87d4b]/60 underline-offset-4 hover:text-[#2c1d14]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#2c1d14]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3d2b20]">
              Además de dirigir medios especializados de utilidad práctica para lectores hispanohablantes, respaldo mi actividad con experiencia directa en emprendimiento, comercio electrónico y gestión empresarial en proyectos propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf3ec] p-5">
                <p className="font-display text-lg font-black text-[#2c1d14]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#594133]">
                  Proyecto especializado en comercio electrónico, posicionamiento de marca y operación directa al consumidor.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf3ec] p-5">
                <p className="font-display text-lg font-black text-[#2c1d14]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#594133]">
                  Iniciativa comercial orientada a experiencia de compra digital, catálogo curado y crecimiento orgánico.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf3ec] p-5">
                <p className="font-display text-lg font-black text-[#2c1d14]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#594133]">
                  Respaldo empresarial enfocado en estándares operativos, abastecimiento y calidad de servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#2c1d14] p-7 sm:p-9 text-[#faf3ec] space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Contacto Directo y Responsabilidad Editorial
            </h2>
            <p className="text-sm leading-relaxed text-[#e6d4c3]">
              Si tienes dudas sobre la equivalencia de una pila, detectas algún dato técnico que podamos actualizar o deseas comunicarte directamente conmigo sobre cualquier aspecto editorial o legal de <strong>{SITE_DOMAIN}</strong>, puedes escribirme a:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#eac2a2] px-6 py-3 text-sm font-black text-[#2c1d14] hover:bg-white transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
