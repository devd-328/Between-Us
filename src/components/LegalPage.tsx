import type { ReactNode } from "react";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";

const link = "text-text-main underline underline-offset-4 decoration-card-border hover:decoration-accent transition-colors";

// The date the privacy policy and the terms were last changed. Update it with every change to either page
const UPDATED = "25 December 2026";

interface LegalPageProps {
  title: string;
  intro: string;
  sections: { title: string; body: ReactNode }[];
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("/") ? <Link href={href} className={link}>{children}</Link> : <a href={href} className={link}>{children}</a>;
}

export default function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <>
      <header className="relative z-10 w-full max-w-(--page-max) mx-auto px-(--page-x) pt-6 flex items-center justify-between gap-4">
        <Link href="/" className="whitespace-nowrap py-2 text-[1.1rem] font-extrabold tracking-[0.1em] uppercase brand-gradient-text">Between Us</Link>
        <Link href="/play" className="py-3 text-[0.9rem] text-text-muted hover:text-text-main transition-colors">Play</Link>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-(--page-max) mx-auto px-(--page-x) py-12">
        <h1 className="font-serif font-light text-[clamp(2.5rem,7vw,4rem)] leading-[1.05] text-text-main text-balance">{title}</h1>
        <p className="mt-4 max-w-[65ch] text-[1.1rem] text-text-muted leading-relaxed">{intro}</p>
        <p className="mt-3 text-[0.9rem] text-text-dim">Last updated: {UPDATED}</p>

        <div className="mt-6 max-w-[65ch] text-text-muted leading-relaxed [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-2 [&_strong]:font-medium [&_strong]:text-text-main">
          {sections.map(({ title, body }) => (
            <section key={title} className="mt-10">
              <h2 className="font-serif text-[1.8rem] leading-tight text-text-main">{title}</h2>
              {body}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
