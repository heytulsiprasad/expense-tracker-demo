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
  title: "Expense Tracker",
  description: "Track expenses, budgets, and receipts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-dvh">
          <header className="border-b">
            <div className="container-app mx-auto px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-6 rounded-md bg-primary" />
                <span className="text-lg font-semibold">Expense Tracker</span>
              </div>
              <nav className="text-sm text-muted-foreground">
                <a href="/" className="hover:text-foreground">Home</a>
                <span className="mx-3 opacity-40">•</span>
                <a href="/transactions" className="hover:text-foreground">Transactions</a>
                <span className="mx-3 opacity-40">•</span>
                <a href="/budgets" className="hover:text-foreground">Budgets</a>
                <span className="mx-3 opacity-40">•</span>
                <a href="/settings" className="hover:text-foreground">Settings</a>
              </nav>
            </div>
          </header>
          <main className="container-app mx-auto px-6 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
