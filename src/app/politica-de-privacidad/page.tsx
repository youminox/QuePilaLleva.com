import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, cookies, Google AdSense, chat de asistencia técnica y derechos de los usuarios en QuePilaLleva.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-display text-3xl font-black text-[#2c1d14] sm:text-5xl">
          Política de Privacidad
        </h1>
        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#3d2b20]">
          <p>
            <strong>Titular responsable:</strong> {LEGAL_OWNER.name}, domiciliado en {LEGAL_OWNER.address}, correo de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            , titular del sitio web <strong>{SITE_DOMAIN}</strong>.
          </p>
          <h2 className="font-display text-xl font-black text-[#2c1d14] pt-2">
            1. Datos que recopilamos
          </h2>
          <p>
            {SITE_DOMAIN} puede navegarse de forma libre sin registro de cuenta. Únicamente recopilamos datos técnicos mínimos de navegación, preferencias locales almacenadas en el navegador (como la tienda Amazon preferida ES o US/Latam en <code>localStorage</code>) y los mensajes que el usuario envíe voluntariamente a través del chat de asistencia técnica o correo electrónico.
          </p>
          <h2 className="font-display text-xl font-black text-[#2c1d14] pt-2">
            2. Publicidad (Google AdSense) y Afiliación (Amazon)
          </h2>
          <p>
            Este sitio utiliza Google AdSense para mostrar anuncios relevantes y enlaces del Programa de Afiliados de Amazon. Proveedores de terceros, incluido Google, utilizan cookies para mostrar anuncios basados en visitas anteriores del usuario a este u otros sitios web. Los usuarios pueden gestionar o inhabilitar la publicidad personalizada desde la configuración de anuncios de Google.
          </p>
          <h2 className="font-display text-xl font-black text-[#2c1d14] pt-2">
            3. Chat de Asistencia Técnica
          </h2>
          <p>
            Las consultas enviadas al chat de {SITE_DOMAIN} se registran con un identificador anónimo de sesión para ofrecer respuestas técnicas sobre códigos y equivalencias de pilas y mejorar el soporte editorial. Recomendamos no introducir datos personales sensibles ni información bancaria en el chat.
          </p>
          <h2 className="font-display text-xl font-black text-[#2c1d14] pt-2">
            4. Derechos del Usuario
          </h2>
          <p>
            Puedes solicitar acceso, rectificación o eliminación de cualquier consulta enviada escribiendo a{" "}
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
