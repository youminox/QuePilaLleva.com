import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del propietario legal y canales de contacto de QuePilaLleva.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-display text-3xl font-black text-[#2c1d14] sm:text-5xl">
          Aviso Legal y Contacto
        </h1>
        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#3d2b20]">
          <p>
            En cumplimiento del deber de información y transparencia digital, se hace constar que el sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Titular legal:</strong> {LEGAL_OWNER.name}
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
            <li>
              <strong>Dominio:</strong> {SITE_DOMAIN}
            </li>
            <li>
              <strong>Perfil editorial oficial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#2c1d14]">
                Página del propietario ({LEGAL_OWNER.name})
              </Link>
            </li>
          </ul>
          <p>
            Para consultas técnicas, solicitudes de corrección de equivalencias, colaboraciones editoriales o requerimientos legales, escribe directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
