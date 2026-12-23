// Run: node --test feedback-email.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { feedbackEmail } from "./src/lib/feedbackEmail.ts";

const idea = { v: "idea", l: "An idea" };
const mail = (extra = {}) => feedbackEmail({ kind: idea, message: "More dares", contact: "ana@example.com", ...extra });
const link = (html) => {
  const href = html.match(/href="(mailto:[^"]+)"/)?.[1].replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
  return href && new URL(href);
};

test("what a visitor types cannot become part of the email's HTML", () => {
  const { html } = mail({ message: `<img src=x onerror="alert(1)">\n</p>`, contact: `"><script>` });
  assert(!/<img|<script/.test(html));
  assert(html.includes("&#60;img"));
});

test("an email address gets a reply button with the person's message", () => {
  const { html, replyTo } = mail({ message: "Line one\nTom & Jerry? 100% #1", contact: "a+b@example.com" });
  const url = link(html);
  assert.equal(replyTo, "a+b@example.com");
  assert.equal(decodeURIComponent(url.pathname), "a+b@example.com");
  assert.equal([...url.searchParams.keys()].join(), "subject,body");
  assert(url.searchParams.get("body").includes("Line one\r\nTom & Jerry? 100% #1"));
});

test("a contact cannot add extra recipients to the reply", () => {
  const url = link(mail({ contact: "a@example.com?bcc=x@evil.example" }).html);
  assert(!url || !url.searchParams.has("bcc"));
  assert.equal(link(mail({ contact: "a@example.com,b@evil.example" }).html), undefined);
});

test("no reply button without an email address", () => {
  for (const contact of ["", "@ana on Instagram"]) {
    const { html, replyTo } = mail({ contact });
    assert.equal(link(html), undefined);
    assert.equal(replyTo, undefined);
  }
});

test("every kind has its own reply, and long messages are shortened in it", () => {
  const bodies = ["idea", "problem", "praise"].map(v => link(mail({ kind: { v, l: v }, message: "😀".repeat(1000) }).html).searchParams.get("body"));
  assert.equal(new Set(bodies).size, 3);
  assert(bodies.every(b => b.length < 700 && !b.includes("undefined")));
});
