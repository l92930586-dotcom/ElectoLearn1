import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ElectoLearn - Interactive Election Guide",
  description: "Learn about the election process interactively.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-900 text-slate-50 min-h-screen flex flex-col`}>
        <header className="p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
          <div className="container mx-auto flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              ElectoLearn
            </h1>
            <nav className="flex gap-4 text-sm font-medium text-slate-300">
              <a href="/" className="hover:text-white transition-colors">Home</a>
              <a href="/myths" className="hover:text-white transition-colors">Myths vs Facts</a>
              <a href="/simulator" className="hover:text-white transition-colors">Simulator</a>
            </nav>
          </div>
        </header>
        <main className="flex-grow">
          {children}
        </main>
        <footer className="p-6 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} ElectoLearn. For educational purposes only.</p>
        </footer>
        <ChatWidget />
      </body>
    </html>
  );
}
