import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aulas Interativas Web3 UFAM",
  description: "Aulas interativas sobre sCrypt, BVM, EVM, frontends Web3 e comparacao de arquiteturas blockchain."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
