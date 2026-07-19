import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandSymbol } from "./product-mockups";

type LegalSection = {
  title: string;
  paragraphs: string[];
};

export function LegalPage({ title, updatedAt, sections }: { title: string; updatedAt: string; sections: LegalSection[] }) {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <Link href="/" className="legal-brand" aria-label="Voltar para a página inicial">
          <BrandSymbol />
          <span>Caminho Cristão</span>
        </Link>
        <Link href="/" className="legal-back"><ArrowLeft size={16} /> Voltar para o site</Link>
        <header className="legal-header">
          <span className="eyebrow">TRANSPARÊNCIA E CONFIANÇA</span>
          <h1>{title}</h1>
          <p>Última atualização: {updatedAt}</p>
        </header>
        <div className="legal-content">
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
