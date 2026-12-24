import { useState, useEffect, useEffectEvent } from "react";
import { db } from "@/lib/firebase";
import { collection, doc, onSnapshot, query, orderBy, serverTimestamp, writeBatch, type Timestamp } from "firebase/firestore";

export interface ChatMessage {
  id: string;
  text: string;
  senderName: string;
  timestamp: Timestamp;
  pending: boolean; // not on the server yet
}

// Left in the chat by whoever deleted it, so the other player knows it is not a fault
export const DELETED = "Deleted the chat.";

export async function deleteChat(roomId: string, myName: string, messages: ChatMessage[]) {
  const chat = collection(db, "rooms", roomId, "messages");
  // Firestore takes 500 changes at a time, and the note is one of them
  for (let i = 0; i < messages.length; i += 499) {
    const batch = writeBatch(db);
    messages.slice(i, i + 499).forEach(m => batch.delete(doc(chat, m.id)));
    if (i + 499 >= messages.length) batch.set(doc(chat), { text: DELETED, senderName: myName, timestamp: serverTimestamp() });
    await batch.commit();
  }
}

const seenKey = (roomId: string) => `bu_seen_${roomId}`;

export function useChat(roomId: string | null, myName: string, isOpen: boolean) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [preview, setPreview] = useState<ChatMessage | null>(null);
  // How many of the other player's messages were on screen. Kept through a refresh.
  const [seen, setSeen] = useState(0);
  const received = messages.filter(m => m.senderName !== myName).length;
  // It goes down when the chat is deleted, or new messages would not count as unread
  if (isOpen ? seen !== received : seen > received) setSeen(received);
  const unreadCount = isOpen ? 0 : Math.max(0, received - seen);

  useEffect(() => {
    if (!isOpen || !roomId) return;
    try { sessionStorage.setItem(seenKey(roomId), String(seen)); } catch { /* private window */ }
  }, [isOpen, roomId, seen]);

  const onReceive = useEffectEvent((message: ChatMessage) => {
    if (message.senderName === myName) return;
    if (!isOpen) setPreview(message);
    if (!isOpen || document.hidden) playSound();
  });

  useEffect(() => {
    if (!roomId) return;
    let ready = false; // false until the messages from before this visit have loaded

    const q = query(collection(db, "rooms", roomId, "messages"), orderBy("timestamp", "asc"));
    const unsub = onSnapshot(q, { includeMetadataChanges: true }, (snap) => {
      const all = snap.docs.map(d => ({
        ...d.data({ serverTimestamps: "estimate" }), id: d.id, pending: d.metadata.hasPendingWrites,
      }) as ChatMessage);
      setMessages(all);
      if (ready) {
        const added = snap.docChanges().filter(c => c.type === "added").at(-1);
        const message = added && all.find(m => m.id === added.doc.id);
        if (message) onReceive(message);
      } else if (!snap.metadata.fromCache) {
        ready = true;
        try { setSeen(Number(sessionStorage.getItem(seenKey(roomId)))); } catch { /* private window */ }
      }
    }, console.error);

    // Phones only allow sound after a tap
    window.addEventListener("pointerdown", unlockSound, { once: true });

    return () => {
      unsub();
      window.removeEventListener("pointerdown", unlockSound);
      setMessages([]);
      setPreview(null);
      setSeen(0);
    };
  }, [roomId]);

  useEffect(() => {
    if (!preview) return;
    const timer = setTimeout(() => setPreview(null), 6000);
    return () => clearTimeout(timer);
  }, [preview]);

  return { messages, unreadCount, preview: isOpen ? null : preview };
}

// One for the whole visit: browsers limit how many can exist
let audio: AudioContext | undefined;

function unlockSound() {
  try {
    audio ??= new AudioContext();
    audio.resume().catch(() => {});
  } catch { /* no sound on this browser */ }
}

function playSound() {
  if (audio?.state !== "running") return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(880, now); // A5
  oscillator.frequency.exponentialRampToValueAtTime(440, now + 0.1);
  gain.gain.setValueAtTime(0.1, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(now + 0.1);
}
