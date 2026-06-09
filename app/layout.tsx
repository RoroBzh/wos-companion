import type { Metadata } from "next";
import {
  Fredoka,
  Plus_Jakarta_Sans,
  Orbitron,
  Cinzel,
  Audiowide,
  Pacifico,
  Monoton,
} from "next/font/google";
import "./globals.css";

// Typo ludique pour les titres / chiffres
const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Typo de texte courant
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Polices de pseudo (Centre VIP) — débloquées à VIP 10
const orbitron = Orbitron({ variable: "--font-orbitron", subsets: ["latin"], weight: ["600", "800"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["600", "700"] });
const audiowide = Audiowide({ variable: "--font-audiowide", subsets: ["latin"], weight: ["400"] });
const pacifico = Pacifico({ variable: "--font-pacifico", subsets: ["latin"], weight: ["400"] });
const monoton = Monoton({ variable: "--font-monoton", subsets: ["latin"], weight: ["400"] });

const fontVars = [orbitron, cinzel, audiowide, pacifico, monoton]
  .map((f) => f.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "WOS Companion",
  description:
    "Compagnon Whiteout Survival : tableau de bord, événements, conseils et système VIP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${fredoka.variable} ${jakarta.variable} ${fontVars} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
