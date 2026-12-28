import Link from "next/link";
import { Play } from "lucide-react";

export default function PlayButton({ className }: { className: string }) {
  return (
    <Link href="/play" className={`brand-gradient inline-flex items-center justify-center gap-3 rounded-full px-10 py-4 text-[1.1rem] font-medium text-white shadow-[0_0_30px_rgba(123,107,191,0.4)] transition-transform hover:scale-[1.03] active:scale-[0.98] motion-reduce:transform-none ${className}`}>
      <Play size={20} className="fill-current" aria-hidden /> Play
    </Link>
  );
}
