import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BloodReportParser - AI-Powered Blood report Analysis",
  description:
    "Transform complex report into simple, understandable instructions with AI-powered analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://js.puter.com/v2/"></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <a href="/dashboard">
          <button className="fixed bottom-4 border bg-black text-neutral-50 right-4 p-3 rounded-4xl shadow-lg  transition-colors z-20">
            Dashboard
          </button>
        </a>
      </body>
    </html>
  );
}
