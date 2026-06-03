import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "Bruno Imports | Especialista Apple & Tecnologia Premium",
  description: "Assistência técnica especializada em iPhone, MacBook e Apple Watch. Curadoria de importados premium em Brasil Novo - PA. Sua tecnologia no próximo nível.",
  keywords: ["iPhone", "Apple", "Assistência Técnica", "Brasil Novo", "Pará", "Importados", "Reparo iPhone", "Acessórios Apple"],
  authors: [{ name: "Bruno Imports" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://brunoimports.com.br",
    title: "Bruno Imports | Especialista Apple & Tecnologia Premium",
    description: "Assistência técnica especializada em iPhone e curadoria de importados premium.",
    siteName: "Bruno Imports",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
