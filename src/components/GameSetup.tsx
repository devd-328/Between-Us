import { ArrowLeft, Flame, Layers, Loader2, TrendingUp } from "lucide-react";
import type { Level } from "@/lib/questions";

export type GameType = "questions" | "truth-dare";
export type PlayMode = "local" | "create" | "join";

const PLAY_MODES: { v: PlayMode; l: string }[] = [
  { v: "local", l: "One device" },
  { v: "create", l: "New room" },
  { v: "join", l: "Join room" },
];

const LEVELS: Record<GameType, { v: Level; l: string }[]> = {
  questions: [{ v: 1, l: "Mild" }, { v: 2, l: "Spicy" }, { v: 3, l: "Deep" }, { v: "random", l: "Random" }],
  "truth-dare": [{ v: 1, l: "Playful" }, { v: 2, l: "Flirty" }, { v: 3, l: "Fearless" }, { v: "random", l: "Rising" }],
};

const HINTS: Record<PlayMode, string> = {
  local: "Pass the phone back and forth.",
  create: "Each on your own phone. You will get a link to share.",
  join: "Your partner has the 5-letter room code.",
};

function Field({ dot, label, ...input }: { dot: string; label: string } & React.ComponentProps<"input">) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <span className={`absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${dot}`} />
      <input
        type="text"
        placeholder={label}
        maxLength={40}
        autoComplete="off"
        {...input}
        className="w-full bg-bg-panel border border-card-border rounded-xl py-3.5 pr-4 pl-9 text-text-main text-[1rem] outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder:text-text-dim"
      />
    </label>
  );
}

interface GameSetupProps {
  gameType: GameType;
  playMode: PlayMode;
  onPlayMode: (m: PlayMode) => void;
  p1: string;
  onP1: (v: string) => void;
  p2: string;
  onP2: (v: string) => void;
  myName: string;
  onMyName: (v: string) => void;
  roomCode: string;
  onRoomCode: (v: string) => void;
  level: Level;
  onLevel: (l: Level) => void;
  error: string | null;
  busy: boolean;
  onBack: () => void;
  onStart: () => void;
}

export default function GameSetup(p: GameSetupProps) {
  const ready = p.playMode === "local" ? p.p1.trim() && p.p2.trim() : p.myName.trim() && (p.playMode === "create" || p.roomCode.length === 5);
  const title = p.playMode === "join" ? "Join your partner" : p.gameType === "questions" ? "Question cards" : "Truth or dare";

  return (
    <main className="flex items-center justify-center min-h-dvh px-5 py-20 relative z-10 w-full max-w-[calc(460rem/17)] mx-auto">
      <button onClick={p.onBack} aria-label="Back to home" className="absolute top-6 left-3 text-text-dim hover:text-text-main transition-colors p-3 rounded-full">
        <ArrowLeft size={22} />
      </button>
      <form className="w-full text-center" onSubmit={e => { e.preventDefault(); if (ready && !p.busy) p.onStart(); }}>
        <h1 className="font-serif text-[2.4rem] leading-tight font-light text-text-main mb-8">{title}</h1>

        <div className="grid grid-cols-3 bg-bg-panel border border-card-border rounded-full p-1 mb-3">
          {PLAY_MODES.map(({ v, l }) => (
            <button key={v} type="button" aria-pressed={p.playMode === v} onClick={() => p.onPlayMode(v)}
              className={`py-2.5 rounded-full text-[0.8rem] transition-colors border ${p.playMode === v ? "bg-accent/15 text-accent-alt border-accent/40" : "text-text-muted border-transparent hover:text-text-main"}`}>{l}</button>
          ))}
        </div>
        <p className="text-[0.85rem] text-text-dim mb-8">{HINTS[p.playMode]}</p>

        <div className="flex flex-col gap-3 mb-8">
          {p.playMode === "local" ? (
            <>
              <Field dot="bg-p1" label="Player 1" value={p.p1} onChange={e => p.onP1(e.target.value)} />
              <Field dot="bg-p2" label="Player 2" value={p.p2} onChange={e => p.onP2(e.target.value)} />
            </>
          ) : (
            <Field dot={p.playMode === "create" ? "bg-p1" : "bg-p2"} label="Your name" value={p.myName} onChange={e => p.onMyName(e.target.value)} />
          )}
          {p.playMode === "join" && (
            <Field dot="bg-accent" label="Room code" maxLength={5} autoCapitalize="characters" spellCheck={false}
              value={p.roomCode} onChange={e => p.onRoomCode(e.target.value.toUpperCase().trim())} />
          )}
        </div>

        {p.playMode !== "join" && (
          <div className="grid grid-cols-4 gap-2 mb-8" role="group" aria-label="Intensity">
            {LEVELS[p.gameType].map(({ v, l }) => (
              <button key={v} type="button" aria-pressed={p.level === v} onClick={() => p.onLevel(v)}
                className={`flex flex-col items-center gap-2 py-3.5 rounded-xl border transition-colors ${p.level === v ? "border-rose bg-rose/10 text-rose" : "border-card-border bg-bg-panel text-text-muted hover:border-text-dim"}`}>
                <span className="flex h-4">
                  {v !== "random" ? Array.from({ length: v }, (_, i) => <Flame key={i} size={15} className="fill-current" />)
                    : p.gameType === "questions" ? <Layers size={15} /> : <TrendingUp size={15} />}
                </span>
                <span className="text-[0.8rem]">{l}</span>
              </button>
            ))}
          </div>
        )}

        {p.error && <p role="alert" className="text-rose text-[0.85rem] mb-4">{p.error}</p>}

        <button type="submit" disabled={!ready || p.busy}
          className="w-full brand-gradient rounded-full py-4 px-6 text-white font-medium text-[1rem] flex items-center justify-center gap-2 transition-opacity shadow-[0_0_24px_rgba(123,107,191,0.35)] disabled:opacity-40 disabled:cursor-not-allowed">
          {p.busy && <Loader2 size={16} className="animate-spin" />}
          {p.playMode === "local" ? "Deal the cards" : p.playMode === "create" ? "Create room" : "Join room"}
        </button>
      </form>
    </main>
  );
}
