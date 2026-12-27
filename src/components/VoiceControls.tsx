"use client";

import { Phone, Loader2, Users } from "lucide-react";
import Dialog from "@/components/Dialog";
import { db } from "@/lib/firebase";
import { CALL_MINUTES } from "@/lib/limits";
import { doc, updateDoc } from "firebase/firestore";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const spinner = <Loader2 className="w-4 h-4 animate-spin" />;
const loadCall = () => import("./VoiceCall");
const VoiceCall = dynamic(loadCall, { ssr: false, loading: () => spinner });

const NOTICES = {
  failed: { title: "The call did not start", text: "Check your connection and try again. The chat still works." },
  full: { title: "No calls left this month", text: "Voice calls start again next month. The game and the chat still work." },
  timeUp: { title: "The call has ended", text: `Calls last up to ${CALL_MINUTES} minutes. Press the call button to start another one.` },
};

// Replace this with your actual Agora App ID in production
const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID || "";

export default function VoiceControls({ roomId, playerRole, otherInVoice }: { roomId: string, playerRole: "p1" | "p2", otherInVoice: boolean }) {
  const [token, setToken] = useState<string | null>(null); // set for as long as the call lasts
  const [isStarting, setIsStarting] = useState(false);
  const [notice, setNotice] = useState<keyof typeof NOTICES | null>(null);
  const joined = !!token;
  const replaced = useRef(false); // in the call from another tab, which now keeps the status in the room

  useEffect(() => {
    if (!roomId) return;
    const updateVoiceStatus = async (status: boolean) => {
      try {
        await updateDoc(doc(db, "rooms", roomId), {
          [playerRole === "p1" ? "v1" : "v2"]: status
        });
      } catch (e) {
        console.error("Failed to update voice status", e);
      }
    };

    if (!replaced.current) updateVoiceStatus(joined);

    return () => {
      if (!replaced.current) updateVoiceStatus(false);
    };
  }, [joined, roomId, playerRole]);

  const join = async () => {
    if (!appId) {
      console.error("Agora: Missing App ID. Please set NEXT_PUBLIC_AGORA_APP_ID in your .env file.");
      setNotice("failed");
      return;
    }
    setIsStarting(true);
    try {
      // Loaded here as well, so a lost connection shows the message below instead of breaking the page
      const [res] = await Promise.all([fetch(`/api/token?channelName=${roomId}`), loadCall()]);
      if (res.status === 429) return setNotice("full");
      const data = await res.json();
      if (!data.token) throw new Error(data.error || "Failed to get token");
      replaced.current = false;
      setToken(data.token);
    } catch (e) {
      console.error("The call did not start:", e);
      setNotice("failed");
    } finally {
      setIsStarting(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      {notice && <Dialog {...NOTICES[notice]} onClose={() => setNotice(null)} />}
      {/* Other user status */}
      {otherInVoice && !joined && (
        <div className="flex items-center gap-2 px-2 py-1 bg-green-500/10 border border-green-500/20 rounded-full animate-pulse">
          <Users size={12} className="text-green-500" />
          <span className="text-[0.6rem] text-green-500 font-bold uppercase tracking-tighter">Partner in Voice</span>
        </div>
      )}

      {token ? (
        <VoiceCall appId={appId} roomId={roomId} token={token} uid={playerRole === "p1" ? 1 : 2}
          onLeave={() => setToken(null)} onReplaced={() => { replaced.current = true; setToken(null); }}
          onTimeUp={() => { setToken(null); setNotice("timeUp"); }} />
      ) : (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={join}
          disabled={isStarting}
          className="w-10 h-10 flex items-center justify-center rounded-full border transition-all bg-green-500/20 text-green-500 border-green-500/40 hover:bg-green-500/30 disabled:opacity-50"
          title="Join Voice Call"
        >
          {isStarting ? spinner : <Phone size={18} />}
        </motion.button>
      )}
    </div>
  );
}
