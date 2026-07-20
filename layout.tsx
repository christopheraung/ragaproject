import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Raga Workshop — Empowering your fundraising",
  description: "A practical fundraising workshop and eight-note campaign framework for non-profit organisations.",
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
