import { initializeApp, getApps, getApp } from "firebase/app";
import { connectFirestoreEmulator, initializeFirestore } from "firebase/firestore";

// Set only by "npm run dev:emulator". The demo project does not exist online, so nothing can reach the live database.
const emulator = process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR;

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: emulator ? "demo-between-us" : process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// Safari, and every browser on iPhone: the default streaming connection held back room updates in testing
const isWebKit = typeof navigator !== "undefined" && /AppleWebKit/.test(navigator.userAgent) && !/Chrome\//.test(navigator.userAgent);
const db = initializeFirestore(app, { experimentalForceLongPolling: isWebKit });
if (emulator) {
  const [host, port] = emulator.split(":");
  connectFirestoreEmulator(db, host, Number(port));
}

export { app, db };
