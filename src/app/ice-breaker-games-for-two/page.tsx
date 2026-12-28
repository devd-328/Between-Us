import type { Metadata } from "next";
import GuidePage, { cardTexts, Prompts, Section } from "@/components/GuidePage";
import { A } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Ice Breaker Games and Questions for Two People",
  description: "Ice breakers for just two people: a first date, a new relationship, a new friend or a first call. Questions to ask and small games that need nothing but the two of you.",
  alternates: { canonical: "/ice-breaker-games-for-two" },
};

export default function IceBreakerPage() {
  return (
    <GuidePage
      title="Ice breaker games and questions for two people"
      intro="Most ice breakers are made for a room full of colleagues. These are for two: a first date, a first long call, or a friend you don’t know well yet."
      cards={["icebreakers-1-54", "funny-2-68", "icebreakers-1-59", "hypothetical-3-58", "funny-2-55", "icebreakers-1-67"]}
    >
      <Section title="Questions to start with">
        <p>They are easy to answer, but not with one word.</p>
        <Prompts items={cardTexts("icebreakers-1-54", "icebreakers-1-59", "icebreakers-1-63", "icebreakers-1-61", "icebreakers-1-67", "icebreakers-1-52", "icebreakers-1-68", "icebreakers-1-77")} />
      </Section>

      <Section title="Funny ones">
        <Prompts items={cardTexts("funny-2-68", "funny-2-63", "funny-2-55", "funny-2-72", "funny-2-62", "funny-2-58")} />
      </Section>

      <Section title="Ice breaker games for two">
        <p><strong>Two truths and a lie.</strong> Say three things about yourself, one of them false. With only two players, let the other person ask one question about each before they guess.</p>
        <p><strong>Guess my answer.</strong> Ask a question, but guess what they will say before they reply. Being wrong tells you more than being right.</p>
        <p><strong>Three things in common.</strong> Find three things you share that nobody could guess by looking at you. “We both like music” does not count.</p>
        <p><strong>Within reach.</strong> Each pick up the nearest object that has a story and tell it. This one is good on a video call.</p>
        <p><strong>Truth or dare, on Mild.</strong> The mild cards are silly rather than personal. Here is <A href="/truth-or-dare-online">how to play it on two phones</A>.</p>
      </Section>

      <Section title="Icebreaker questions for new couples">
        <p>For when you are past small talk, but not yet at the big questions.</p>
        <Prompts items={cardTexts("truth-2-0", "truth-2-7", "truth-2-19", "relationship-5-58", "relationship-5-3", "relationship-5-66")} />
      </Section>

      <Section title="What helps on a first call">
        <p><strong>Go first.</strong> Answer your own question, and they will see how honest or silly they can be.</p>
        <p><strong>Follow the answer, not the list.</strong> The next question is usually inside what they just said.</p>
        <p><strong>Leave the heavy ones.</strong> Old relationships, money and “where is this going” can wait.</p>
        <p>If you met online or live far apart, try these <A href="/long-distance-relationship-games">games for two people in two places</A>.</p>
      </Section>
    </GuidePage>
  );
}
