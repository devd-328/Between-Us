import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FeedbackForm from "@/components/FeedbackForm";
import SiteFooter from "@/components/SiteFooter";
import { LINKS } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Feedback",
  alternates: { canonical: "/feedback" },
  description: "Send an idea, report a problem, or get in touch with the maker of Between Us.",
};

export default function FeedbackPage() {
  return (
    <>
      <header className="relative z-10 w-full max-w-(--page-max) mx-auto px-(--page-x) pt-6 flex items-center justify-between gap-4">
        <Link href="/" className="whitespace-nowrap py-2 text-[1.1rem] font-extrabold tracking-[0.1em] uppercase brand-gradient-text">Between Us</Link>
        <Link href="/play" className="py-3 text-[0.9rem] text-text-muted hover:text-text-main transition-colors">Play</Link>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-(--page-max) mx-auto px-(--page-x) py-12 grid items-start gap-x-16 gap-y-16 md:grid-cols-[1.2fr_1fr]">
        <section>
          <h1 className="font-serif font-light text-[clamp(2.5rem,7vw,4rem)] leading-[1.05] text-text-main text-balance">What should change?</h1>
          <p className="mt-4 mb-9 max-w-[48ch] text-text-muted leading-relaxed">Suggest a question, tell me what annoyed you, or say what you want next.</p>
          <FeedbackForm />
        </section>

        <section aria-labelledby="maker">
          <a href="https://devdas.tech" className="group block overflow-hidden rounded-2xl border border-card-border hover:border-accent transition-colors">
            <Image src="/dev-das-portfolio.png" alt="Pixel-art street from Dev Das’s portfolio, with a fort, a tea stall and a painted truck" loading="eager" width={1200} height={630} sizes="(min-width: 768px) 440px, 100vw" className="w-full h-auto" />
            <span className="block bg-bg-panel px-5 py-4 font-medium text-text-main group-hover:text-accent-alt transition-colors">See my portfolio at devdas.tech</span>
          </a>
          <h2 id="maker" className="mt-8 font-serif text-[1.8rem] leading-tight text-text-main">Hi, I’m Dev Das</h2>
          <p className="mt-2 text-text-muted leading-relaxed">I’m a full-stack developer in Karachi, and I made Between Us. I’m open to a job or freelance work.</p>
          <dl className="mt-6 flex flex-col">
            {LINKS.map(({ label, text, href }) => (
              <div key={label} className="flex gap-4">
                <dt className="w-24 shrink-0 py-2 text-text-dim">{label}</dt>
                <dd className="min-w-0"><a href={href} className="block py-2 [overflow-wrap:anywhere] text-text-main underline underline-offset-4 decoration-card-border hover:decoration-accent transition-colors">{text}</a></dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
