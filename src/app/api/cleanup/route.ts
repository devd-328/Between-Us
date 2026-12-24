import { accessToken, deleteOldRooms } from "@/lib/cleanup";

export const maxDuration = 60;

// Vercel calls this once a day, see "schedules" in vercel.json. Add ?dry to count the old rooms without deleting them.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const email = process.env.FIREBASE_CLIENT_EMAIL;
  const key = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"); // copied from the key file, line breaks are written as \n
  if (!project || !email || !key) {
    console.error("Cleanup: FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY are not set");
    return Response.json({ error: "Cleanup is not set up" }, { status: 503 });
  }

  try {
    const dry = new URL(request.url).searchParams.has("dry");
    const result = { dry, ...await deleteOldRooms({ api: "https://firestore.googleapis.com", project, token: await accessToken(email, key), dry }) };
    console.log("Cleanup:", JSON.stringify(result));
    // An error status, so a failed run shows as failed in Vercel
    return Response.json(result, { status: result.failed ? 500 : 200 });
  } catch (e) {
    console.error("Cleanup: failed", e);
    return Response.json({ error: "Cleanup failed" }, { status: 502 });
  }
}
