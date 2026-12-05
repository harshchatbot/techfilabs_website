// Sends leads, call requests and chat logs to a Google Apps Script web app,
// which writes them to your Google Sheet (free; no Cal.com or paid CRM needed).
// Apps Script cannot read request headers, so the shared secret goes in the body.

type SheetAction = "lead" | "call" | "conversation" | "slots";

export async function toSheet<T = { ok: boolean }>(action: SheetAction, data: Record<string, unknown>): Promise<T | null> {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    // Apps Script answers with a redirect to the result; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action, secret: process.env.SHEETS_WEBHOOK_SECRET ?? "", ...data }),
      redirect: "follow",
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (err) {
    console.error("sheet webhook failed", action, err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}
