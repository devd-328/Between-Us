import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

export interface ChatMessage {
  id: string;
  text: string;
  senderName: string;
  timestamp: unknown;
}

export function useChat(roomId: string | null, isOpen: boolean) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [lastViewedCount, setLastViewedCount] = useState(0);
  if (isOpen && lastViewedCount !== messages.length) setLastViewedCount(messages.length);
  const unreadCount = isOpen ? 0 : messages.length - lastViewedCount;

  useEffect(() => {
    if (!roomId) return;

    const q = query(collection(db, "rooms", roomId, "messages"), orderBy("timestamp", "asc"));
    const unsub = onSnapshot(q, (snap) => {
      const msgs: ChatMessage[] = [];
      snap.forEach(d => {
        msgs.push({ id: d.id, ...d.data() } as ChatMessage);
      });
      setMessages(msgs);
    });

    return () => {
      unsub();
      setMessages([]);
      setLastViewedCount(0);
    };
  }, [roomId]);

  useEffect(() => {
    if (unreadCount > 0) playNotificationSound();
  }, [unreadCount]);

  return { messages, unreadCount };
}

function playNotificationSound() {
  if (typeof window === "undefined") return;
  try {
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, audioContext.currentTime); // A5
    oscillator.frequency.exponentialRampToValueAtTime(440, audioContext.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
  } catch (e) {
    console.warn("Failed to play notification sound", e);
  }
}
