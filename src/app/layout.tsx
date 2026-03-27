import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BusyNotify - AI-Powered Payment Recovery for Busy Accounting",
  description: "Recover overdue payments 50% faster with intelligent WhatsApp, SMS, and Email reminders. Seamlessly integrates with Busy ERP for automated payment collection.",
  keywords: ["Busy Accounting", "Payment Recovery", "WhatsApp Notifications", "SMS Reminders", "Email Automation", "Indian Business", "ERP Integration", "Accounts Receivable"],
  authors: [{ name: "BusyNotify Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "BusyNotify - AI-Powered Payment Recovery",
    description: "Recover overdue payments 50% faster with intelligent reminders integrated with Busy Accounting Software.",
    url: "https://busynotify.in",
    siteName: "BusyNotify",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BusyNotify - Payment Recovery Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BusyNotify - AI-Powered Payment Recovery",
    description: "Recover overdue payments 50% faster with intelligent reminders integrated with Busy Accounting Software.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-16">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
