import type { Metadata } from "next";
import LegalPage, { A } from "@/components/LegalPage";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms of service",
  alternates: { canonical: "/terms" },
  description: "The rules for using Between Us: who can play, how dares work, and what you can expect from the site.",
};

const SECTIONS = [
  {
    title: "The agreement",
    body: <p>These terms are between you and Dev Das, who makes and runs Between Us in Karachi, Pakistan. By using the site you agree to them. If you do not agree, please do not use it.</p>,
  },
  {
    title: "Who can play",
    body: <p>You must be at least 16. If you are not yet an adult where you live, you also need a parent or guardian to agree to these terms. Some cards are romantic or personal, so play only with someone who is happy to.</p>,
  },
  {
    title: "Truths and dares are your choice",
    body: (
      <>
        <p>Every question and dare is optional. You can pass at any time without giving a reason, and so can the other player.</p>
        <ul>
          <li>Do not do a dare that could hurt someone, damage something or break the law.</li>
          <li>Do not do a dare while driving, or anywhere that is not safe.</li>
          <li>Never push someone to answer, or to do something they do not want to do.</li>
          <li>Think about your own health and surroundings before a physical dare.</li>
        </ul>
        <p>You decide what you say and do, and you are responsible for it. The cards are for fun. They are not medical, mental health, relationship or legal advice.</p>
      </>
    ),
  },
  {
    title: "Rooms, chat and voice",
    body: (
      <>
        <p>You are responsible for what you write and say, and for who you give an invite link to. Anyone who has the link can read the chat. Do not use Between Us to:</p>
        <ul>
          <li>threaten, harass, bully or blackmail anyone</li>
          <li>share sexual content involving anyone under 18, or intimate content about anyone without their consent</li>
          <li>record or share what the other player says without their permission</li>
          <li>pretend to be someone else in order to deceive them, or send spam, scams or harmful links</li>
          <li>do anything illegal</li>
          <li>enter rooms you were not invited to, attack or overload the site, or get around its limits</li>
        </ul>
        <p>The site can only open a certain number of online rooms each day and calls each month, and it ends long calls. When a limit is reached, you can still play on one device.</p>
        <p>Nobody checks chats or calls. The chat is end-to-end encrypted, so I cannot read it, even after a report. To report something, email <A href={`mailto:${EMAIL}?subject=${encodeURIComponent("Between Us: report")}`}>{EMAIL}</A> with the room code, which comes after “room=” in the invite link, and a screenshot or a saved copy of the messages. If someone is in danger, contact your local emergency services first.</p>
        <p>I may delete rooms or messages, or block access, when these rules are broken.</p>
      </>
    ),
  },
  {
    title: "What belongs to whom",
    body: (
      <>
        <p>Your messages stay yours. You allow the site to store them in encrypted form and show them in your room, because the chat cannot work without that.</p>
        <p>The name, design and cards of Between Us belong to Dev Das, apart from parts made by others, which stay under their own licences. You are welcome to play, take screenshots and share them. Please ask before you copy the cards or the site into another product.</p>
        <p>If you send an idea through the feedback page, it can be used in Between Us without payment.</p>
      </>
    ),
  },
  {
    title: "A free site, as it is",
    body: <p>Between Us is free and is offered “as is”. I try to keep it working, but I cannot promise that it will always be available, free of errors, or able to keep your rooms and messages. It relies on Vercel, Google and Agora, and may stop when they do. Features can change, and the site can close.</p>,
  },
  {
    title: "Limits on responsibility",
    body: (
      <>
        <p>As far as the law allows, Dev Das is not responsible for what players say or do, for injuries, damage or arguments that come from a question or dare, for lost data, or for any indirect loss from using the site.</p>
        <p>Nothing in these terms removes responsibility that the law does not allow to be removed, or any rights you have as a consumer where you live.</p>
      </>
    ),
  },
  {
    title: "Law",
    body: <p>These terms follow the laws of Pakistan, and disputes go to the courts of Karachi, unless the law where you live gives you the right to use your own. Please email me first, because most problems can be solved that way. If one part of these terms turns out not to be valid, the rest still applies.</p>,
  },
  {
    title: "Changes and contact",
    body: <p>If these terms change, the new version and its date will be on this page, and it applies from then on. Questions can go to <A href={`mailto:${EMAIL}`}>{EMAIL}</A>. The <A href="/privacy">privacy policy</A> says what happens to your data.</p>,
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of service" intro="The rules for using Between Us, in plain words. The short version: be kind, pass whenever you want, and do not do anything dangerous." sections={SECTIONS} />;
}
