export const SITE_DOMAIN = "QuePilaLleva.com";
export const SITE_NAME = "Qué Pila Lleva";
export const SITE_URL = "https://quepilalleva.com";
export const SITE_TAGLINE =
  "Buscador de Pilas por Dispositivo, Equivalencias Verificadas y Comparativas en Amazon";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-24";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "pilas-alcalinas-litio",
    name: "Pilas Alcalinas y de Litio Desechables",
    shortName: "Alcalinas y Litio",
    icon: "⚡",
    badge: "AA · AAA · 9V · C · D · AAAA · CR123A · 12V A23",
    accent: "#C87D4B",
    description:
      "Comparativas de duración real, pruebas antifugas y análisis de pilas alcalinas y de litio primario 1.5V/3V/9V de Duracell, Energizer Ultimate Lithium, Varta, Panasonic y Amazon Basics.",
    seoTitle: "Pilas Alcalinas y de Litio Desechables (AA, AAA, 9V, CR123A)",
    seoDescription:
      "Compara Duracell Optimum, Duracell Plus, Energizer Ultimate Lithium, Varta Longlife Power, Panasonic Pro Power y Amazon Basics por duración real y coste.",
  },
  {
    id: "pilas-recargables",
    name: "Pilas Recargables NiMH y Li-ion 1.5V",
    shortName: "Recargables NiMH / 1.5V",
    icon: "♻️",
    badge: "Eneloop · Eneloop Pro · XTAR 1.5V · Paleblue USB-C · EBL",
    accent: "#2D7A5E",
    description:
      "Guías técnicas de pilas recargables NiMH de baja autodescarga (1.2V) y nueva generación Li-ion de voltaje regulado 1.5V con carga directa USB-C para mandos, flashes, cerraduras y cámaras.",
    seoTitle: "Pilas Recargables AA y AAA (NiMH 1.2V y Li-ion 1.5V USB-C)",
    seoDescription:
      "Analizamos Panasonic Eneloop, Eneloop Pro, Amazon Basics NiMH, XTAR 1.5V Li-ion, Paleblue Earth, Coast Zithion-X y EBL con pruebas de ciclos y voltaje.",
  },
  {
    id: "pilas-de-boton",
    name: "Pilas de Botón Litio 3V y Alcalinas",
    shortName: "Pilas de Botón",
    icon: "🪙",
    badge: "CR2032 · CR2025 · CR2016 · CR2450 · LR44 · LR41",
    accent: "#B86B35",
    description:
      "Todo sobre pilas moneda de litio 3V y alcalinas de botón 1.5V: medidas exactas en milímetros, compatibilidad con Apple AirTag sin recubrimiento amargo y marcas con menor riesgo de sulfatación.",
    seoTitle: "Pilas de Botón CR2032, CR2025, CR2016, CR2450 y LR44",
    seoDescription:
      "Descubre qué pila de botón dura más y evita errores de grosor: Panasonic, Duracell Specialty, Energizer, Varta, Renata y tablas de equivalencias CR y LR.",
  },
  {
    id: "pilas-relojes-audifonos",
    name: "Pilas para Relojes y Audífonos Médicos",
    shortName: "Relojes y Audífonos",
    icon: "⌚",
    badge: "SR626SW (377) · SR621SW (364) · Renata · Murata · Rayovac",
    accent: "#7A5438",
    description:
      "Pilas de óxido de plata 1.55V sin mercurio (SW Low Drain y W High Drain) preferidas por relojeros suizos y japoneses, junto a pilas Zinc-Aire 1.45V códigos 10, 312, 13 y 675 para audífonos.",
    seoTitle: "Pilas de Óxido de Plata para Relojes y Zinc-Aire para Audífonos",
    seoDescription:
      "Compara Renata, Murata (Sony), Maxell, Rayovac Extra, Power One y Duracell ActivAir, más equivalencias exactas de relojería SR626SW, 377, 364 y 357.",
  },
  {
    id: "cargadores-de-pilas",
    name: "Cargadores Inteligentes y Analizadores",
    shortName: "Cargadores LCD",
    icon: "🔌",
    badge: "Panasonic BQ-CC55/65 · XTAR VC4SL · Nitecore UMS4 · Opus",
    accent: "#9E5329",
    description:
      "Análisis de cargadores rápidos con canales independientes, corte inteligente Delta-V negativo, pantallas LCD con medición real de capacidad en mAh, resistencia interna y modo refresh.",
    seoTitle: "Cargadores Inteligentes y Analizadores de Pilas Recargables",
    seoDescription:
      "Compara Panasonic BQ-CC55, BQ-CC65, XTAR VC4SL, Nitecore UMS4, Maha Powerex MH-C9000PRO, Opus BT-C3100, Technoline BC-700 y Varta LCD.",
  },
  {
    id: "comprobadores-organizadores",
    name: "Comprobadores Digitales y Organizadores",
    shortName: "Testers y Maletines",
    icon: "📊",
    badge: "Dlyfull B2/B3 · BT-168D · ZTS Mini-MBT · Battery Daddy",
    accent: "#6B4E3D",
    description:
      "Comprobadores de pilas bajo carga real (battery testers), multímetros domésticos, adaptadores de formato AA a C/D y maletines organizadores anti-cortocircuitos para almacenar pilas en casa.",
    seoTitle: "Comprobadores de Pilas Digitales, Multímetros y Organizadores",
    seoDescription:
      "Analizamos Dlyfull B2 y B3, BT-168D, ZTS Mini-MBT, AstroAI DM130B y el maletín Ontel Battery Daddy para comprobar y guardar tus pilas con seguridad.",
  },
  {
    id: "pilas-llaves-mandos-hogar",
    name: "Qué Pila Lleva: Llaves, Mandos y Hogar",
    shortName: "Llaves, Mandos y Hogar",
    icon: "🔑",
    badge: "Llaves Coche · AirTag · Mandos TV/Garaje · Básculas · Salud",
    accent: "#A6633C",
    description:
      "Guías paso a paso para saber exactamente qué pila lleva cada dispositivo del hogar, automóvil, relojería, domótica Zigbee, medicina doméstica, calculadoras y pequeños electrodomésticos.",
    seoTitle: "Qué Pila Lleva tu Llave de Coche, Mando, Reloj, Báscula o AirTag",
    seoDescription:
      "Identifica la pila exacta para llaves VW, Toyota, Renault, BMW, Apple AirTag, Casio, mandos de garaje, glucómetros, tensiómetros, básculas y sensores Zigbee.",
  },
  {
    id: "equivalencias-tecnologia-pilas",
    name: "Equivalencias IEC/ANSI y Ciencia de Pilas",
    shortName: "Equivalencias y Guías",
    icon: "🧪",
    badge: "IEC 60086 · LR44=AG13 · Sulfatación · Voltaje · Almacenamiento",
    accent: "#593A28",
    description:
      "Tablas verificadas de equivalencias entre fabricantes, explicación de voltajes reales (1.2V vs 1.5V vs 3V), limpieza de sulfatación, conservación segura, normativa de viajes y reciclaje.",
    seoTitle: "Equivalencias de Pilas entre Fabricantes, Voltaje y Mantenimiento",
    seoDescription:
      "Consulta equivalencias LR44/SR44/357, CR2032/2025/2016, SR626SW/377, cómo limpiar pilas sulfatadas, medir voltaje real y almacenar baterías sin riesgos.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
