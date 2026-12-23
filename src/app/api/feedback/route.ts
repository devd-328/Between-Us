import nodemailer from "nodemailer";
import { KINDS } from "@/lib/contact";

// Feedback is also saved in Firestore, so an email that is refused here is not lost
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;
// shortcut: each server instance counts on its own, move this to a shared store if spam gets through
const recent = new Map<string, number[]>();

const tooMany = (ip: string) => {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const times = (recent.get(ip) ?? []).filter(t => now - t < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  return false;
};

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  // Only the form on this site may use this
  const origin = request.headers.get("origin");
  if (!origin || origin.replace(/^https?:\/\//, "") !== request.headers.get("host")) return fail("Forbidden", 403);

  const body = await request.json().catch(() => null);
  const kind = KINDS.find(k => k.v === body?.kind);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const contact = typeof body?.contact === "string" ? body.contact.trim() : "";
  if (!kind || !message || message.length > 2000 || contact.length > 200) return fail("Invalid feedback", 400);

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_PASS?.replace(/\s/g, ""); // Google shows app passwords with spaces
  if (!user || !pass) {
    console.error("Feedback email: GMAIL_USER and GMAIL_PASS are not set");
    return fail("Email is not set up", 503);
  }

  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown")) return fail("Too many messages", 429);

  try {
    await nodemailer.createTransport({ service: "gmail", auth: { user, pass } }).sendMail({
      from: { name: "Between Us feedback", address: user },
      to: process.env.CONTACT_EMAIL || user,
      // Lets you answer with the Reply button when they left an email address
      replyTo: /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(contact) ? contact : undefined,
      subject: `Between Us feedback: ${kind.l}`,
      text: `${message}\n\n---\nAbout: ${kind.l}\nReply to: ${contact || "not given"}`,
    });
  } catch (e) {
    console.error("Feedback email: not sent", e);
    return fail("Email not sent", 502);
  }
  return Response.json({ ok: true });
}
