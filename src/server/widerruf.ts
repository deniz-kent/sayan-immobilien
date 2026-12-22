import { z } from "zod";

// Elektronische Widerrufsfunktion (§ 356a BGB): prüft die Angaben und verschickt
// 1. den Widerruf an SAYAN und 2. die Eingangsbestätigung an den Verbraucher.
// Ohne SMTP-Zugang (siehe README) fällt /widerruf/ auf eine vorausgefüllte E-Mail zurück.

const line = (max: number, message: string) => z.string().transform((v) => v.replace(/[\r\n\t]+/g, " ").trim()).pipe(z.string().min(2, message).max(max, `Bitte höchstens ${max} Zeichen eingeben.`));

const schema = z.object({
  name: line(120, "Bitte geben Sie Ihren Namen ein."),
  vertrag: line(300, "Bitte geben Sie an, welchen Vertrag Sie widerrufen."),
  email: z.string().trim().max(200).email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
});

export type Widerruf = z.infer<typeof schema>;
export type Fehler = Partial<Record<keyof Widerruf, string>>;
export type Mail = { to: string; replyTo: string; subject: string; text: string };
export type SendMail = (mail: Mail) => Promise<void>;

export function pruefeWiderruf(input: Record<string, unknown>): { ok: true; data: Widerruf } | { ok: false; fehler: Fehler } {
  const text = (key: string) => (typeof input[key] === "string" ? input[key] : "");
  const result = schema.safeParse({ name: text("name"), vertrag: text("vertrag"), email: text("email") });
  if (result.success) return { ok: true, data: result.data };
  const fehler: Fehler = {};
  for (const issue of result.error.issues) fehler[issue.path[0] as keyof Widerruf] ??= issue.message;
  return { ok: false, fehler };
}

export const zeitstempel = (date: Date) =>
  `${new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", dateStyle: "long", timeStyle: "medium" }).format(date)} Uhr`;

const empfaenger = () => process.env.WIDERRUF_EMPFAENGER?.trim() || "info@sayan-immo.de";

export function baueMails(data: Widerruf, eingang: string): { anSayan: Mail; anKunde: Mail } {
  const inhalt = `Hiermit widerrufe ich den folgenden Vertrag: ${data.vertrag}\n\nName: ${data.name}\nE-Mail: ${data.email}\nEingang: ${eingang}`;
  return {
    anSayan: {
      to: empfaenger(), replyTo: data.email, subject: "Widerruf über die Website",
      text: `Über die Widerrufsfunktion der Website ist ein Widerruf eingegangen.\n\n${inhalt}\n`,
    },
    // Bestätigt nur den Eingang, nicht die Wirksamkeit des Widerrufs.
    anKunde: {
      to: data.email, replyTo: empfaenger(), subject: "Eingangsbestätigung Ihres Widerrufs",
      text: `Guten Tag,\n\nwir bestätigen den Eingang Ihrer Widerrufserklärung bei SAYAN Immobilien Köln.\n\n${inhalt}\n\nDiese E-Mail bestätigt nur den Eingang Ihrer Erklärung. Wir melden uns bei Ihnen.\nFalls Sie keinen Widerruf erklärt haben, antworten Sie bitte kurz auf diese E-Mail.\n\nSAYAN Immobilien Köln\nSternengasse 3, 50676 Köln\nTelefon 0221 168 926 60\n`,
    },
  };
}

export const mailversandBereit = () => ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"].every((key) => Boolean(process.env[key]?.trim()));

const smtpSend: SendMail = async (mail) => {
  const { createTransport } = await import("nodemailer");
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = createTransport({
    host: process.env.SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10000, greetingTimeout: 15000, socketTimeout: 15000,
  });
  await transport.sendMail({ from: { name: "SAYAN Immobilien Köln", address: process.env.SMTP_FROM?.trim() || process.env.SMTP_USER! }, ...mail });
};

/** Der Widerruf gilt als eingegangen, sobald die Mail an SAYAN raus ist. Scheitert nur die Bestätigung, wird das getrennt gemeldet. */
export async function sendeWiderruf(data: Widerruf, send: SendMail = smtpSend, jetzt = new Date()) {
  const eingang = zeitstempel(jetzt);
  const mails = baueMails(data, eingang);
  await send(mails.anSayan);
  let bestaetigt = true;
  // Keine Personendaten ins Log schreiben.
  try { await send(mails.anKunde); } catch { bestaetigt = false; console.error("Widerruf: Eingangsbestätigung nicht zugestellt"); }
  return { eingang, bestaetigt };
}

// Einfache Bremse gegen Missbrauch der Bestätigungsmail (pro Serverinstanz).
const versuche = new Map<string, number[]>();
export function zuVieleVersuche(ip: string, jetzt = Date.now(), limit = 5, fenster = 10 * 60_000) {
  const liste = (versuche.get(ip) ?? []).filter((t) => jetzt - t < fenster);
  if (liste.length >= limit) { versuche.set(ip, liste); return true; }
  if (versuche.size > 1000) versuche.clear();
  versuche.set(ip, [...liste, jetzt]);
  return false;
}
