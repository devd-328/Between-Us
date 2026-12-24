import { ArrowLeft } from "lucide-react";

// A round arrow on phones, where the title needs the space. Wide screens also show the label.
export default function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className="group absolute z-20 top-6 left-3 docked:left-5 h-11 min-w-11 docked:pl-4 docked:pr-5 flex items-center justify-center gap-2 rounded-full border border-card-border bg-bg-panel/80 text-[0.9rem] text-text-muted transition-colors hover:border-accent hover:bg-bg-elevated hover:text-text-main">
      <ArrowLeft size={18} aria-hidden className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transform-none" />
      <span className="sr-only docked:not-sr-only">{label}</span>
    </button>
  );
}
