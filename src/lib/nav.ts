import type { Locale } from "./content";

export const navByLocale: Record<
  Locale,
  { href: string; label: string }[]
> = {
  en: [
    { href: "/", label: "Home" },
    { href: "/conferences/", label: "Conferences" },
    { href: "/sessions/", label: "1-on-1 Sessions" },
    { href: "/category/blog-en/", label: "Blog" },
    { href: "/contact-me/", label: "Contact me" },
  ],
  es: [
    { href: "/es/home/", label: "Inicio" },
    { href: "/es/conferencias/", label: "Conferencias" },
    { href: "/es/sesiones/", label: "Sesiones 1 a 1" },
    { href: "/es/category/blog-es/", label: "Blog" },
    { href: "/es/contacto/", label: "Contáctame" },
  ],
};

export function counterpartPath(pathname: string, locale: Locale) {
  const pairs: [string, string][] = [
    ["/", "/es/home/"],
    ["/conferences/", "/es/conferencias/"],
    ["/contact-me/", "/es/contacto/"],
    ["/sessions/", "/es/sesiones/"],
    ["/category/blog-en/", "/es/category/blog-es/"],
    ["/blog-en/", "/es/blog-es/"],
    ["/speaker/", "/es/charlas/"],
  ];

  const [from, to] = locale === "en" ? [0, 1] : [1, 0];
  const exact = pairs.find((p) => pathname === p[from]);
  if (exact) return exact[to];
  const prefix = pairs.find((p) => p[from] !== "/" && pathname.startsWith(p[from]));
  if (prefix) return pathname.replace(prefix[from], prefix[to]);
  return locale === "en" ? "/es/home/" : "/";
}
