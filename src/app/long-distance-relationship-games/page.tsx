import type { Metadata } from "next";
import GuidePage, { Section } from "@/components/GuidePage";
import { A } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Long-Distance Relationship Games to Play Online",
  description: "Games to play with a long-distance boyfriend, girlfriend or partner: in the browser, over the phone and over text. Free, with nothing to install.",
  alternates: { canonical: "/long-distance-relationship-games" },
};

export default function LongDistanceGamesPage() {
  return (
    <GuidePage
      title="Long-distance relationship games for tonight’s call"
      intro="Some calls run out of things to say before you want to hang up. These games give you something to do together, and none of them needs an install."
      cards={["truth-2-13", "relationship-5-79", "dare-2-9", "hypothetical-3-18", "dare-1-15", "relationship-5-57"]}
    >
      <Section title="Games to play in the browser">
        <p><strong><A href="/play">Between Us</A>, for talking.</strong> Truth or dare and question cards for two. Send a link, and you both see the same card. I made this one, so of course it comes first.</p>
        <p><strong><A href="https://skribbl.io">Skribbl.io</A>, for laughing.</strong> One of you draws and the other guesses. Create a private room so that strangers can’t join. Bad drawing makes it better.</p>
        <p><strong><A href="https://lichess.org">Lichess</A>, for a slow evening.</strong> Free chess. Challenge a friend with a link, and choose a long time limit if you want to chat between moves.</p>
        <p><strong><A href="https://playingcards.io">PlayingCards.io</A>, for card nights.</strong> A shared table in the browser. You join the same room with a code and move the cards yourselves, so you need to know the rules. Some extras cost money.</p>
      </Section>

      <Section title="Games to play over the phone">
        <p>These need only your voices, so they work on a bad connection or while one of you is walking home.</p>
        <p><strong>Twenty questions.</strong> Think of a person, place or thing you both know. The other one has twenty yes-or-no questions. It is better when the answers come from your own story, such as the café where you first met.</p>
        <p><strong>Two truths and a lie.</strong> Tell three short stories from before you knew each other. The other one picks out the lie.</p>
        <p><strong>One story, two voices.</strong> Take turns to add one sentence. Whoever laughs first has to finish it.</p>
        <p><strong>Truth or dare.</strong> Here are <A href="/truth-or-dare-online">truths and dares that work over a call</A>.</p>
      </Section>

      <Section title="Games to play over text">
        <p>Good for different time zones, because nobody has to be awake at the same time.</p>
        <p><strong>Emoji films.</strong> Describe a film using only emojis. The other one has until bedtime to guess it.</p>
        <p><strong>Photo hunt.</strong> Send a small challenge each morning: something yellow, something older than you, something that would make me laugh. Swap photos in the evening.</p>
        <p><strong>One question a day.</strong> Ask it in the morning and read the answer at night. You can start with these <A href="/long-distance-relationship-questions">long-distance relationship questions</A>.</p>
      </Section>

      <Section title="When you have a whole evening">
        <p><strong>Cook the same meal.</strong> Pick a recipe, shop separately, and prop the phone up in the kitchen. The better-looking plate wins.</p>
        <p><strong>Watch the same film.</strong> Count down from three and press play together. Agree beforehand whether talking is allowed.</p>
        <p><strong>Plan the next visit.</strong> Each plan one day and keep one part of it secret.</p>
      </Section>

      <Section title="Which one to choose">
        <p><strong>Tired after work:</strong> twenty questions, or one round of cards.</p>
        <p><strong>Nothing new to tell each other:</strong> question cards. They ask what you would not think to ask.</p>
        <p><strong>A bit distant this week:</strong> skip the competitive games. Play something where you talk.</p>
        <p><strong>Only just getting to know each other:</strong> start with an <A href="/ice-breaker-games-for-two">ice breaker for two</A>.</p>
      </Section>
    </GuidePage>
  );
}
