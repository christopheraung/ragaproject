import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Raga Project — Strategic insight for non-profits",
  description:
    "An economic consultancy and eight-note campaign framework for non-profit organisations in Singapore.",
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
