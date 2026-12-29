"use client";

import { Analytics } from "@vercel/analytics/next";
import { pageUrl } from "@/lib/pageUrl";

// A client component, because the layout runs on the server and cannot pass a function to Analytics
export default function VisitorStats() {
  return <Analytics beforeSend={event => ({ ...event, url: pageUrl(event.url) })} />;
}
