import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dental AI Lab | Gestion du cabinet",
  description: "Prototype local de gestion dentaire et d'intégration IA locale.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
