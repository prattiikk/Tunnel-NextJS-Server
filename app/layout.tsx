import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bro It's Live",
  description: "Securely expose your local web server to the internet",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* ✅ This is how you manually inject into the <head> */}
        <script defer src="https://umami-dashboard-one.vercel.app/script.js" data-website-id="60fcb18d-1863-4665-ae35-5bb95850abf7"></script>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#000000" />
        <meta name="keywords" content="ngrok, tunnel, localhost, expose, bro" />
        <meta property="og:title" content="Bro It's Live" />
        <meta property="og:description" content="Expose your localhost like a bro." />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}