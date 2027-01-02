import type { APIRoute } from "astro";
import { services } from "../data/services";
import { hasEnglish, toEnglishPath } from "../i18n/translate";
import { getPropertyCatalog } from "../server/properties";

// Wird bei Bedarf erzeugt, damit auch die aktuellen Angebote aus onOffice enthalten sind.
export const prerender = false;

const staticPaths = [
  "/", "/immobilien/", "/immobilienpreise-koeln/", "/leistung/", "/leistung/formular/", "/leistung/faq/", "/ueber-uns/", "/kontakt/",
  "/impressum/", "/datenschutz/", "/widerrufsbelehrung/",
];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("http://localhost:4322");
  const catalog = await getPropertyCatalog();
  const paths = [...staticPaths, ...services.map((s) => `/leistung/${s.slug}/`), ...catalog.properties.map((p) => `/immobilien/${p.id}/`)];
  const urls = paths.flatMap((path) => {
    const de = new URL(path, base).href;
    if (!hasEnglish(path)) return [`  <url><loc>${de}</loc></url>`];
    const en = new URL(toEnglishPath(path), base).href;
    const links = `<xhtml:link rel="alternate" hreflang="de" href="${de}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${de}"/>`;
    return [de, en].map((loc) => `  <url><loc>${loc}</loc>${links}</url>`);
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": catalog.available ? "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" : "public, max-age=0, s-maxage=60",
    },
  });
};
