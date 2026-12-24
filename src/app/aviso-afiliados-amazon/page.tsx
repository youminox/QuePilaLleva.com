import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description:
    "Información legal y transparencia sobre el Programa de Afiliados de Amazon en QuePilaLleva.com (Amazon España y Amazon USA/Latam).",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-display text-3xl font-black text-[#2c1d14] sm:text-5xl">
          Aviso de Afiliados de Amazon
        </h1>
        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#3d2b20]">
          <p>
            <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            El sitio web <strong>{SITE_DOMAIN}</strong>, propiedad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.address}, correo electrónico{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            ), participa en el Programa de Afiliados de Amazon EU (<code>amazon.es</code>) y en el Amazon Services LLC Associates Program (<code>amazon.com</code>), programas de publicidad diseñados para ofrecer a los sitios web un medio para obtener comisiones publicitarias mediante la inclusión de enlaces hacia Amazon.
          </p>
          <p>
            Todos los enlaces comerciales hacia Amazon incorporan los atributos <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las directrices de Google Search. Hacer clic en un enlace de afiliado y realizar una compra no supone ningún recargo ni cambio de precio para el usuario.
          </p>
          <p>
            Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o sus afiliados. Los precios y la disponibilidad de pilas, cargadores y comprobadores pueden variar en cualquier momento directamente en Amazon; prevalecerá siempre la información vigente en el momento de finalizar la compra en dicha tienda.
          </p>
        </div>
      </div>
    </section>
  );
}
