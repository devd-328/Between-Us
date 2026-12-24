import type { Metadata } from "next";
import Game from "@/components/Game";
import { KEEP_DAYS } from "@/lib/cleanup";

export const metadata: Metadata = { title: "Play" };

export default function Page() {
  return <Game keepDays={KEEP_DAYS} />;
}
