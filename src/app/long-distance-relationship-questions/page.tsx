import type { Metadata } from "next";
import GuidePage, { cardTexts, Prompts, Section } from "@/components/GuidePage";
import { A } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Long-Distance Relationship Questions to Ask Tonight",
  description: "Questions to ask your long-distance boyfriend, girlfriend or partner: light ones for a tired evening, honest ones about the distance, and ones about what comes next.",
  alternates: { canonical: "/long-distance-relationship-questions" },
};

export default function LongDistanceQuestionsPage() {
  return (
    <GuidePage
      title="Long-distance relationship questions to ask tonight"
      intro="For the calls that keep starting with “so, how was your day?” Pick one from the list, or turn over a card and answer whatever comes up."
      cards={["truth-3-16", "relationship-5-53", "truth-2-13", "relationship-5-57", "late-night-5-49", "relationship-5-77"]}
    >
      <Section title="Easy ones for a tired evening">
        <Prompts items={[
          "What were the best ten minutes of your day?",
          "Who did you talk to most today?",
          "Where do you usually sit when you talk to me?",
          "What does an ordinary Tuesday look like for you at the moment?",
          "If I sent you a parcel today, what would you hope was inside?",
          "Which film should we both watch this week?",
        ]} />
      </Section>

      <Section title="About being apart">
        <Prompts items={[
          "What has been the hardest week so far?",
          "How can I tell that you miss me when you don’t say it?",
          "What have you started doing since we have been apart?",
          "What is one good thing about living in two places?",
          ...cardTexts("truth-3-16"),
          "What has surprised you about doing this?",
        ]} />
      </Section>

      <Section title="About how you keep in touch">
        <p>Worth asking early. Small habits cause more trouble than the distance does, and they are easy to change once you both know.</p>
        <Prompts items={[
          "Do we talk too much, too little or about right?",
          "Would you rather have a good morning message or a goodnight one?",
          "Do I ever write something that sounds colder than I mean it?",
          "How should we settle an argument when we can’t see each other’s faces?",
          "What time of day is honestly best for a call?",
          ...cardTexts("truth-3-7"),
        ]} />
      </Section>

      <Section title="About the two of you">
        <Prompts items={cardTexts("relationship-5-51", "relationship-5-53", "relationship-5-57", "relationship-5-71", "relationship-5-74", "relationship-5-63")} />
      </Section>

      <Section title="About what comes next">
        <p>Not for a night when one of you is tired. You don’t need an answer to all of these, but it helps to know where you disagree.</p>
        <Prompts items={[
          "How long is too long between visits?",
          "Which of our cities would you choose, and why?",
          "What do we need to decide before one of us moves?",
          "What would have to happen for us to live in the same place?",
          "What do you want us to have done by this time next year?",
        ]} />
      </Section>

      <Section title="How to ask without it feeling like an interview">
        <p><strong>Answer it too.</strong> Whoever asks the question answers it as well, first or second.</p>
        <p><strong>One good question beats ten.</strong> If an answer surprises you, stay with it and ask what happened next.</p>
        <p><strong>Let either of you pass.</strong> “Not tonight” is a fine answer.</p>
        <p>To let the cards do the asking, <A href="/play">open question cards</A> and send the link. For something sillier, there is <A href="/truth-or-dare-online">truth or dare on two phones</A>, or these <A href="/long-distance-relationship-games">games for long-distance couples</A>.</p>
      </Section>
    </GuidePage>
  );
}
