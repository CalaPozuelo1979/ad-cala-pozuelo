export type NavLink = {
  href: string;
  key: "inicio" | "plantilla" | "resultados" | "galeria" | "patrocinadores" | "contacto";
};

export const NAV_LINKS: NavLink[] = [
  { href: "/", key: "inicio" },
  { href: "/plantilla", key: "plantilla" },
  { href: "/resultados", key: "resultados" },
  { href: "/galeria", key: "galeria" },
  { href: "/patrocinadores", key: "patrocinadores" },
  { href: "/contacto", key: "contacto" },
];
