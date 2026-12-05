// The contact form posts here. Same spam layers as the chat, then one row in the Leads sheet.
import { z } from "zod";
import { toSheet } from "@/lib/agent/sheets";
import { Blocked, checkHoneypot, checkHuman, checkOrigin, checkSize, clientIp, rateLimit } from "@/lib/agent/guard";

export const runtime = "nodejs";

const Form = z
  .object({
    sessionId: z.string().regex(/^[a-z0-9]{6,40}$/i),
    name: z.string().trim().min(1).max(80),
    email: z.string().trim().email().max(120).optional().or(z.literal("")),
    phone: z.string().regex(/^[+0-9 ()-]{7,20}$/).optional().or(z.literal("")),
    company: z.string().max(120).optional(),
    need: z.string().max(80),
    details: z.string().max(2000).optional(),
    elapsedMs: z.number().optional(), // time on page before submit
    turnstileToken: z.string().max(4096).optional(),
    website: z.string().optional(), // honeypot
  })
  .refine((f) => f.email || f.phone, { message: "Add an email or phone number." });

export async function POST(req: Request) {
  try {
    checkOrigin(req);
    checkSize(req, 16_000);
    const parsed = Form.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return Response.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid form." }, { status: 400 });
    const f = parsed.data;
    checkHoneypot(f);
    if ((f.elapsedMs ?? 99_999) < 3000) return Response.json({ ok: true }); // bots submit instantly; pretend success
    const ip = clientIp(req);
    rateLimit(ip);
    await checkHuman(f.sessionId, ip, undefined, f.turnstileToken);
    const { turnstileToken, website, elapsedMs, ...row } = f;
    const res = await toSheet("lead", { ...row, source: "contact-form" });
    return Response.json({ ok: !!res?.ok });
  } catch (err) {
    if (err instanceof Blocked) return Response.json({ ok: false, error: err.reply }, { status: err.status });
    console.error("lead form error", err);
    return Response.json({ ok: false, error: "Something went wrong. Please email or WhatsApp us." }, { status: 500 });
  }
}
