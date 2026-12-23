// The same public details as on devdas.tech
export const EMAIL = "devdas.tech10@gmail.com";

// What feedback can be about. The values match validFeedback in firestore.rules
export const KINDS = [
  { v: "idea", l: "An idea" },
  { v: "problem", l: "A problem" },
  { v: "praise", l: "Something I liked" },
] as const;

export const LINKS = [
  { label: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
  { label: "LinkedIn", text: "dev-das-webdev", href: "https://www.linkedin.com/in/dev-das-webdev/" },
  { label: "GitHub", text: "devd-328", href: "https://github.com/devd-328" },
  { label: "X", text: "devdas_tech", href: "https://x.com/devdas_tech" },
  { label: "Instagram", text: "devdas.tech", href: "https://www.instagram.com/devdas.tech" },
];
