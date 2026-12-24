// The invite link carries a secret after the #, a part browsers never send to a server. The room code and
// the chat key are both made from it, so the database only holds locked messages and never what opens them.
const CODE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const bytes = (text: string) => new TextEncoder().encode(text);
const hash = (text: string) => crypto.subtle.digest("SHA-256", bytes(text));
const chatKey = async (secret: string) => crypto.subtle.importKey("raw", await hash(`chat ${secret}`), "AES-GCM", false, ["encrypt", "decrypt"]);
// Ties a message to its place and sender, so nobody without the secret can copy it under another name
const label = (id: string, sender: string) => bytes(`${id} ${sender}`);

export const newSecret = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");

export const secretIn = (link: string) => link.match(/#([0-9a-f]{32})\b/i)?.[1].toLowerCase();

export const roomCodeOf = async (secret: string) =>
  Array.from(new Uint8Array(await hash(`room ${secret}`)).slice(0, 5), b => CODE_CHARS[b % CODE_CHARS.length]).join("");

export async function encrypt(secret: string, id: string, sender: string, text: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const locked = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: label(id, sender) }, await chatKey(secret), bytes(text));
  return btoa(String.fromCharCode(...iv, ...new Uint8Array(locked)));
}

// null when it was not written with this secret, or was changed since
export async function decrypt(secret: string, id: string, sender: string, locked: string) {
  try {
    const data = Uint8Array.from(atob(locked), c => c.charCodeAt(0));
    const text = await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.slice(0, 12), additionalData: label(id, sender) }, await chatKey(secret), data.slice(12));
    return new TextDecoder().decode(text);
  } catch {
    return null;
  }
}
