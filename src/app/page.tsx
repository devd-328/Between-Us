import type { Metadata } from "next";
import Link from "next/link";
import InstallButton from "@/components/InstallButton";
import PlayButton from "@/components/PlayButton";
import SiteFooter from "@/components/SiteFooter";
import TryCard from "@/components/TryCard";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines the site's name and that this is a free web game
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Between Us", url: `${SITE}/`, inLanguage: "en" },
    {
      "@type": "WebApplication",
      name: "Between Us",
      url: `${SITE}/play`,
      description: "Truth or dare and question cards for two people, on one phone or far apart.",
      image: `${SITE}/icon-512.png`,
      applicationCategory: "GameApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      inLanguage: "en",
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      author: { "@type": "Person", name: "Dev Das", url: "https://devdas.tech" },
    },
  ],
};

const GAMES = [
  { name: "Truth or Dare", text: "Pick one, then do it or pass. Start playful, or let it get braver every round." },
  { name: "Question Cards", text: "Take turns answering. Choose mild, spicy or deep, or mix them all." },
  { name: "Browse", text: "Flip through the questions on your own and save the ones you want to ask." },
];

const STEPS = [
  { title: "Make a room", text: "Enter your name. There is no account to create." },
  { title: "Send the link", text: "The game starts when the other person joins." },
  { title: "Play together", text: "You both see the same card, and you can chat or talk while you play." },
];

const heading = "font-serif font-light text-[clamp(2rem,5vw,2.8rem)] leading-tight text-text-main text-balance";

export default function LandingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <header className="relative z-10 w-full max-w-(--page-max) mx-auto px-(--page-x) pt-6 flex items-center justify-between gap-4">
        <span className="whitespace-nowrap text-[1.1rem] font-extrabold tracking-[0.1em] uppercase brand-gradient-text">Between Us</span>
        <Link href="/feedback" className="py-3 text-[0.9rem] text-text-muted hover:text-text-main transition-colors">Feedback</Link>
      </header>

      <main className="relative z-10 w-full max-w-(--page-max) mx-auto px-(--page-x)">
        <section className="grid items-center gap-x-12 gap-y-14 py-8 short:py-3 md:min-h-[calc(100dvh-6rem)] md:grid-cols-[1.15fr_1fr] lg:grid-cols-[1.5fr_1fr]">
          <div>
            {/* Sized by height as well as width, so Play stays on the first screen */}
            <h1 className="font-serif font-light text-[clamp(2.2rem,11.3vw,max(2.6rem,8vw))] md:text-[clamp(2.6rem,min(5.6vw,12.5vh),7rem)] short:text-[2.4rem] leading-[1.02] text-text-main text-balance">Ask what you never get around to asking</h1>
            <p className="mt-5 short:mt-2 max-w-[42ch] text-[1.1rem] md:text-[clamp(1.1rem,1.2vw,1.35rem)] short:text-[1rem] leading-relaxed text-text-muted">Online games for couples and close friends: truth or dare and question cards. Play on one phone, or far apart.</p>
            <PlayButton className="mt-8 short:mt-4" />
            {/* As tall as the install button, so nothing moves when it appears, except at 320px where it wraps */}
            <div className="mt-3 short:mt-1 min-h-[2.7rem] flex flex-wrap items-center gap-x-5 gap-y-2">
              <p className="text-[0.9rem] text-text-dim">Free, with no sign-up.</p>
              <InstallButton />
            </div>
          </div>
          <div className="flex justify-center"><TryCard /></div>
        </section>

        <section className="py-16 grid gap-x-12 gap-y-8 md:grid-cols-[1fr_1.6fr]">
          <h2 className={heading}>Three ways to play</h2>
          <dl className="divide-y divide-card-border border-y border-card-border">
            {GAMES.map(({ name, text }) => (
              <div key={name} className="py-5 sm:flex sm:gap-6">
                <dt className="sm:w-40 shrink-0 font-semibold text-text-main">{name}</dt>
                <dd className="mt-1 sm:mt-0 text-text-muted leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="py-16 grid gap-x-12 gap-y-8 md:grid-cols-[1fr_1.6fr]">
          <h2 className={heading}>Far apart? Play in a room</h2>
          <ol className="flex flex-col gap-7">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="flex gap-5">
                <span aria-hidden className="w-8 shrink-0 font-serif text-[2rem] leading-none lining-nums text-accent-alt">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-text-main">{title}</h3>
                  <p className="mt-1 text-text-muted leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-20 flex flex-col items-center text-center">
          <h2 className={heading}>Who goes first?</h2>
          <PlayButton className="mt-8" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
