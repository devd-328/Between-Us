import { NextRequest, NextResponse } from "next/server";
import { RtcTokenBuilder, RtcRole } from "agora-token";
import { FirebaseError } from "firebase/app";
import { connectFirestoreEmulator, doc, getFirestore, increment, setDoc } from "firebase/firestore/lite";
import { app } from "@/lib/firebase";
import { CALL_MINUTES } from "@/lib/limits";

// The lite version sends one plain request, and fails at once instead of waiting for a connection
const db = getFirestore(app);
const emulator = process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR;
if (emulator) {
  const [host, port] = emulator.split(":");
  connectFirestoreEmulator(db, host, Number(port));
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const channelName = searchParams.get("channelName");

  if (!channelName) {
    return NextResponse.json({ error: "channelName is required" }, { status: 400 });
  }

  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID;
  const appCertificate = process.env.AGORA_APP_CERTIFICATE;

  if (!appId || !appCertificate) {
    console.error("Agora credentials missing in .env.local");
    return NextResponse.json({ error: "Agora credentials missing" }, { status: 500 });
  }

  try {
    const token = RtcTokenBuilder.buildTokenWithUid(
      appId,
      appCertificate,
      channelName,
      0, // uid = 0 means the SDK will assign a random one
      RtcRole.PUBLISHER,
      CALL_MINUTES * 60, // seconds from now, not a date. Agora ends the call then
      CALL_MINUTES * 60
    );

    // Counted before the token is handed out. The rules refuse it once this month is full
    const now = new Date();
    await setDoc(doc(db, "limits", `calls-${now.getUTCFullYear()}-${now.getUTCMonth() + 1}`), { count: increment(1) }, { merge: true });

    return NextResponse.json({ token });
  } catch (error) {
    if (error instanceof FirebaseError && error.code === "permission-denied") {
      return NextResponse.json({ error: "No calls left this month" }, { status: 429 });
    }
    console.error("Token generation failed:", error);
    return NextResponse.json({ error: "Token generation failed" }, { status: 500 });
  }
}
