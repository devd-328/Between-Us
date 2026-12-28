import Link from "next/link";
import { GUIDES } from "@/lib/site";

const link = "py-2 text-text-main underline underline-offset-4 decoration-card-border hover:decoration-accent transition-colors";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 w-full max-w-(--page-max) mx-auto px-(--page-x) py-8 border-t border-card-border flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[0.9rem] text-text-muted">
      <nav aria-label="Guides" className="w-full flex flex-wrap gap-x-6">
        {GUIDES.map(({ path, name }) => <Link key={path} href={path} className={link}>{name}</Link>)}
      </nav>
      <p>Made by <a href="https://devdas.tech" className={link}>Dev Das</a></p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
        <Link href="/play" className={link}>Play</Link>
        <Link href="/feedback" className={link}>Feedback</Link>
        <Link href="/privacy" className={link}>Privacy</Link>
        <Link href="/terms" className={link}>Terms</Link>
        <a href="https://github.com/devd-328/Between-Us" className={link}>GitHub</a>
      </nav>
    </footer>
  );
}
