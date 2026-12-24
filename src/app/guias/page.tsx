import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Pilas | ${SITE_DOMAIN}`,
  description:
    "Índice completo de guías técnicas, tablas de equivalencias y comparativas de pilas alcalinas, recargables, de botón, cargadores y comprobadores activos en QuePilaLleva.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Índice Completo de Guías y Comparativas"
      subtitle="Todas las comparativas verificadas de Amazon, análisis por modelo, tablas de equivalencias IEC/ANSI y guías paso a paso activas actualmente."
      badge="📚 Biblioteca Verificada QuePilaLleva.com"
      articles={published}
      currentPage={1}
      basePath="/guias"
    />
  );
}
