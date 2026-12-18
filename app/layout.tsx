import type { Metadata, Viewport } from "next";
import { Saira } from "next/font/google";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";
import { empresa, whats } from "@/lib/dados";
import "./globals.css";

const saira = Saira({ subsets: ["latin"], style: ["normal", "italic"], axes: ["wdth"], variable: "--font-saira" });

export const metadata: Metadata = {
  metadataBase: new URL("https://molinarimotors.com.br"),
  title: { default: empresa.seo.titulo, template: "%s | Molinari Motors" },
  description: empresa.seo.descricao,
  openGraph: { siteName: "Molinari Motors", locale: "pt_BR", type: "website", images: ["/marca/loja.webp"] },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={saira.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-azul focus:p-3 focus:font-bold">Pular para o conteúdo</a>
        <Cabecalho zap={whats("Olá! Vim pelo site da Molinari Motors.")} />
        <main id="conteudo">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
