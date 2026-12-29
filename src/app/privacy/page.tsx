import type { Metadata } from "next";
import LegalPage, { A } from "@/components/LegalPage";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { canonical: "/privacy" },
  description: "What Between Us saves when you play, chat, call or send feedback, who handles it, and how to have it deleted.",
};

// Every statement here describes what the code does. If the app starts to save or send something new, change this page too.
const SECTIONS = [
  {
    title: "Who is responsible",
    body: <p>Between Us is made and run by one person, Dev Das, in Karachi, Pakistan. For anything about your data, write to <A href={`mailto:${EMAIL}`}>{EMAIL}</A>.</p>,
  },
  {
    title: "Playing on one device",
    body: <p>The names, scores and saved cards stay in your browser. They are not sent to me. “What is stored in your browser” below says how long they stay.</p>,
  },
  {
    title: "Playing in an online room",
    body: (
      <>
        <p>A room needs a database so that both of you see the same game. It saves:</p>
        <ul>
          <li>the names you both type, which do not have to be your real names</li>
          <li>the game: the level, the cards shown, whose turn it is, and which cards were done or passed</li>
          <li>your chat messages in encrypted form, with the sender’s name and the time</li>
          <li>whether each of you is in the voice call</li>
        </ul>
        <p>I can see everything in this list except what your messages say. I only open rooms in the database to fix a problem, answer a request or a report, or follow the law.</p>
        <p>The site also counts how many online rooms open each day and how many times players join a call each month, to stay within its limits. The counts hold no names, only the code of the last room.</p>
      </>
    ),
  },
  {
    title: "Who can read the chat",
    body: (
      <>
        <p><strong>The chat is end-to-end encrypted.</strong> Your browser locks each message before it is sent, and the other player’s browser unlocks it. The key is in the invite link, after the # sign, and browsers do not send that part to the website. So I cannot read your messages in the database, and neither can Google, which runs it.</p>
        <ul>
          <li><strong>The invite link opens the chat.</strong> Anyone who has the whole link can read it, including the app you send the link with. Send it only to the person you are playing with.</li>
          <li><strong>The 5-letter room code alone does not.</strong> But someone who has it may be able to see the names and the game, and to delete the chat.</li>
          <li><strong>Some things are not hidden:</strong> your names, the game, who sent each message and when, and roughly how long it is.</li>
          <li><strong>Your phone or computer can open it too.</strong> While a game is open, its key is kept in your browser, so you can come back after closing the tab. If other people use your device, leave the game when you are done.</li>
          <li><strong>I cannot recover a chat.</strong> If both of you leave the game and lose the link, nobody can open it again.</li>
        </ul>
        <p>The encryption runs in the code this website sends to your browser, so you are trusting me to keep that code honest. No system is perfect, so please do not put passwords, addresses or other private details in the chat.</p>
        <p>Rooms opened before encryption was added, in December 2026, were saved as ordinary text, and stay readable to me until they are deleted.</p>
      </>
    ),
  },
  {
    title: "Voice calls",
    body: (
      <>
        <p>Your microphone is used only after you press the call button and your browser asks you. Your voice travels through a company called Agora to the other player. Between Us does not record calls. The encryption of the chat does not cover calls.</p>
        <p>Agora also handles technical details that a call needs, such as your IP address, your browser and device, and the quality of the connection.</p>
      </>
    ),
  },
  {
    title: "Feedback",
    body: <p>Your message, and your email or social handle if you add one, are saved in the database and emailed to me through Gmail. I use them to improve the site and to reply to you. The site also keeps your IP address in memory for a short time, to stop one person sending too many messages.</p>,
  },
  {
    title: "Visitor statistics",
    body: (
      <>
        <p>Vercel, which runs the website, counts visits for me, so I can see which pages people use. For each page you open it records the page, the time, the website you came from, your rough location (country, region and city), and your browser, system and type of device.</p>
        <p>This sets no cookies. Vercel tells visits apart with a code made from the request your browser sends, and says it discards that after 24 hours. Your room code and the key that opens your chat are removed from the page address before it is sent.</p>
      </>
    ),
  },
  {
    title: "What is stored in your browser",
    body: (
      <>
        <p>Between Us has no accounts and no ads, and it does not set cookies of its own. It uses your browser’s storage for:</p>
        <ul>
          <li><strong>Your current game</strong>, so closing the tab does not lose it: the names, the cards and, for an online room, the key that opens the chat. It is removed when you leave the game. If you never do, it can be continued for 7 days after you last opened it, and is removed the next time you open the game after that.</li>
          <li><strong>The cards you saved</strong>, until you remove them.</li>
          <li><strong>Technical records from Google’s Firebase</strong>, when you open an online room or send feedback, <strong>and from Agora</strong>, when you join a voice call. Agora’s include a random ID. They stay until you clear this site’s data in your browser.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Companies that handle data for the site",
    body: (
      <>
        <ul>
          <li><strong>Vercel</strong> runs the website and receives your IP address and browser details when you visit. It also counts visits, see “Visitor statistics” above. <A href="https://vercel.com/legal/privacy-notice">Vercel’s privacy notice</A></li>
          <li><strong>Google</strong> runs the database (Firebase) and the feedback email (Gmail). <A href="https://firebase.google.com/support/privacy">Firebase’s privacy page</A></li>
          <li><strong>Agora</strong> carries voice calls. <A href="https://www.agora.io/en/privacy-policy/">Agora’s privacy policy</A></li>
        </ul>
        <p>Their servers may be in a different country from yours. I do not sell your data or share it for advertising. I would pass data on to someone else only if the law requires it, or to protect someone from harm.</p>
      </>
    ),
  },
  {
    title: "Why this data is used",
    body: <p>Room, chat and voice data is used to run the game you asked for. Feedback and technical data is used because I have a fair reason to improve the site and keep it safe. Your microphone is used only with your permission, which you can take back in your browser settings.</p>,
  },
  {
    title: "How long it is kept",
    body: <p>A room and its chat are <strong>kept until they are deleted</strong>. Nothing is deleted automatically, or when you leave. At the end of a game, either player can delete the chat for both of you. That removes the messages, but not the names and the game. To have the whole room deleted, email me. Google may keep copies in its own backups for a while after that. Either player can save a copy of the chat at the end of a game, and deleting a room does not delete saved copies. Feedback is kept for as long as it is useful, or until you ask me to delete it.</p>,
  },
  {
    title: "Your choices and rights",
    body: (
      <>
        <p>You can ask to see, correct or delete your data, or object to how it is used. Email <A href={`mailto:${EMAIL}?subject=${encodeURIComponent("Between Us: my data")}`}>{EMAIL}</A>, and I will answer within 30 days.</p>
        <p>There are no accounts, so for a room I need the names you used and its 5-letter code, which comes after “room=” in the invite link. Please leave out the part after the # sign, because it opens your chat. I can delete a chat, but I cannot show you what it says or correct it. For feedback, tell me roughly when you sent it.</p>
        <p>Depending on where you live, you may also have the right to complain to your local data protection authority.</p>
      </>
    ),
  },
  {
    title: "Age",
    body: <p>Between Us is for people aged 16 and over. If you think someone younger has used an online room or sent feedback, email me and I will delete it.</p>,
  },
  {
    title: "Changes",
    body: <p>If this policy changes, the new version and its date will be on this page. The <A href="/terms">terms of service</A> cover the rules for using the site.</p>,
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" intro="You can play without an account. This page says what is saved when you do, who handles it, and how to have it deleted." sections={SECTIONS} />;
}
