import { Archivo, Questrial, Space_Mono } from "next/font/google";
import "./globals.css";

// next/font self-hosts these at build time — no Google Fonts request at runtime
const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-archivo", display: "swap" });
const questrial = Questrial({ subsets: ["latin"], weight: "400", variable: "--font-questrial", display: "swap" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono", display: "swap" });

export const metadata = {
  title: "Diarch Entertainment Network — Building Bihar's Cultural Economy",
  description:
    "An entertainment network financing, producing and distributing the stories of a region the industry keeps skipping. OTT, music, events, celebrity management and talent development from Patna, Bihar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${questrial.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
