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
  title: "APEX PROTOCOL // VALOR MOTORS",
  description: "Experience the next generation of hypercar engineering. Precision, performance, and the future of HMI architecture.",
  keywords: ["Hypercar", "Electric Performance", "Apex Protocol", "Automotive Design", "Next Generation UI"],
  authors: [{ name: "ClickApp Team" }],
  icons: {
    icon: "/favicon.ico", // Standardna ikonica
    shortcut: "/favicon.png", // Shortcut ikonica
    apple: "/apple-touch-icon.png", // Za iPhone korisnike koji dodaju sajt na home screen
  },
  openGraph: {
    title: "APEX PROTOCOL // VALOR MOTORS",
    description: "The ultimate synthesis of design and raw performance.",
    url: "https://vaš-sajt.com",
    siteName: "Apex Protocol",
    images: [
      {
        url: "/og-image.jpg", // Slika koja se vidi kad podeliš link na LinkedIn-u/Twitter-u
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
