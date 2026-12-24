import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="wrap max-w-2xl text-center">
        <span className="inline-flex rounded-full bg-[#eac2a2] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#2c1d14]">
          Error 404 · Código no encontrado
        </span>
        <h1 className="mt-5 font-display text-4xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
          Esta pila o guía no existe en esta dirección
        </h1>
        <p className="mt-4 text-base text-[#594133]">
          Usa nuestro buscador interactivo por marca, modelo o código IEC/ANSI para localizar la pila exacta y todas sus equivalencias verificadas.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/buscador/"
            className="rounded-full bg-[#2c1d14] px-6 py-3 text-sm font-bold text-[#faf3ec] hover:bg-[#432d20]"
          >
            Ir al Buscador de Pilas →
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#2c1d14]/20 bg-white px-6 py-3 text-sm font-bold text-[#2c1d14] hover:border-[#2c1d14]"
          >
            Volver a la portada
          </Link>
        </div>
      </div>
    </section>
  );
}
