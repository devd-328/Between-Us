// The email the owner gets for each feedback message, with a button that opens a ready-written reply.
// Tables and inline styles, because Gmail and Outlook drop most other CSS. Colours are the ones in globals.css.

interface Feedback {
  kind: { v: "idea" | "problem" | "praise"; l: string };
  message: string;
  contact: string;
}

// The first lines of the reply. They are complete on their own, in case nothing is added.
const THANKS: Record<Feedback["kind"]["v"], string> = {
  idea: "Thank you for sending me your idea for Between Us. I'm glad you took the time to write.",
  problem: "Thank you for telling me about this problem in Between Us. I'm sorry it got in your way.",
  praise: "Thank you for your kind words about Between Us. They mean a lot to me.",
};

const isEmail = (s: string) => /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(s);
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const replyLink = ({ kind, message, contact }: Feedback) => {
  const quote = message.length > 300 ? `${message.slice(0, 300).trimEnd()}…` : message; // mail apps cut long links
  const body = `Hi,\n\n${THANKS[kind.v]}\n\n\n\nDev Das\nhttps://devdas.tech\n\n---\nYou wrote:\n${quote}`;
  return `mailto:${encodeURIComponent(contact)}?subject=${encodeURIComponent("Your feedback on Between Us")}&body=${encodeURIComponent(body.toWellFormed().replace(/\r?\n/g, "\r\n"))}`;
};

export function feedbackEmail(feedback: Feedback) {
  const { kind, message, contact } = feedback;
  const canReply = isEmail(contact);
  const from = contact || "They did not leave a contact.";

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="dark"></head>
<body style="margin:0;padding:0;background-color:#0A101E;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0A101E" style="background-color:#0A101E;">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Arial,Helvetica,sans-serif;">
    <tr><td style="padding:0 4px 20px;font-size:16px;font-weight:bold;letter-spacing:2px;color:#D4C8F0;">BETWEEN US</td></tr>
    <tr><td bgcolor="#0F1829" style="background-color:#0F1829;border:1px solid #1e3a5f;border-radius:22px;padding:32px 28px;">
      <p style="margin:0;font-size:15px;color:#9B87D4;">${escapeHtml(kind.l)}</p>
      <p style="margin:14px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:22px;line-height:1.45;color:#F4F0FF;word-break:break-word;">${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
      <p style="margin:28px 0 0;padding-top:20px;border-top:1px solid #1e3a5f;font-size:15px;line-height:1.5;color:#B0B8D0;word-break:break-word;">${contact ? `From <span style="color:#F4F0FF;">${escapeHtml(from)}</span>` : from}</p>${canReply ? `
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:20px;"><tr><td bgcolor="#7B6BBF" style="background-color:#7B6BBF;border-radius:999px;">
        <a href="${escapeHtml(replyLink(feedback))}" style="display:inline-block;padding:14px 28px;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;">Write a reply</a>
      </td></tr></table>` : ""}
    </td></tr>
    <tr><td style="padding:20px 4px 0;font-size:13px;color:#8D95B5;">Sent from the feedback page of Between Us.</td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  return {
    replyTo: canReply ? contact : undefined,
    subject: `Between Us feedback: ${kind.l}`,
    text: `${message}\n\n---\nAbout: ${kind.l}\nFrom: ${from}`,
    html,
  };
}
