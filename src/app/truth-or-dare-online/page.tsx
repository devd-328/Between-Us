import type { Metadata } from "next";
import GuidePage, { cardTexts, Prompts, Section } from "@/components/GuidePage";
import { A } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Truth or Dare Online for Couples, on Two Phones",
  description: "Play truth or dare online with your partner, each on your own phone. Send a link, see the same card, and chat or talk while you play. Free, with no sign-up.",
  alternates: { canonical: "/truth-or-dare-online" },
};

export default function TruthOrDarePage() {
  return (
    <GuidePage
      title="Truth or dare online, for two people on two phones"
      intro="Send your partner a link and you are both in the same game. You see the same card at the same moment, wherever each of you is."
      cards={["truth-2-10", "dare-1-15", "truth-3-10", "dare-2-3", "truth-1-14", "dare-2-9"]}
    >
      <Section title="How to play far apart">
        <p><strong>One of you makes a room</strong> and sends the invite link. You each type a name. There is nothing to install and no account.</p>
        <p><strong>Take turns to pick truth or dare.</strong> The card turns over on both phones. Do it or pass, and the game keeps score.</p>
        <p><strong>Talk while you play.</strong> The room has a chat and a voice call, or you can stay on the call you are already on.</p>
        <p>Dares that need you both in the same room are left out when you play online, so you will not be told to hold hands from two cities.</p>
      </Section>

      <Section title="Truths to ask your partner">
        <Prompts items={cardTexts("truth-1-14", "truth-1-7", "truth-2-2", "truth-2-6", "truth-2-10", "truth-2-13", "truth-2-17", "truth-3-7", "truth-3-10", "truth-3-19")} />
      </Section>

      <Section title="Dares that work over a call">
        <Prompts items={cardTexts("dare-1-9", "dare-1-11", "dare-1-15", "dare-1-8", "dare-2-3", "dare-2-4", "dare-2-9", "dare-2-10", "dare-3-2", "dare-3-8")} />
      </Section>

      <Section title="Which level to pick">
        <p><strong>Mild</strong> is silly and safe. Start here if you have not known each other long.</p>
        <p><strong>Spicy</strong> is flirty, and is about the two of you.</p>
        <p><strong>Deep</strong> asks for honesty. Keep it for a night when neither of you has to hurry off.</p>
        <p>If you can’t agree, choose <strong>Rising</strong>. It starts mild and gets braver as the rounds go by. The cards are romantic at most, and never explicit.</p>
      </Section>

      <Section title="Playing over text instead">
        <p>You can play in any chat app. One of you writes “truth or dare?”, the other answers, and you swap. A photo or a voice note is good proof of a dare.</p>
        <p>Agree on two things first: what is off limits, and that passing is always fine. A dare is only fun when the other person could have said no.</p>
        <p>Want something quieter? Try these <A href="/long-distance-relationship-questions">questions for long-distance couples</A>.</p>
      </Section>

      <Section title="In the same room tonight?">
        <p>Choose one device and pass the phone between you. You also get the dares that need two people in one place.</p>
      </Section>
    </GuidePage>
  );
}
