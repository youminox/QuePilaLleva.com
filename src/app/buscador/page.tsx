import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import BatteryCompatibilityFinder from "@/components/BatteryCompatibilityFinder";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Pilas por Dispositivo y Tabla de Equivalencias | ${SITE_DOMAIN}`,
  description:
    "Busca al instante qué pila lleva tu llave de coche, reloj Casio, Swatch, Apple AirTag, báscula digital, calculadora o mando a distancia y consulta equivalencias verificadas entre fabricantes.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
};

export default function BuscadorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="bg-[#faf3ec] pt-4 pb-10">
      <BatteryCompatibilityFinder publishedSlugs={publishedSlugs} />
    </div>
  );
}
