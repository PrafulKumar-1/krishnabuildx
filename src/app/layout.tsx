import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/providers/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://krishna-buildx.com"),
  title: {
    default: "Krishna BuildX",
    template: "%s | Krishna BuildX",
  },
  description:
    "Krishna BuildX is a premium infrastructure and construction brand focused on future-forward residential, commercial, and large-scale engineering delivery.",
  openGraph: {
    title: "Krishna BuildX",
    description:
      "A cinematic, future-forward construction experience for Krishna BuildX.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black text-white antialiased">
      <body className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
