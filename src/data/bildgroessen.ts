// Kleinere Fassungen der Bilder unter public/images. Der Browser lädt nur die Größe, die er wirklich braucht.
// Neues Bild: Datei mit dem Zusatz -640 oder -960 daneben legen und hier eintragen.
const groessen: Record<string, [name: string, breite: number][]> = {
  "altbau-fassade-stuck": [["altbau-fassade-stuck-640", 640], ["altbau-fassade-stuck", 1024]],
  "altbau-wohnzimmer-fischgraet": [["altbau-wohnzimmer-fischgraet-640", 640], ["altbau-wohnzimmer-fischgraet", 1312]],
  "altbau-zimmer-leer": [["altbau-zimmer-leer-640", 640], ["altbau-zimmer-leer", 1536]],
  "buero-candan-sayan-koeln": [["buero-candan-sayan-koeln-640", 640], ["buero-candan-sayan-koeln", 1400]],
  "fassade-balkone-klinker": [["fassade-balkone-klinker-640", 640], ["fassade-balkone-klinker", 941]],
  "footer-lichtzimmer-koeln": [["footer-lichtzimmer-koeln-640", 640], ["footer-lichtzimmer-koeln", 1600]],
  "haus-modern-klinker": [["haus-modern-klinker-640", 640], ["haus-modern-klinker", 1122]],
  "strasse-altbau-koeln": [["strasse-altbau-koeln-640", 640], ["strasse-altbau-koeln", 1024]],
  "wohnzimmer-modern-domblick": [["wohnzimmer-modern-domblick-640", 640], ["wohnzimmer-modern-domblick", 1122]],
  "video-fassade-poster": [["video-fassade-poster-640", 640], ["video-fassade-poster", 1280]],
  "video-fotografie-poster": [["video-fotografie-poster-640", 640], ["video-fotografie-poster", 1440]],
  "video-grundriss-poster": [["video-grundriss-poster-640", 640], ["video-grundriss-poster", 1280]],
  "video-lage-poster": [["video-lage-poster-640", 640], ["video-lage-poster", 1280]],
  "candan-portrait-1440": [["candan-portrait-640", 640], ["candan-portrait-960", 960], ["candan-portrait-1440", 1440]],
  "candan-saeulen-1440": [["candan-saeulen-640", 640], ["candan-saeulen-960", 960], ["candan-saeulen-1440", 1440]],
  "sayan-besichtigung-1440": [["sayan-besichtigung-640", 640], ["sayan-besichtigung-1440", 1440]],
  "sayan-beratung-1440": [["sayan-beratung-640", 640], ["sayan-beratung-1440", 1440]],
  "sayan-kontakt-1440": [["sayan-kontakt-640", 640], ["sayan-kontakt-1440", 1440]],
  "sayan-persoenlich-1440": [["sayan-persoenlich-640", 640], ["sayan-persoenlich-1440", 1440]],
  "sayan-unterlagen-1440": [["sayan-unterlagen-640", 640], ["sayan-unterlagen-1440", 1440]],
  "sayan-vermietung-1440": [["sayan-vermietung-640", 640], ["sayan-vermietung-1440", 1440]],
};

export function srcSetFuer(src: string): string | undefined {
  const name = src.replace(/^\/images\//, "").replace(/\.webp$/, "");
  return groessen[name]?.map(([datei, breite]) => `/images/${datei}.webp ${breite}w`).join(", ");
}
