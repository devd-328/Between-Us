import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, X, Send } from "lucide-react";
import { db } from "@/lib/firebase";
import { encrypt } from "@/lib/chatCrypto";
import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore";
import VoiceControls from "@/components/VoiceControls";
import { CALL_MINUTES } from "@/lib/limits";
import { ChatMessage } from "@/hooks/useChat";

const GROUP_GAP = 5 * 60 * 1000;
const sameGroup = (a?: ChatMessage, b?: ChatMessage) =>
  !!a && !!b && a.senderName === b.senderName && b.timestamp.toMillis() - a.timestamp.toMillis() < GROUP_GAP;
const timeOf = (m: ChatMessage) => m.timestamp.toDate().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

interface ChatOverlayProps {
  roomId: string;
  secret: string;
  currentPlayerName: string;
  otherPlayerName: string;
  playerRole: "p1" | "p2";
  inVoice: boolean;
  otherInVoice: boolean;
  messages: ChatMessage[];
  question?: string; // shown above the messages when the chat covers the card
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatOverlay({ roomId, secret, currentPlayerName, otherPlayerName, playerRole, inVoice, otherInVoice, messages, question, isOpen, onClose }: ChatOverlayProps) {
  const [newMessage, setNewMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [newBelow, setNewBelow] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const atBottom = useRef(true);
  const wasOpen = useRef(isOpen);

  const scrollToEnd = () => { if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight; };

  useLayoutEffect(() => {
    const justOpened = isOpen && !wasOpen.current;
    wasOpen.current = isOpen;
    if (!isOpen) return;
    atBottom.current = true;
    scrollToEnd();
    // Only when the player opens it: on wide screens the chat starts open and must not take the focus.
    // Not on phones, where it would open the keyboard over the messages.
    if (justOpened && window.matchMedia("(hover: hover)").matches) inputRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  // Follow new messages, but never pull the player away from older ones they are reading
  const last = messages.at(-1);
  const lastId = last?.id;
  const lastIsMine = last?.senderName === currentPlayerName;
  useLayoutEffect(() => {
    if (!lastId) return;
    if (atBottom.current || lastIsMine) scrollToEnd();
    else setNewBelow(true);
  }, [lastId, lastIsMine]);

  // The list gets shorter when the keyboard opens or the message box grows
  useEffect(() => {
    if (!listRef.current) return;
    const observer = new ResizeObserver(() => { if (atBottom.current) scrollToEnd(); });
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, []);

  // Phone keyboards cover the page instead of resizing it, so fit the panel into the part that is still visible
  useEffect(() => {
    const view = window.visualViewport;
    const panel = panelRef.current;
    if (!isOpen || !view || !panel) return;
    const fit = () => {
      if (view.scale > 1.01) return; // zoomed in by the player, not the keyboard
      panel.style.setProperty("--view-top", `${view.offsetTop}px`);
      panel.style.setProperty("--view-height", `${view.height}px`);
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
      panel.style.removeProperty("--view-top");
      panel.style.removeProperty("--view-height");
    };
  }, [isOpen]);

  // Grow with the message, up to the max height in the class
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight + 2}px`; // 2 for the border
  }, [newMessage]);

  const sendMessage = async () => {
    const text = newMessage.trim();
    if (!text) return;
    setNewMessage("");
    setFailed(false);
    inputRef.current?.focus(); // keeps the phone keyboard open for the next message
    try {
      const message = doc(collection(db, "rooms", roomId, "messages"));
      await setDoc(message, {
        text: await encrypt(secret, message.id, currentPlayerName, text),
        senderName: currentPlayerName,
        timestamp: serverTimestamp()
      });
    } catch (e) {
      console.error(e);
      setFailed(true);
      setNewMessage(now => now || text); // give the text back, unless they already started another
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="docked:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
        )}
      </AnimatePresence>
      {/* Stays mounted while closed: unmounting VoiceControls would hang up the call */}
      <aside
        ref={panelRef}
        inert={!isOpen}
        aria-label={`Chat with ${otherPlayerName}`}
        onKeyDown={e => { if (e.key === "Escape") onClose(); }}
        className={`fixed top-(--view-top,0px) right-0 h-(--view-height,100dvh) w-full min-[480px]:max-w-sm bg-bg-base border-l border-card-border z-[101] flex flex-col transition-[translate] duration-300 motion-reduce:transition-none docked:top-[calc(var(--view-top,0px)+1.25rem)] docked:right-[max(1.25rem,calc(50%-700rem/17))] docked:h-[calc(var(--view-height,100dvh)-2.5rem)] docked:max-w-[22rem] docked:rounded-2xl docked:border docked:overflow-hidden ${isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full docked:translate-x-[100vw]"}`}
      >
        <div className="pl-5 pr-3 py-3 border-b border-card-border flex items-center justify-between gap-3 bg-bg-panel">
          <h2 className="min-w-0 truncate font-semibold text-[1rem] text-text-main">{otherPlayerName}</h2>
          <div className="flex items-center gap-2 shrink-0">
            <VoiceControls roomId={roomId} playerRole={playerRole} otherInVoice={otherInVoice} />
            <button onClick={onClose} aria-label="Close chat" className="p-3 text-text-muted hover:text-text-main transition-colors rounded-full hover:bg-white/5">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* No setting can remove the echo between two devices in one room */}
        {inVoice && (
          <p className="shrink-0 px-5 py-2 border-b border-card-border bg-bg-panel text-[0.8rem] text-text-muted">Calls last up to {CALL_MINUTES} minutes. Hear an echo? You both need headphones.</p>
        )}

        {question && (
          <p className="docked:hidden shrink-0 max-h-[30%] overflow-y-auto px-5 py-3 border-b border-card-border bg-bg-elevated font-serif text-[1.15rem] leading-snug text-text-main">{question}</p>
        )}

        <div className="relative flex-1 min-h-0">
          <div
            ref={listRef}
            role="log"
            aria-label="Messages"
            tabIndex={0}
            onScroll={e => {
              const { scrollHeight, scrollTop, clientHeight } = e.currentTarget;
              atBottom.current = scrollHeight - scrollTop - clientHeight < 60;
              if (atBottom.current) setNewBelow(false);
            }}
            className="h-full overflow-y-auto overscroll-contain px-4 py-5 flex flex-col"
          >
            {messages.length === 0 && (
              <p className="m-auto text-text-muted text-[0.95rem] text-center text-balance">No messages yet. Say hi to {otherPlayerName}.</p>
            )}
            {messages.map((msg, i) => {
              const isMe = msg.senderName === currentPlayerName;
              const starts = !sameGroup(messages[i - 1], msg);
              const ends = !sameGroup(msg, messages[i + 1]);
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"} ${starts ? "mt-4 first:mt-0" : "mt-1"}`}>
                  <span className="sr-only">{isMe ? "You" : msg.senderName}:</span>
                  <p className={`px-4 py-2.5 rounded-2xl max-w-[85%] text-[0.95rem] leading-snug whitespace-pre-wrap [overflow-wrap:anywhere] text-text-main border ${isMe ? "bg-accent/30 border-accent/40" : "bg-bg-elevated border-card-border"} ${ends ? isMe ? "rounded-br-sm" : "rounded-bl-sm" : ""} ${msg.pending ? "opacity-60" : ""}`}>
                    {msg.text}
                  </p>
                  {(ends || msg.pending) && (
                    <span className="text-[0.7rem] text-text-dim mt-1 px-1">{msg.pending ? "Sending…" : timeOf(msg)}</span>
                  )}
                </div>
              );
            })}
          </div>
          {newBelow && (
            <button onClick={scrollToEnd} className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-accent/40 bg-bg-elevated px-4 py-2.5 text-[0.85rem] text-accent-alt shadow-lg">
              <ArrowDown size={16} /> New message
            </button>
          )}
        </div>

        <form onSubmit={e => { e.preventDefault(); sendMessage(); }} className="p-3 border-t border-card-border bg-bg-panel">
          {failed && <p role="alert" className="text-rose text-[0.85rem] px-2 pb-2">Message not sent. Check your connection and send it again.</p>}
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              rows={1}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={e => {
                if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
                e.preventDefault();
                sendMessage();
              }}
              maxLength={2000}
              enterKeyHint="send"
              aria-label={`Message ${otherPlayerName}`}
              placeholder="Type a message"
              className="flex-1 min-w-0 max-h-36 resize-none bg-bg-base border border-card-border rounded-3xl py-2.5 px-4 text-text-main text-[1rem] leading-normal outline-none focus:border-accent transition-colors placeholder:text-text-dim"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!newMessage.trim()}
              onMouseDown={e => e.preventDefault()} // or the phone keyboard closes on every message
              className="brand-gradient shrink-0 w-12 h-12 flex items-center justify-center text-white rounded-full transition-opacity disabled:opacity-40"
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      </aside>
    </>
  );
}
