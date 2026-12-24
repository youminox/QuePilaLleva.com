import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 1) return {};
  return {
    title: `Guías y Comparativas de Pilas — Página ${pageNum} | ${SITE_DOMAIN}`,
    description:
      "Explora el archivo paginado de guías de equivalencias y comparativas de pilas y cargadores en QuePilaLleva.com.",
    alternates: {
      canonical: pageNum <= 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`,
    },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 1) notFound();

  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Índice Completo de Guías y Comparativas"
      subtitle="Archivo completo de análisis de modelos, rankings comerciales y guías técnicas sobre pilas y equivalencias."
      badge="📚 Biblioteca Verificada QuePilaLleva.com"
      articles={published}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
