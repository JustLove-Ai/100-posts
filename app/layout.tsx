import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "100 Posts - Find Your Voice",
  description: "Track your journey to publishing 100 posts and discover your unique voice with AI-powered insights",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
