import { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "EdgeLink — High-Throughput Link Attribution & Analytics",
    template: "%s | EdgeLink",
  },
  description:
    "An enterprise-grade, edge-first link attribution and real-time telemetry platform built for high-concurrency environments.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://edgelink.dev"
  ),
  keywords: [
    "URL Shortener",
    "Link Management",
    "Edge Computing",
    "Real-time Analytics",
    "Telemetry",
    "Next.js",
    "TypeScript",
  ],
  authors: [
    {
      name: "EdgeLink Engineering",
      url: process.env.NEXT_PUBLIC_APP_URL || "https://edgelink.dev",
    },
  ],
  openGraph: {
    title: "EdgeLink — High-Throughput Link Attribution & Analytics",
    description:
      "Distributed URL management, sub-millisecond edge routing, and telemetry engine.",
    siteName: "EdgeLink",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EdgeLink — Low Latency Link Management",
    description:
      "Distributed URL management, sub-millisecond edge routing, and telemetry engine.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}