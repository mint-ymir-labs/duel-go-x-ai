import type { Metadata } from "next";
import "./globals.css";
import Web3Provider from "../components/Web3Provider";

export const metadata: Metadata = {
  title: "Duel Go X AI - Card Battle Game",
  description: "A wizard card battle game powered by AI. Challenge AI opponents in strategic card duels on the Monad blockchain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Web3Provider>{children}</Web3Provider>
      </body>
    </html>
  );
}
