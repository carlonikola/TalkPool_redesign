import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talkpool — Professional Network Services",
  description: "Leading provider of telecom maintenance, IoT solutions, and network services across 20+ countries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
