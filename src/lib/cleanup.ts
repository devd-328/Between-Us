// Deletes online rooms, with their chat, once nobody has used them for KEEP_DAYS.
// Firestore's own expiry (TTL) needs a paid plan and a date on every room, so this uses the REST API instead.
import { createSign } from "node:crypto";

export const KEEP_DAYS = 30; // the privacy policy and the end of an online game show this number
const BATCH = 500; // the most Firestore takes in one commit
// shortcut: stops after about this many messages, because the free plan allows 20,000 deletes a day and the game shares it.
// The rest goes on the next run. Raise it if old rooms pile up.
const MAX_MESSAGES = 5000;

interface Doc { name: string; updateTime?: string }
interface Options { api: string; project: string; token: string; now?: number; dry?: boolean }

export async function deleteOldRooms({ api, project, token, now = Date.now(), dry = false }: Options) {
  const root = `projects/${project}/databases/(default)/documents`;
  const cutoff = now - KEEP_DAYS * 24 * 60 * 60 * 1000;
  const isOld = (d: Doc) => !d.updateTime || Date.parse(d.updateTime) < cutoff;

  const call = async (path: string, body?: object) => {
    const res = await fetch(`${api}/v1/${path}`, {
      method: body ? "POST" : "GET",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Firestore: ${res.status} ${await res.text()}`);
    return res.json();
  };

  const list = async (path: string) => {
    const docs: Doc[] = [];
    let pageToken = "";
    do {
      // The mask leaves names and chat text in the database. showMissing finds chats whose room is already gone.
      const query = new URLSearchParams({ pageSize: "300", "mask.fieldPaths": "timestamp", showMissing: "true", pageToken });
      const page = await call(`${path}?${query}`);
      docs.push(...page.documents ?? []);
      pageToken = page.nextPageToken ?? "";
    } while (pageToken);
    return docs;
  };

  const result = { rooms: 0, messages: 0, failed: 0 };
  for (const room of (await list(`${root}/rooms`)).filter(isOld)) {
    if (result.messages >= MAX_MESSAGES) break;
    try {
      // Chatting does not change the room itself
      const messages = await list(`${room.name}/messages`);
      if (!messages.every(isOld)) continue;
      const writes = [
        // The room goes first, and only if nobody has used it since it was listed. A run that stops halfway is finished by the next.
        ...room.updateTime ? [{ delete: room.name, currentDocument: { updateTime: room.updateTime } }] : [],
        ...messages.map(m => ({ delete: m.name })),
      ];
      if (!dry) for (let i = 0; i < writes.length; i += BATCH) await call(`${root}:commit`, { writes: writes.slice(i, i + BATCH) });
      result.rooms++;
      result.messages += messages.length;
    } catch (e) {
      console.error("Cleanup: room skipped", e);
      result.failed++;
    }
  }
  return result;
}

// https://developers.google.com/identity/protocols/oauth2/service-account#httprest
export async function accessToken(email: string, key: string) {
  const encode = (part: object) => Buffer.from(JSON.stringify(part)).toString("base64url");
  const iat = Math.floor(Date.now() / 1000);
  const aud = "https://oauth2.googleapis.com/token";
  const claim = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({ iss: email, scope: "https://www.googleapis.com/auth/datastore", aud, iat, exp: iat + 600 })}`;
  const assertion = `${claim}.${createSign("RSA-SHA256").update(claim).sign(key, "base64url")}`;
  const res = await fetch(aud, { method: "POST", body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }) });
  if (!res.ok) throw new Error(`Google sign-in: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token as string;
}
