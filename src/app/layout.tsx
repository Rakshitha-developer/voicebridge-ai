import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VoiceBridge AI — Multilingual Voice & Document Companion",
  description:
    "Breaking language and digital literacy barriers for elderly citizens, migrant workers, and everyday households.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased selection:bg-amber-400 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
