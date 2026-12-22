import type { APIRoute } from "astro";

// Suchservice entfernt (Dez. 2026): alte Links landen bei den Angeboten.
export const prerender = false;
export const GET: APIRoute = ({ redirect }) => redirect("/en/immobilien/", 301);
