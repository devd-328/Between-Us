"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { EMAIL, KINDS } from "@/lib/contact";

// Firestore waits forever without a connection
const inTime = (work: Promise<unknown>) =>
  Promise.race([work, new Promise((_, reject) => setTimeout(() => reject(new Error("Timed out")), 10000))]);

const email = async (feedback: object) => {
  const res = await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(feedback) });
  if (!res.ok) throw new Error(`Feedback email: ${res.status}`);
};

const field = "mt-2 w-full bg-bg-panel border border-card-border rounded-xl px-4 py-3 text-[1rem] text-text-main outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder:text-text-dim";

export default function FeedbackForm() {
  const [kind, setKind] = useState<(typeof KINDS)[number]["v"]>("idea");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || status === "sending") return;
    setStatus("sending");
    const feedback = { kind, message: message.trim(), contact: contact.trim() };
    // Saved and emailed. It only counts as failed when neither worked.
    const results = await Promise.allSettled([
      inTime(addDoc(collection(db, "feedback"), { ...feedback, timestamp: serverTimestamp() })),
      inTime(email(feedback)),
    ]);
    for (const r of results) if (r.status === "rejected") console.error(r.reason);
    if (results.every(r => r.status === "rejected")) return setStatus("failed");
    setMessage("");
    setStatus("sent");
  };

  if (status === "sent") return (
    <div role="status" className="rounded-2xl border border-card-border bg-bg-panel p-7">
      <h2 className="font-serif text-[1.8rem] leading-tight text-text-main">Feedback sent. Thank you!</h2>
      <p className="mt-2 text-text-muted">{contact.trim() ? "I will write back if I have a question." : "I read every message."}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/play" className="brand-gradient rounded-full px-6 py-3 font-medium text-white">Play</Link>
        <button onClick={() => setStatus("idle")} className="rounded-full border border-card-border px-6 py-3 text-text-muted hover:text-text-main hover:border-text-dim transition-colors">Send another</button>
      </div>
    </div>
  );

  return (
    <form onSubmit={send} className="flex flex-col gap-6">
      <fieldset>
        <legend className="text-text-main">What is it about?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {KINDS.map(({ v, l }) => (
            <label key={v} className={`cursor-pointer rounded-full border px-4 py-2.5 text-[0.9rem] transition-colors has-focus-visible:ring-2 has-focus-visible:ring-accent ${kind === v ? "border-accent bg-accent/15 text-accent-alt" : "border-card-border text-text-muted hover:text-text-main hover:border-text-dim"}`}>
              <input type="radio" name="kind" value={v} checked={kind === v} onChange={() => setKind(v)} className="sr-only" />
              {l}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="text-text-main">
        Your message
        <textarea required rows={6} maxLength={2000} value={message} onChange={e => setMessage(e.target.value)} className={`${field} resize-y`} />
      </label>

      <label className="text-text-main">
        Your email or social handle <span className="text-text-dim">(optional)</span>
        <input type="text" maxLength={200} autoComplete="email" value={contact} onChange={e => setContact(e.target.value)} aria-describedby="contact-hint" className={field} />
        <span id="contact-hint" className="mt-2 block text-[0.85rem] text-text-dim">Only if you want a reply. It is never shown on the site.</span>
      </label>

      {status === "failed" && (
        <p role="alert" className="text-rose">
          Your message was not sent. Try again, or{" "}
          <a className="underline underline-offset-4" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Between Us feedback")}&body=${encodeURIComponent(message)}`}>send it by email</a>.
        </p>
      )}

      <button type="submit" disabled={!message.trim() || status === "sending"}
        className="brand-gradient self-start inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-medium text-white transition-opacity disabled:opacity-40 disabled:cursor-not-allowed">
        {status === "sending" && <Loader2 size={16} className="animate-spin" />} Send feedback
      </button>
      <p className="-mt-2 text-[0.85rem] text-text-dim">The <Link href="/privacy" target="_blank" className="underline underline-offset-4 hover:text-text-main">privacy policy</Link> says how your message is used.</p>
    </form>
  );
}
