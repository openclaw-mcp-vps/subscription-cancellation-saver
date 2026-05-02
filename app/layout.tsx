import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CancelSaver – Reduce Subscription Cancellations",
  description: "Embed smart exit surveys that offer discounts, pauses, or downgrades based on cancellation reasons. Keep more subscribers with CancelSaver."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f4d49887-9d57-454e-8940-74bc7b136775"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
