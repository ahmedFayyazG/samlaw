import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAM Lawyers UK | Sponsorship And Migration Law UK",
  description:
    "SAM Lawyers UK provides sponsorship and migration law guidance in the UK. Regulated by the Immigration Advice Authority.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
