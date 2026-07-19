import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f1e7",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);
  const title = "Devocionais Caminho Cristão — 30 e 365 Dias";
  const description = "Escolha o devocional ideal para fortalecer sua fé e criar uma rotina diária de leitura da Palavra de Deus.";

  return {
    metadataBase: baseUrl,
    title: { default: title, template: "%s | Caminho Cristão" },
    description,
    keywords: ["devocional cristão", "devocional 30 dias", "devocional 365 dias", "rotina de oração", "fé cristã", "devocional digital"],
    authors: [{ name: "Caminho Cristão" }],
    creator: "Caminho Cristão",
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "pt_BR",
      siteName: "Caminho Cristão",
      url: "/",
      images: [{ url: new URL("/og-30-365.jpg", baseUrl).toString(), width: 1536, height: 1024, alt: "Devocionais Caminho Cristão — 30 e 365 Dias" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL("/og-30-365.jpg", baseUrl).toString()],
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
