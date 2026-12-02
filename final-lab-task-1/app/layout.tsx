import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIUB Course Registration | Sabekunnaher Antora",
  description: "AWT Final Lab Task 1 - Sabekunnaher Antora, 23-50488-1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
