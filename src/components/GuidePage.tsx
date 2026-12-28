import type { ReactNode } from "react";
import Link from "next/link";
import PlayButton from "@/components/PlayButton";
import SiteFooter from "@/components/SiteFooter";
import TryCard from "@/components/TryCard";
import { CARD_BY_ID } from "@/lib/questions";

// The text of cards in the deck, so a page never shows an old wording
export const cardTexts = (...ids: string[]) => ids.map(id => {
  const card = CARD_BY_ID.get(id);
  if (!card) throw new Error(`No card ${id}`); // these pages are built ahead of time, so this stops the build
  return card.text;
});

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-12 grid gap-x-12 gap-y-5 border-t border-card-border md:grid-cols-[1fr_1.6fr]">
      <h2 className="font-serif font-light text-[clamp(1.8rem,4vw,2.4rem)] leading-tight text-text-main text-balance">{title}</h2>
      <div className="max-w-[65ch] text-text-muted leading-relaxed [&>*+*]:mt-4 [&_strong]:font-medium [&_strong]:text-text-main">{children}</div>
    </section>
  );
}

export function Prompts({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-card-border">
      {items.map(text => <li key={text} className="py-3 font-serif text-[1.35rem] leading-snug text-text-main">{text}</li>)}
    </ul>
  );
}

interface GuidePageProps {
  title: string;
  intro: string;
  cards: string[];
  children: ReactNode;
}

export default function GuidePage({ title, intro, cards, children }: GuidePageProps) {
  return (
    <>
      <header className="relative z-10 w-full max-w-(--page-max) mx-auto px-(--page-x) pt-6 flex items-center justify-between gap-4">
        <Link href="/" className="whitespace-nowrap py-2 text-[1.1rem] font-extrabold tracking-[0.1em] uppercase brand-gradient-text">Between Us</Link>
        <Link href="/play" className="py-3 text-[0.9rem] text-text-muted hover:text-text-main transition-colors">Play</Link>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-(--page-max) mx-auto px-(--page-x)">
        <div className="grid items-center gap-x-12 gap-y-12 pt-10 pb-20 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="font-serif font-light text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.05] text-text-main text-balance">{title}</h1>
            <p className="mt-5 max-w-[52ch] text-[1.1rem] leading-relaxed text-text-muted">{intro}</p>
            <PlayButton className="mt-8" />
            <p className="mt-3 text-[0.9rem] text-text-dim">Free, with no sign-up.</p>
          </div>
          <div className="flex justify-center"><TryCard ids={cards} /></div>
        </div>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
