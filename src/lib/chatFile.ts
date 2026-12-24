import type { ChatMessage } from "@/hooks/useChat";

export const chatText = (names: [string, string], messages: Pick<ChatMessage, "text" | "senderName" | "timestamp">[]) => [
  `Between Us: chat between ${names[0]} and ${names[1]}`,
  `Saved on ${new Date().toLocaleDateString([], { dateStyle: "long" })}`,
  "",
  ...messages.map(m => `[${m.timestamp.toDate().toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}] ${m.senderName}: ${m.text}`),
  "",
].join("\n");

// Phones get the share menu, because the browsers inside other apps often block downloads
export async function saveText(text: string, name: string) {
  const file = new File([text], name, { type: "text/plain" });
  if (window.matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
    try {
      return await navigator.share({ files: [file] });
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return; // they closed the menu
      console.error(e);
    }
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000); // Safari still reads it after the click
}
