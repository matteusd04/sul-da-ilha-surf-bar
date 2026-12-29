import type { Metadata, Viewport } from "next";
import { Castoro, Jost } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const titulo = Castoro({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--fonte-titulo",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fonte-sans",
});

export const metadata: Metadata = {
  title: "Sul da Ilha Surf Bar | Armação, Florianópolis",
  description:
    "Burguers artesanais, frutos do mar, caipirinhas e drinks na Armação do Pântano do Sul, Florianópolis. Av. Antônio Borges dos Santos, 792.",
};

export const viewport: Viewport = { themeColor: "#0A1418" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
