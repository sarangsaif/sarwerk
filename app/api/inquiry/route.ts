import nodemailer from "nodemailer";
import { EMAIL, type Field, type Inquiry, LIMITS } from "@/lib/inquiry";
import { site } from "@/lib/site";

export const runtime = "nodejs";

/** Slows down repeated sending. Kept per server instance, which is enough against simple scripts. */
const recent = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  times.push(now);
  recent.set(ip, times);
  return times.length > 5;
}

const reply = (status: number) => Response.json({ ok: status === 200 }, { status });
const line = (s: string) => s.replace(/[\r\n]+/g, " ");

export async function POST(req: Request) {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtpout.secureserver.net", SMTP_PORT = "465" } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return reply(503);
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return reply(403);
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return reply(413);

  let raw: Record<string, unknown>;
  try { raw = await req.json(); } catch { return reply(400); }
  if (!raw || typeof raw !== "object") return reply(400);
  // Hidden field. People leave it empty, form bots fill it in.
  if (raw.fax) return reply(200);

  const a = {} as Inquiry;
  for (const k of Object.keys(LIMITS) as Field[]) {
    const v = raw[k] ?? "";
    if (typeof v !== "string" || v.length > LIMITS[k]) return reply(400);
    a[k] = k === "message" ? v.trim() : line(v).trim();
  }
  if (!a.name || !a.message || !EMAIL.test(a.email)) return reply(400);
  if (tooMany((req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim())) return reply(429);

  try {
    await nodemailer
      .createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === "465", auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10_000 })
      .sendMail({
        from: { name: "SARWERK website", address: SMTP_USER },
        to: site.email,
        replyTo: { name: a.name, address: a.email },
        subject: `Website: ${a.company || a.name}`,
        text: [`Topic: ${a.topic || "-"}`, `Name: ${a.name}`, `Email: ${a.email}`, `Company: ${a.company || "-"}`, `Website: ${a.website || "-"}`, "", a.message].join("\n"),
      });
    return reply(200);
  } catch (e) {
    console.error("inquiry mail failed", (e as { code?: string }).code ?? "unknown");
    return reply(502);
  }
}
