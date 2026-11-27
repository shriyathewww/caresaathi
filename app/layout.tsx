import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareSaathi | Your Health Companion",
  description:
    "A voice-first healthcare companion for elderly people and their family caregivers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
