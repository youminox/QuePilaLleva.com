import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description:
    "Condiciones de uso del contenido técnico, buscador de equivalencias y enlaces comerciales de QuePilaLleva.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-display text-3xl font-black text-[#2c1d14] sm:text-5xl">
          Términos y Condiciones
        </h1>
        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#3d2b20]">
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong>, titularidad de <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address} · {LEGAL_OWNER.email}), implica la aceptación de los presentes términos.
          </p>
          <h2 className="font-display text-xl font-black text-[#2c1d14] pt-2">
            1. Uso Informativo y Verificación Física
          </h2>
          <p>
            Las tablas de equivalencias, buscador por marca/modelo y guías de {SITE_DOMAIN} tienen finalidad informativa y orientativa. Dado que un mismo fabricante puede lanzar distintas revisiones de hardware bajo un nombre comercial similar, el usuario debe verificar siempre el código grabado en la pila original o en el manual del aparato antes de instalar un reemplazo.
          </p>
          <h2 className="font-display text-xl font-black text-[#2c1d14] pt-2">
            2. Seguridad Eléctrica
          </h2>
          <p>
            Nunca intentes recargar pilas no recargables, nunca expongas celdas de litio al fuego ni dejes pilas de botón al alcance de niños pequeños o mascotas. {SITE_DOMAIN} no se hace responsable de manipulaciones inadecuadas o daños derivados de no respetar las advertencias del fabricante del dispositivo.
          </p>
          <h2 className="font-display text-xl font-black text-[#2c1d14] pt-2">
            3. Propiedad Intelectual
          </h2>
          <p>
            Los textos, tablas estructuradas, diseño y código de {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas de pilas y dispositivos mencionadas (Duracell, Energizer, Panasonic, Varta, Renata, Murata, Casio, Apple, etc.) pertenecen a sus respectivos propietarios y se citan exclusivamente con fines descriptivos y de compatibilidad.
          </p>
        </div>
      </div>
    </section>
  );
}
