"use client";

import { Mic, MicOff, Volume2, VolumeX, PhoneOff, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AgoraRTC, {
  AgoraRTCProvider,
  useClientEvent,
  useRTCClient,
  useLocalMicrophoneTrack,
  useJoin,
  usePublish,
  useRemoteUsers,
  useRemoteAudioTracks,
} from "agora-rtc-react";

interface VoiceCallProps {
  appId: string;
  roomId: string;
  token: string;
  uid: number; // one for each player. The same player joining again replaces their old connection
  onLeave: () => void;
  onReplaced: () => void;
  onTimeUp: () => void;
}

// The call itself, and the only file that loads the large voice library. VoiceControls shows it after a tap on
// the call button. Taking it off the page hangs up, so every call starts with a fresh microphone.
export default function VoiceCall(props: VoiceCallProps) {
  // Safe without a window check: VoiceControls loads this component with ssr: false
  const [client] = useState(() => AgoraRTC.createClient({ mode: "rtc", codec: "vp8" }));

  return (
    <AgoraRTCProvider client={client}>
      <VoiceChannel {...props} />
    </AgoraRTCProvider>
  );
}

function VoiceChannel({ appId, roomId, token, uid, onLeave, onReplaced, onTimeUp }: VoiceCallProps) {
  const [micOn, setMicOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);

  const { isLoading: isJoining } = useJoin({ appid: appId, channel: roomId, token, uid });
  // Joined from another tab or phone. Staying in both would play the player's own voice back to them
  const client = useRTCClient();
  useClientEvent(client, "connection-state-change", (_state, _before, reason) => {
    if (reason === "UID_BANNED" || reason === "UID_CONFLICT") onReplaced();
  });
  useClientEvent(client, "token-privilege-did-expire", onTimeUp);
  const { localMicrophoneTrack, isLoading: isMicLoading } = useLocalMicrophoneTrack();
  usePublish([localMicrophoneTrack]);

  // Subscribe to remote users
  const remoteUsers = useRemoteUsers();
  const { audioTracks } = useRemoteAudioTracks(remoteUsers);

  // Leaving only closes a microphone that was already sending
  useEffect(() => () => localMicrophoneTrack?.close(), [localMicrophoneTrack]);

  // Handle local microphone mute/unmute
  useEffect(() => {
    if (localMicrophoneTrack) {
      localMicrophoneTrack.setMuted(!micOn);
    }
  }, [micOn, localMicrophoneTrack]);

  // Handle remote audio speaker mute/unmute
  useEffect(() => {
    audioTracks.forEach((track) => {
      // The hook only subscribes. Without play() the call connects but is silent.
      if (!track.isPlaying) track.play();
      // Safely set volume
      track.setVolume(speakerOn ? 100 : 0);
    });
  }, [audioTracks, speakerOn]);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onLeave}
        disabled={isJoining || isMicLoading}
        className="w-10 h-10 flex items-center justify-center rounded-full border transition-all bg-red-500/20 text-red-500 border-red-500/40 disabled:opacity-50"
        title="Leave Voice Call"
      >
        {isJoining ? <Loader2 className="w-4 h-4 animate-spin" /> : <PhoneOff size={18} />}
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setMicOn(!micOn)}
        className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all ${
          micOn
            ? "bg-[rgba(123,107,191,0.15)] text-accent border-accent/40"
            : "bg-bg-panel text-text-dim border-card-border hover:border-text-dim"
        }`}
        title={micOn ? "Mute Microphone" : "Unmute Microphone"}
      >
        {isMicLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-text-dim" />
        ) : micOn ? (
          <Mic size={18} />
        ) : (
          <MicOff size={18} />
        )}
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setSpeakerOn(!speakerOn)}
        className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all ${
          speakerOn
            ? "bg-[rgba(123,107,191,0.15)] text-accent border-accent/40"
            : "bg-bg-panel text-text-dim border-card-border hover:border-text-dim"
        }`}
        title={speakerOn ? "Mute Speaker" : "Unmute Speaker"}
      >
        {speakerOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </motion.button>
    </>
  );
}
