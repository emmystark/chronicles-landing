import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GenLayer Chronicles — Share Your Story",
  description: "A space for the GenLayer community to share memories, moments, and milestones. Your story becomes our legacy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}