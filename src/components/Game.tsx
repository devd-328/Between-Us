"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import BackButton from "@/components/BackButton";
import Dialog from "@/components/Dialog";
import FlipCard, { heatOf } from "@/components/FlipCard";
import GameSetup, { DECK_BESIDE, DeckCard, type GameType, type PlayMode } from "@/components/GameSetup";
import ChatOverlay from "@/components/ChatOverlay";
import { DELETED, deleteChat, useChat } from "@/hooks/useChat";
import { useWakeLock } from "@/hooks/useWakeLock";
import { newSecret, roomCodeOf, secretIn } from "@/lib/chatCrypto";
import { chatText, saveText } from "@/lib/chatFile";
import { forgetGame, keepGame, keptGame } from "@/lib/keptGame";
import { CARD_BY_ID, CHOOSE, END, QUESTIONS, cardId, cardPlayer, drawCard, questionPool, readScores, shuffle, truthOrDarePool, withResult, type Level, type Question } from "@/lib/questions";
import { db } from "@/lib/firebase";
import { FirebaseError } from "firebase/app";
import { doc, updateDoc, onSnapshot, getDoc, increment, writeBatch } from "firebase/firestore";
import { ArrowLeft, Download, Share2, Bookmark, BookmarkCheck, Layers, Users, Flame, SkipForward, MessageCircle, Phone, X } from "lucide-react";

const FILTERS = ["ALL", "FUN", "WHAT IF", "DEEP", "US", "LATE NIGHT"];

const HOME = [
  { id: "truth-dare", icon: Flame, title: "Truth or Dare", text: "Pick one. It gets braver every round.", look: "[--heat:var(--heat-5)] docked:-rotate-3" },
  { id: "questions", icon: Users, title: "Question Cards", text: "Take turns, two players, one deck.", look: "[--heat:var(--heat-3)] docked:-translate-y-3" },
  { id: "browse", icon: Layers, title: "Browse", text: "Flip through the cards on your own.", look: "[--heat:var(--heat-1)] docked:rotate-3" },
] as const;

// A small rule under each revealed question, so the listening player has a part too
const TWISTS = [
  (a: string, b: string) => `${b}, guess what ${a} will say first.`,
  (a: string) => `${a}, say the first thing that comes to mind.`,
  (_: string, b: string) => `${b} gets one follow-up question.`,
  (a: string, b: string) => `When ${a} is done, ${b} answers it too.`,
  (a: string, b: string) => `${b}, is ${a} telling the whole truth?`,
];

type Mode = "splash" | "browse" | "game";
type Move = Partial<{ history: string[]; histPos: number; player: 1 | 2; flipped: boolean }>;


const pill = "text-[0.85rem] border rounded-full px-3 min-[360px]:px-4 py-3 whitespace-nowrap transition-colors flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed";
const quiet = "border-card-border text-text-muted hover:text-text-main hover:border-text-dim";
const main = "brand-gradient border-transparent text-white font-medium shadow-[0_0_20px_rgba(123,107,191,0.3)]";
const corner = "absolute top-6 z-20 text-text-dim hover:text-text-main transition-colors p-3 rounded-full hover:bg-white/5";

// Wide screens keep the chat beside the card. Same query as the docked variant in globals.css
const DOCKED = "(min-width: 1024px) and (min-height: 521px)";
const isDocked = () => window.matchMedia(DOCKED).matches;

// Phones get their share menu for the invite. Computers have one too, but copying is quicker there
const canShare = () => window.matchMedia("(pointer: coarse)").matches && !!navigator.share;

export default function Game() {
  return (
    <MotionConfig reducedMotion="user">
      <Home />
    </MotionConfig>
  );
}

function Home() {
  const [mode, setMode] = useState<Mode>("splash");
  const [restored, setRestored] = useState(false);

  // Browse state
  const [deck, setDeck] = useState<Question[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [browseIdx, setBrowseIdx] = useState(0);
  const [browseFlipped, setBrowseFlipped] = useState(false);
  const [saved, setSaved] = useState<Question[]>([]);

  // Setup state
  const [gameType, setGameType] = useState<GameType>("questions");
  const [playMode, setPlayMode] = useState<PlayMode>("local");
  const [level, setLevel] = useState<Level>("random");
  const [myName, setMyName] = useState("");
  const [inviteLink, setInviteLink] = useState("");
  const [onlineLoading, setOnlineLoading] = useState(false);
  const [roomError, setRoomError] = useState<string | null>(null);

  // Game state
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [gameStarted, setGameStarted] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [histPos, setHistPos] = useState(-1);
  const [flipped, setFlipped] = useState(false);
  const [player, setPlayer] = useState<1 | 2>(1);
  const [inviteText, setInviteText] = useState("Invite");
  const [onlineRoomId, setOnlineRoomId] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null); // always set together with the room
  const [isHost, setIsHost] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [voice, setVoice] = useState({ p1: false, p2: false }); // who is in the call
  const [deleteFailed, setDeleteFailed] = useState(false);
  // The question on screen. A game type means: leave the open game and start this one
  const [asking, setAsking] = useState<"leave" | "delete" | GameType | null>(null);


  // ── Restore on first client render: this tab's game after a refresh, or the one kept from a closed tab ──
  /* eslint-disable react-hooks/set-state-in-effect -- must run after hydration, the server has no sessionStorage or shuffle */
  useEffect(() => {
    setDeck(shuffle(QUESTIONS));
    const room = new URLSearchParams(window.location.search).get("room");
    try {
      setSaved(JSON.parse(localStorage.getItem("bu_saved") ?? "[]"));
      const tab = JSON.parse(sessionStorage.getItem("bu_state2") ?? "null");
      const s = tab ?? keptGame() ?? {};
      // Names belong to one game. A player who reopens the invite needs the same name to rejoin.
      const running = s.gameStarted || s.onlineRoomId;
      if (s.myName && (room ? tab || (s.gameStarted && s.onlineRoomId === room) : running)) setMyName(s.myName);
      // An invite link always wins over the game this tab was in
      // A room without a secret is from before the chat was encrypted
      if (s.mode && !room && (!s.onlineRoomId || s.secret)) {
        if (tab) setMode(s.mode); // a new tab starts on the menu, which offers to continue
        if (running) { setP1(s.p1); setP2(s.p2); }
        setGameType(s.gameType);
        setGameStarted(s.gameStarted);
        setPlayer(s.player);
        setPlayMode(s.playMode);
        setLevel(s.level);
        setHistory(s.history);
        setHistPos(s.histPos);
        setOnlineRoomId(s.onlineRoomId);
        setSecret(s.secret);
        setIsHost(s.isHost);
        setChatOpen(tab?.mode === "game" && isDocked());
      }
    } catch { /* ignore private/incognito */ }
    if (room) {
      setPlayMode("join");
      setInviteLink(window.location.href);
      setMode("game");
    }
    setRestored(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // ── Persist, but never before the restore above has run ──
  useEffect(() => {
    if (!restored) return;
    try { localStorage.setItem("bu_saved", JSON.stringify(saved)); } catch { /* private window */ }
  }, [restored, saved]);
  useEffect(() => {
    if (!restored) return;
    const state = { mode, myName, p1, p2, gameType, gameStarted, player, playMode, level, history, histPos, onlineRoomId, secret, isHost };
    try { sessionStorage.setItem("bu_state2", JSON.stringify(state)); } catch { /* private window */ }
    if (gameStarted || onlineRoomId) keepGame(state);
  }, [restored, mode, myName, p1, p2, gameType, gameStarted, player, playMode, level, history, histPos, onlineRoomId, secret, isHost]);

  // ── The phone's Back button goes to the previous screen instead of leaving the site ──
  useEffect(() => {
    const onPop = (e: PopStateEvent) => { setMode(e.state?.mode ?? "splash"); setChatOpen(e.state?.mode === "game" && isDocked()); setAsking(null); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const goTo = (m: Mode) => {
    window.history.pushState({ mode: m }, "");
    setMode(m);
    window.scrollTo(0, 0);
  };

  // Where the chat covers the card it gets its own history entry, so the Back button closes it
  const openChat = () => {
    if (!isDocked()) window.history.pushState({ mode: "game", chat: true }, "");
    setChatOpen(true);
  };
  const closeChat = () => {
    if (window.history.state?.chat) window.history.back();
    setChatOpen(false);
    chatButton.current?.focus({ preventScroll: true });
  };

  // Listen to Firestore for online rooms
  useEffect(() => {
    if (!onlineRoomId) return;
    const unsub = onSnapshot(doc(db, "rooms", onlineRoomId), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.p2 && data.p1) setGameStarted(true); // both joined
        setP1(data.p1 || "");
        if (data.p2) setP2(data.p2);
        setHistory(data.history || []);
        setHistPos(data.histPos ?? -1);
        setFlipped(data.flipped || false);
        setPlayer(data.player || 1);
        setVoice({ p1: !!data.v1, p2: !!data.v2 });
        if (data.intensityPref) setLevel(data.intensityPref);
      }
    });
    return () => unsub();
  }, [onlineRoomId]);

  // Derived
  const isTruthOrDare = history.length ? history[0] === CHOOSE : gameType === "truth-dare";
  const choosing = history[histPos] === CHOOSE;
  const ended = history[histPos] === END;
  const gameQ = CARD_BY_ID.get(cardId(history[histPos])) ?? null;
  const { done, passed, skipped } = readScores(history.slice(0, Math.max(histPos, 0)));
  const filtered = filter === "ALL" ? deck : deck.filter(q => q.displayCategory === filter);
  const browseQ = filtered[browseIdx] ?? null;
  const isSaved = (q: Question) => saved.some(s => s.id === q.id);
  const isMyTurn = !onlineRoomId || player === (isHost ? 1 : 2);
  const p1Label = p1.trim() || "Player 1";
  const p2Label = p2.trim() || "Player 2";
  const totalDone = done[0] + done[1];
  const passedWord = isTruthOrDare ? "passed" : "skipped";
  const { messages, unreadCount, preview } = useChat(onlineRoomId, secret, isHost ? p1Label : p2Label, chatOpen);
  const [inVoice, otherInVoice] = isHost ? [voice.p1, voice.p2] : [voice.p2, voice.p1];
  useWakeLock(mode === "game" && gameStarted && !ended);
  const hasChat = !!onlineRoomId && messages.some(m => m.text !== DELETED);
  const chatButton = useRef<HTMLButtonElement>(null);
  const [active, other] = player === 1 ? [p1Label, p2Label] : [p2Label, p1Label];

  const toggleSave = (q: Question) =>
    setSaved(prev => prev.some(s => s.id === q.id) ? prev.filter(s => s.id !== q.id) : [...prev, q]);

  const showBrowse = (idx: number) => { setBrowseIdx(idx); setBrowseFlipped(false); };

  // Every change to a running game goes through here: to the room when online, to this device when not
  const play = (move: Move) => {
    if (onlineRoomId) {
      updateDoc(doc(db, "rooms", onlineRoomId), move).catch(console.error);
      return;
    }
    if (move.history) setHistory(move.history);
    if (move.histPos !== undefined) setHistPos(move.histPos);
    if (move.player) setPlayer(move.player);
    if (move.flipped !== undefined) setFlipped(move.flipped);
  };

  const show = (id: string, nextPlayer: 1 | 2, result?: "done" | "passed") => {
    const current = history[histPos];
    play({
      history: [...history.slice(0, histPos), result ? withResult(current, player, result) : current, id],
      histPos: histPos + 1, player: nextPlayer, flipped: false,
    });
  };

  const nextId = (skippedNow: string[]) => isTruthOrDare ? CHOOSE : drawCard(questionPool(level), history, skippedNow);

  const nextGame = () => show(nextId(skipped), player === 1 ? 2 : 1, "done");

  // Skip: the turn stays, and the skipped card can come back later
  const skipGame = () => { if (gameQ) show(nextId([...skipped, gameQ.id]), player, "passed"); };

  const prevGame = () => play({ histPos: histPos - 1, player: cardPlayer(history[histPos - 1]) ?? player, flipped: false });

  const choose = (pick: "truth" | "dare") =>
    show(drawCard(truthOrDarePool(pick, level, history, !!onlineRoomId), history, skipped), player);

  const firstId = () => isTruthOrDare ? CHOOSE : drawCard(questionPool(level), [], []);

  const endGame = () => play({ history: [...history.slice(0, histPos + 1), END], histPos: histPos + 1 });
  const keepPlaying = () => play({ histPos: histPos - 1 });
  const playAgain = () => play({ history: [firstId()], histPos: 0, player: 1, flipped: false });

  const clearNames = () => { setP1(""); setP2(""); setMyName(""); };

  const resetGame = () => {
    forgetGame();
    clearNames();
    setGameStarted(false);
    setOnlineRoomId(null);
    setSecret(null);
    setHistory([]);
    setHistPos(-1);
    setFlipped(false);
    setPlayer(1);
    setChatOpen(false);
    setRoomError(null);
    setDeleteFailed(false);
  };

  const removeChat = async () => {
    if (!onlineRoomId || !secret) return;
    setDeleteFailed(false);
    try {
      await deleteChat(onlineRoomId, secret, isHost ? p1Label : p2Label);
    } catch (e) {
      console.error(e);
      setDeleteFailed(true); // the messages come back on their own
    }
  };

  const openSetup = (type: GameType) => {
    setGameType(type);
    setChatOpen(isDocked());
    goTo("game");
  };

  const openGame = (type: GameType) => {
    const running = gameStarted || onlineRoomId;
    if (running && isTruthOrDare !== (type === "truth-dare")) return setAsking(type);
    if (!running) { setLevel("random"); clearNames(); }
    openSetup(type);
  };

  const invite = async (link: string) => {
    if (canShare()) {
      try {
        return await navigator.share({ title: "Between Us", url: link });
      } catch (e) {
        if (e instanceof Error && e.name === "AbortError") return; // they closed the menu
        console.error(e);
      }
    }
    try {
      await navigator.clipboard.writeText(link);
      setInviteText("Link copied!");
    } catch {
      setInviteText("Copy failed");
    }
    setTimeout(() => setInviteText("Invite"), 2000);
  };

  const enterRoom = (roomId: string, roomSecret: string, host: boolean) => {
    // The invite is used up: a refresh should return to this room, not to the join form.
    // This also takes the secret out of the address bar.
    window.history.replaceState({ mode: "game" }, "", window.location.pathname);
    setIsHost(host);
    setChatOpen(isDocked());
    setOnlineRoomId(roomId);
    setSecret(roomSecret);
  };

  const handleCreateRoom = async () => {
    setOnlineLoading(true);
    setRoomError(null);
    try {
      const roomSecret = newSecret();
      const roomId = await roomCodeOf(roomSecret);
      const now = new Date();
      const batch = writeBatch(db);
      // The rules refuse the room when it is not counted, or when today is full
      batch.set(doc(db, "limits", `games-${now.getUTCFullYear()}-${now.getUTCMonth() + 1}-${now.getUTCDate()}`), { count: increment(1), room: roomId }, { merge: true });
      batch.set(doc(db, "rooms", roomId), {
        p1: myName.trim(),
        p2: "",
        history: [firstId()],
        histPos: 0,
        flipped: false,
        player: 1,
        intensityPref: level
      });
      await batch.commit();
      enterRoom(roomId, roomSecret, true);
    } catch (e) {
      console.error(e);
      setRoomError(e instanceof FirebaseError && e.code === "permission-denied"
        ? "Today’s online games are all taken. Play on one device, or try again tomorrow."
        : "Could not create the room. Please try again.");
    } finally {
      setOnlineLoading(false);
    }
  };

  const handleJoinRoom = async () => {
    const roomSecret = secretIn(inviteLink);
    if (!roomSecret) return setRoomError("That link is not complete. Ask your partner to copy it again, and paste all of it.");
    setOnlineLoading(true);
    setRoomError(null);
    const name = myName.trim();
    try {
      const roomId = await roomCodeOf(roomSecret);
      const roomRef = doc(db, "rooms", roomId);
      const room = (await getDoc(roomRef)).data();
      const host = room?.p1 === name;
      if (!room) {
        setRoomError("Room not found. Ask your partner for a new link.");
      } else if (host && !room.p2) {
        setRoomError("The host already uses that name. Please pick another."); // chat tells players apart by name
      } else if (!host && room.p2 && room.p2 !== name) {
        setRoomError("This room is full. To rejoin, use the same name as before.");
      } else {
        // Once both seats are taken, the host's name can only be the host coming back
        if (!host) await updateDoc(roomRef, { p2: name });
        enterRoom(roomId, roomSecret, host);
      }
    } catch (e) {
      console.error(e);
      setRoomError("Could not join the room. Please try again.");
    } finally {
      setOnlineLoading(false);
    }
  };

  const startLocalGame = () => {
    setHistory([firstId()]);
    setHistPos(0);
    setFlipped(false);
    setPlayer(1);
    setGameStarted(true);
  };

  // ── SPLASH ──────────────────────────────────────────────────────
  if (mode === "splash") {
    const peek = deck[0];
    return (
      <main className="flex flex-col items-center justify-center min-h-dvh px-5 py-12 relative z-10 w-full max-w-[calc(460rem/17)] docked:max-w-(--page-max) docked:px-(--page-x) docked:pt-24 mx-auto text-center">
        <h1 className="whitespace-nowrap text-[clamp(1.9rem,10.5vw,2.9rem)] font-black tracking-[0.12em] uppercase brand-gradient-text leading-none docked:absolute docked:top-9 docked:left-(--page-x) docked:text-[1.1rem]"><Link href="/">Between Us</Link></h1>
        <p className="text-text-muted mt-4 docked:mt-0 docked:mb-14 docked:font-serif docked:text-[2.8rem] docked:leading-tight docked:text-text-main">What are you two playing?</p>

        {/* A half-hidden question from today's shuffle */}
        <div className="docked:hidden h-24 my-8 w-full flex items-center justify-center">
          {peek && (
            <motion.button
              initial={{ opacity: 0, y: 30, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              onClick={() => { setFilter("ALL"); showBrowse(0); goTo("browse"); }}
              aria-label="See tonight's question"
              className="card-face !relative !inset-auto !p-5 w-full max-w-[340px] text-left"
              style={{ "--heat": heatOf(peek) } as React.CSSProperties}
            >
              <span className="font-serif text-[1.3rem] leading-snug text-text-main peek-fade">{peek.text}</span>
            </motion.button>
          )}
        </div>

        <div className="flex flex-col gap-3 w-full docked:grid docked:grid-cols-3 docked:gap-7 docked:max-w-[clamp(900px,60vw,calc(1200rem/17))]">
          {HOME.map(({ id, icon: Icon, title, text, look }) => {
            const running = id !== "browse" && (gameStarted || onlineRoomId) && isTruthOrDare === (id === "truth-dare");
            return (
              <button key={id}
                onClick={() => { if (id === "browse") { setDeck(shuffle); showBrowse(0); goTo("browse"); } else openGame(id); }}
                className={`${look} group w-full flex items-center gap-4 bg-bg-panel/70 border border-card-border rounded-2xl p-4 text-left transition-colors hover:border-accent hover:bg-bg-elevated docked:h-[clamp(260px,46dvh,calc(480rem/17))] docked:flex-col docked:items-start docked:rounded-[22px] docked:p-7 docked:bg-bg-panel docked:bg-linear-to-b docked:from-(--heat)/20 docked:to-transparent docked:to-65% docked:border-(--heat)/45 docked:hover:border-(--heat) docked:hover:-translate-y-5 docked:transition-[translate,border-color] docked:duration-300 motion-reduce:transition-none`}>
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${id === "truth-dare" ? "bg-rose/15 text-rose" : "bg-accent/15 text-accent-alt"}`}><Icon size={22} /></span>
                <span className="flex-1 docked:flex-none docked:mt-auto">
                  <span className="block text-[1.05rem] font-semibold text-text-main docked:mb-2 docked:font-serif docked:font-normal docked:text-[2rem] docked:leading-tight">{title}</span>
                  <span className="block text-[0.85rem] text-text-muted docked:text-balance">{running ? "Continue your game" : text}</span>
                </span>
                <span aria-hidden className="docked:hidden text-text-dim transition-transform group-hover:translate-x-1">→</span>
              </button>
            );
          })}
        </div>
        <Link href="/feedback" className="mt-8 docked:absolute docked:top-6 docked:right-[calc(var(--page-x)-1rem)] docked:mt-0 px-4 py-2 text-[0.85rem] text-text-muted hover:text-text-main underline underline-offset-4 transition-colors">Send feedback</Link>
        {(asking === "questions" || asking === "truth-dare") && (
          <Dialog title="Leave your other game?" text="You have another game open. Its score will be lost." yes="Start new game"
            onYes={() => { resetGame(); openSetup(asking); }} onClose={() => setAsking(null)} />
        )}
      </main>
    );
  }

  // ── BROWSE ──────────────────────────────────────────────────────
  if (mode === "browse") return (
    <main className="flex flex-col items-center min-h-dvh overflow-x-clip relative z-10 w-full max-w-[calc(460rem/17)] mx-auto px-5 pt-7 pb-16 docked:max-w-[calc(1120rem/17)] docked:pb-7 docked:grid docked:grid-cols-[minmax(0,1fr)_minmax(0,var(--card-w))_minmax(0,1fr)] docked:grid-rows-[auto_1fr] docked:gap-x-14 docked:items-center">
      {browseQ && <div className="heat-glow -z-10" style={{ "--heat": heatOf(browseQ) } as React.CSSProperties} />}
      <BackButton label="Back" onClick={() => goTo("splash")} />
      <h1 className="text-[1.4rem] font-extrabold tracking-[0.12em] uppercase brand-gradient-text h-11 flex items-center mb-5 docked:col-span-3 docked:justify-self-center">Between Us</h1>

      <div className="w-full flex gap-2 mb-7 overflow-x-auto pb-1 no-scrollbar docked:w-44 docked:flex-col docked:mb-0 docked:col-start-1 docked:row-start-2">
        {FILTERS.map(tab => (
          <button key={tab} aria-pressed={filter === tab} onClick={() => { setFilter(tab); showBrowse(0); }}
            className={`shrink-0 text-[0.78rem] tracking-[0.06em] rounded-full border px-4 py-2.5 transition-colors ${filter === tab ? "border-accent text-accent-alt bg-accent/15" : quiet}`}>{tab}</button>
        ))}
      </div>

      {browseQ && (
        <div className="w-full flex flex-col items-center docked:col-start-2 docked:row-start-2">
          <FlipCard key={browseQ.id} question={browseQ} isFlipped={browseFlipped} onFlip={() => setBrowseFlipped(f => !f)} />

          <div className="flex gap-3 mt-9 w-full max-w-(--card-w)">
            <button onClick={() => toggleSave(browseQ)} aria-pressed={isSaved(browseQ)} className={`${pill} ${isSaved(browseQ) ? "border-rose text-rose" : quiet}`}>
              {isSaved(browseQ) ? <BookmarkCheck size={16} /> : <Bookmark size={16} />} {isSaved(browseQ) ? "Saved" : "Save"}
            </button>
            <button onClick={() => showBrowse((browseIdx + 1) % filtered.length)} className={`${pill} ${main} flex-1`}>Next card →</button>
          </div>

          <div className="w-full max-w-(--card-w) h-[3px] mt-7 bg-card-border rounded-full overflow-hidden">
            <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${((browseIdx + 1) / filtered.length) * 100}%` }} />
          </div>
        </div>
      )}

      <section className={`w-full mt-10 docked:block docked:mt-0 docked:col-start-3 docked:row-start-2 ${saved.length ? "" : "hidden"}`}>
        <h2 className="text-[0.95rem] text-text-muted mb-3">Saved cards</h2>
        {!saved.length && <p className="text-[0.95rem] text-text-dim">Press Save on a card to keep it here.</p>}
        <ul className="flex flex-col gap-2 docked:max-h-[54dvh] docked:overflow-y-auto">
          {saved.map(q => (
            <li key={q.id} className="bg-bg-panel border border-card-border rounded-xl p-4 flex items-start gap-3">
              <div className="flex-1">
                <p className="font-serif text-[1.15rem] leading-snug text-text-main">{q.text}</p>
                <span className="text-[0.75rem] text-accent">{q.displayCategory}</span>
              </div>
              <button onClick={() => toggleSave(q)} aria-label={`Remove: ${q.text}`} className="text-text-dim hover:text-rose transition-colors p-2 -m-1"><X size={16} /></button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );

  // ── WAITING FOR PLAYER 2 ────────────────────────────────────────
  // Only reached in the browser, once a room is open
  const link = onlineRoomId ? `${window.location.origin}/play?room=${onlineRoomId}#${secret}` : "";
  if (!gameStarted && onlineRoomId && isHost) return (
    <main className={`flex flex-col items-center justify-center min-h-dvh px-5 py-20 relative z-10 w-full max-w-[calc(460rem/17)] mx-auto text-center ${DECK_BESIDE}`}>
      <BackButton label="Close room" onClick={resetGame} />
      <DeckCard gameType={isTruthOrDare ? "truth-dare" : "questions"} level={level} />
      <div className="w-full">
        <h1 className="font-serif text-[2.2rem] leading-tight font-light text-text-main mb-2">Your deck is ready</h1>
        <p className="text-text-muted mb-8 docked:mb-6">Send the link. The game starts when your partner joins.</p>
        <div className="w-full bg-bg-panel border border-card-border rounded-2xl p-7">
          <p className="text-[0.85rem] text-text-muted mb-2">Invite link</p>
          <p className="font-mono text-[0.95rem] leading-relaxed break-all select-all text-accent-alt mb-6">{link}</p>
          <button onClick={() => invite(link)} className={`${pill} ${main} w-full`}><Share2 size={16} /> {inviteText !== "Invite" ? inviteText : canShare() ? "Send invite link" : "Copy invite link"}</button>
        </div>
        <p className="mt-6 text-[0.85rem] text-text-dim animate-pulse">Waiting for your partner…</p>
      </div>
    </main>
  );

  // ── SETUP ───────────────────────────────────────────────────────
  if (!gameStarted) return (
    <GameSetup
      gameType={gameType} playMode={playMode} onPlayMode={m => { setPlayMode(m); setRoomError(null); }}
      p1={p1} onP1={setP1} p2={p2} onP2={setP2} myName={myName} onMyName={setMyName}
      inviteLink={inviteLink} onInviteLink={setInviteLink} level={level} onLevel={setLevel}
      error={roomError} busy={onlineLoading} onBack={() => goTo("splash")}
      onStart={playMode === "local" ? startLocalGame : playMode === "create" ? handleCreateRoom : handleJoinRoom}
    />
  );

  // ── GAME ────────────────────────────────────────────────────────
  return (
    <>
      {/* On wide screens the padding leaves room for the chat, which is fixed to the right */}
      <div className={`relative z-10 w-full docked:max-w-[calc(1400rem/17)] docked:mx-auto transition-[padding] duration-300 motion-reduce:transition-none ${onlineRoomId && chatOpen ? "docked:pr-[23.25rem]" : ""}`}>
      <main className="relative w-full overflow-x-clip max-w-[calc(460rem/17)] short:max-w-[820px] docked:max-w-none px-5 pt-7 pb-12 docked:pb-7 flex flex-col items-center min-h-dvh mx-auto">
        <div className="heat-glow -z-10" style={{ "--heat": gameQ ? heatOf(gameQ) : "var(--heat-2)" } as React.CSSProperties} />
        {!ended && <BackButton label="Leave game" onClick={() => setAsking("leave")} />}
        {onlineRoomId && (
          <button ref={chatButton} onClick={chatOpen ? closeChat : openChat} aria-expanded={chatOpen} aria-label={unreadCount ? `Open chat, ${unreadCount} unread` : chatOpen ? "Close chat" : "Open chat"} className={`${corner} right-2`}>
            <MessageCircle size={22} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 bg-rose text-bg-base text-[0.65rem] font-bold px-1 rounded-full min-w-[18px] h-[18px] flex items-center justify-center">{unreadCount}</span>
            )}
          </button>
        )}
        <h1 className="text-[1.2rem] font-extrabold tracking-[0.1em] uppercase brand-gradient-text h-11 flex items-center mb-5">{isTruthOrDare ? "Truth or Dare" : "Between Us"}</h1>
        {onlineRoomId && otherInVoice && !inVoice && !chatOpen && (
          <div role="status" className="max-w-full mb-5">
            <button onClick={openChat} className="max-w-full flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/15 px-4 py-2.5 text-[0.85rem] text-green-400">
              <Phone size={16} className="shrink-0" />
              <span className="truncate">{isHost ? p2Label : p1Label}</span>
              <span className="shrink-0 -ml-1">is in the call. Join in chat</span>
            </button>
          </div>
        )}

        {ended ? (
          <motion.section initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-(--card-w) my-auto py-6 docked:py-0 text-center">
            <div role="status">
              <h2 className="font-serif text-[2.2rem] leading-tight font-light text-text-main text-balance mb-2">That was the two of you</h2>
              <p className="text-text-muted mb-8 docked:mb-5">{totalDone === 1 ? "1 card" : `${totalDone} cards`} {isTruthOrDare ? "done" : "answered"} together.</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 mb-8 docked:mb-5">
              {([p1Label, p2Label]).map((name, i) => (
                <div key={i} className={`min-w-0 rounded-2xl border px-4 py-6 docked:py-3 ${i === 0 ? "bg-p1/15 border-p1/50 text-p1" : "bg-p2/15 border-p2/50 text-p2"}`}>
                  <dt className="truncate text-[0.95rem]">{name}</dt>
                  <dd className="text-[2.8rem] font-semibold leading-tight">{done[i]}</dd>
                  <dd className="text-[0.85rem] text-text-muted">{isTruthOrDare ? "done" : "answered"}, {passed[i]} {passedWord}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-3 docked:gap-2.5">
              <button onClick={playAgain} className={`${pill} ${main}`}>Play again</button>
              <button onClick={keepPlaying} className={`${pill} ${quiet}`}>Keep playing this game</button>
              <div className="flex gap-3">
                <button onClick={() => { resetGame(); goTo("splash"); }} className={`${pill} ${quiet} flex-1`}>Go home</button>
                {hasChat && (
                  <button onClick={() => saveText(chatText([p1Label, p2Label], messages), `between-us-chat-${new Date().toLocaleDateString("en-CA")}.txt`)} className={`${pill} ${quiet} flex-1`}><Download size={16} /> Save chat</button>
                )}
              </div>
              {hasChat && (
                <p className="text-[0.85rem] docked:leading-none text-text-muted">
                  Chats are kept until deleted.{" "}
                  <button onClick={() => setAsking("delete")} className="-my-2 py-2 underline underline-offset-4 hover:text-text-main transition-colors">Delete now</button>
                </p>
              )}
              {deleteFailed && <p role="alert" className="text-rose text-[0.85rem] docked:leading-none">The chat was not deleted. Please try again.</p>}
            </div>
          </motion.section>
        ) : <div className={`w-full flex flex-col items-center gap-6 short:flex-row short:justify-center short:gap-10 docked:my-auto docked:grid docked:justify-center docked:gap-y-4 docked:gap-x-[clamp(1.5rem,4vw,4.5rem)] docked:grid-rows-[auto_auto_minmax(3rem,auto)] ${onlineRoomId ? "docked:grid-cols-[minmax(0,13rem)_minmax(0,var(--card-w))]" : "docked:grid-cols-[minmax(0,15rem)_minmax(0,var(--card-w))_minmax(0,15rem)]"}`}>
          <div className="w-full max-w-(--card-w) flex flex-col items-center docked:col-start-2 docked:row-start-1">
            {choosing ? (
              <motion.div key={histPos} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="w-full text-center flex flex-col justify-center min-h-[clamp(300px,54dvh,calc(500rem/17))]">
                <p className="font-serif text-[1.9rem] leading-tight text-text-main mb-7" aria-live="polite">
                  {isMyTurn ? `${active}, truth or dare?` : `${active} is choosing…`}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {(["truth", "dare"] as const).map(pick => (
                    <button key={pick} onClick={() => choose(pick)} disabled={!isMyTurn}
                      style={{ "--heat": pick === "truth" ? "var(--heat-1)" : "var(--heat-5)" } as React.CSSProperties}
                      className={`card-face card-pattern !relative !inset-auto h-[clamp(170px,32dvh,calc(250rem/17))] items-center justify-center gap-2 transition-transform duration-300 enabled:hover:-translate-y-2 enabled:active:scale-95 disabled:opacity-50 ${pick === "truth" ? "-rotate-3" : "rotate-3"}`}>
                      <span className="font-serif text-[2rem] heat-text capitalize">{pick}</span>
                      <span className="text-[0.85rem] text-text-muted">{pick === "truth" ? "Say it" : "Do it"}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : gameQ
              ? <FlipCard key={`${histPos}-${gameQ.id}`} question={gameQ} isFlipped={flipped} onFlip={() => play({ flipped: !flipped })} disabled={!isMyTurn} />
              : <p className="text-text-muted py-20">This card is missing. Leave the game and start a new one.</p>}
          </div>

          <div className="w-full max-w-(--card-w) flex flex-col gap-4 docked:contents">
            <p className="docked:col-start-2 docked:row-start-2 docked:mt-3 min-h-[2.6em] flex items-center justify-center text-center text-[0.95rem] text-text-muted text-balance" aria-live="polite">
              {choosing || !gameQ ? "" : !flipped ? `${active}, this one is yours.`
                : gameQ.displayCategory === "DARE" ? `${other} decides if it counts.`
                : TWISTS[histPos % TWISTS.length](active, other)}
            </p>

            {gameQ && (
              <div className="flex gap-2 docked:col-start-2 docked:row-start-3">
                {!isTruthOrDare && (
                  <button onClick={prevGame} disabled={histPos <= 0 || !isMyTurn} aria-label="Previous card" className={`${pill} ${quiet}`}><ArrowLeft size={16} /></button>
                )}
                <button onClick={() => toggleSave(gameQ)} aria-pressed={isSaved(gameQ)} aria-label={isSaved(gameQ) ? "Remove from saved" : "Save card"} className={`${pill} ${isSaved(gameQ) ? "border-rose text-rose" : quiet}`}>
                  {isSaved(gameQ) ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                </button>
                <button onClick={skipGame} disabled={!isMyTurn} className={`${pill} ${quiet}`}><SkipForward size={16} /> {isTruthOrDare ? "Pass" : "Skip"}</button>
                <button onClick={nextGame} disabled={!isMyTurn || !flipped} className={`${pill} ${main} flex-1`}>{isTruthOrDare ? "Done" : "Next →"}</button>
              </div>
            )}

            {/* Whose turn it is, with each player's score. Tap a name to hand over the turn. */}
            <div className={`grid grid-cols-2 gap-2 ${onlineRoomId ? "docked:col-start-1 docked:row-start-1 docked:self-center docked:grid-cols-1 docked:gap-4" : "docked:contents"}`}>
              {([1, 2] as const).map(p => (
                <button key={p} aria-pressed={player === p} disabled={!isMyTurn} onClick={() => play({ player: p })}
                  className={`min-w-0 flex items-center justify-between gap-2 rounded-xl border px-4 py-3 transition-colors docked:flex-col docked:gap-1 docked:rounded-2xl ${onlineRoomId ? "docked:py-2" : `docked:py-6 docked:row-start-1 docked:self-center ${p === 1 ? "docked:col-start-1" : "docked:col-start-3"}`} ${player === p ? p === 1 ? "bg-p1/15 border-p1/50 text-p1" : "bg-p2/15 border-p2/50 text-p2" : "bg-bg-panel border-card-border text-text-dim"}`}>
                  <span className="truncate max-w-full text-[0.95rem]">{p === 1 ? p1Label : p2Label}</span>
                  <span className="font-bold text-[1.1rem] docked:text-[2.4rem] docked:leading-none docked:font-semibold">{done[p - 1]}</span>
                  <span className="hidden docked:block text-[0.85rem] text-text-muted">{isTruthOrDare ? "done" : "answered"}, {passed[p - 1]} {passedWord}</span>
                  <span className="hidden docked:block mt-2 text-[0.85rem]">{player === p ? "Playing now" : "Up next"}</span>
                </button>
              ))}
            </div>
            <p className="docked:hidden text-center text-[0.8rem] text-text-dim">{totalDone} {isTruthOrDare ? "done" : "answered"}, {passed[0] + passed[1]} {passedWord}</p>
            <button onClick={endGame} className={`self-center text-[0.85rem] text-text-muted hover:text-text-main underline underline-offset-4 px-4 py-2 transition-colors docked:absolute docked:top-7 ${onlineRoomId ? "docked:right-16" : "docked:right-3"}`}>End game</button>
          </div>
        </div>}
      </main>
      </div>

      <AnimatePresence>
        {preview && (
          <motion.button key={preview.id} onClick={openChat}
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed z-30 top-20 inset-x-5 mx-auto max-w-(--card-w) rounded-2xl border border-accent/40 bg-bg-elevated px-4 py-3 text-left shadow-lg">
            <span role="status">
              <span className="block truncate text-[0.8rem] text-accent-alt">{preview.senderName}</span>
              <span className="block line-clamp-2 [overflow-wrap:anywhere] text-[0.95rem] text-text-main">{preview.text}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {onlineRoomId && secret && (
        <ChatOverlay
          roomId={onlineRoomId}
          secret={secret}
          currentPlayerName={isHost ? p1Label : p2Label}
          otherPlayerName={isHost ? p2Label : p1Label}
          question={gameQ && flipped ? gameQ.text : undefined}
          playerRole={isHost ? "p1" : "p2"}
          inVoice={inVoice}
          otherInVoice={otherInVoice}
          messages={messages}
          isOpen={chatOpen}
          onClose={closeChat}
        />
      )}

      {asking === "leave" && <Dialog title="Leave this game?" text="The score will be lost." yes="Leave game" onYes={resetGame} onClose={() => setAsking(null)} />}
      {asking === "delete" && <Dialog title="Delete this chat?" text="It is deleted for both of you. This can’t be undone." yes="Delete chat" onYes={removeChat} onClose={() => setAsking(null)} />}
    </>
  );
}
