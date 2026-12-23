import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Firestore emulator sets this for the command it runs. Empty everywhere else.
  env: { NEXT_PUBLIC_FIRESTORE_EMULATOR: process.env.FIRESTORE_EMULATOR_HOST ?? "" },
  reactCompiler: true,
  // Invite links from before the game moved to /play
  redirects: async () => [
    { source: "/", has: [{ type: "query", key: "room" }], destination: "/play", permanent: false },
  ],
};

export default nextConfig;
