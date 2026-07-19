import type { Metadata } from "next";
import { LegalPage } from "../components/legal-page";

export const metadata: Metadata = { title: "Termos de Uso" };

const sections = [
  { title: "1. Produto digital", paragraphs: ["Os Devocionais Caminho Cristão — 30 e 365 Dias — são materiais digitais. A compra não inclui produto físico ou envio pelos Correios."] },
  { title: "2. Acesso e uso", paragraphs: ["O material é destinado ao uso pessoal do comprador. Não é permitido revender, distribuir, compartilhar publicamente ou reproduzir o conteúdo, total ou parcialmente, sem autorização."] },
  { title: "3. Pagamento e entrega", paragraphs: ["O pagamento e a liberação de acesso são processados pela Kiwify. O prazo de aprovação pode variar conforme a forma de pagamento escolhida e as regras da plataforma."] },
  { title: "4. Garantia", paragraphs: ["O comprador poderá solicitar reembolso dentro do prazo de 7 dias, contado conforme a confirmação da compra, observando o procedimento e as regras apresentadas pela plataforma de pagamento."] },
  { title: "5. Responsabilidade", paragraphs: ["O conteúdo tem finalidade devocional e educativa. Ele não substitui aconselhamento pastoral, psicológico, médico ou qualquer acompanhamento profissional necessário."] },
  { title: "6. Direitos autorais", paragraphs: ["Textos, identidade visual, diagramação e materiais incluídos na oferta são protegidos por direitos autorais. O uso indevido pode gerar as medidas cabíveis."] },
  { title: "7. Suporte", paragraphs: ["Em caso de dúvidas sobre compra, acesso ou garantia, utilize o canal de suporte informado no checkout ou no comprovante enviado por e-mail."] },
];

export default function TermsPage() {
  return <LegalPage title="Termos de Uso" updatedAt="19 de julho de 2026" sections={sections} />;
}
