import type { Metadata } from "next";
import { LegalPage } from "../components/legal-page";

export const metadata: Metadata = { title: "Política de Privacidade" };

const sections = [
  { title: "1. Sobre esta política", paragraphs: ["Esta política explica, de forma simples, como informações podem ser tratadas ao navegar nesta página e ao adquirir um dos Devocionais Caminho Cristão — 30 ou 365 Dias."] },
  { title: "2. Dados da compra", paragraphs: ["A finalização da compra acontece no ambiente da Kiwify. Dados cadastrais e de pagamento informados no checkout são tratados pela plataforma conforme a política e os termos dela. Esta página não armazena dados de cartão."] },
  { title: "3. Dados de navegação", paragraphs: ["A hospedagem e ferramentas de análise eventualmente configuradas podem registrar dados técnicos, como tipo de dispositivo, páginas visitadas e endereço IP, com a finalidade de segurança, funcionamento e melhoria da experiência."] },
  { title: "4. Compartilhamento", paragraphs: ["Não comercializamos dados pessoais. Informações podem ser compartilhadas apenas com fornecedores necessários à operação da página, processamento da compra, entrega do produto e cumprimento de obrigações legais."] },
  { title: "5. Seus direitos", paragraphs: ["Você pode solicitar informações, correção ou exclusão de dados que estejam sob responsabilidade do Caminho Cristão. Para isso, utilize o canal de suporte informado no checkout ou no comprovante da compra."] },
  { title: "6. Atualizações", paragraphs: ["Esta política pode ser atualizada para refletir mudanças na operação ou na legislação aplicável. A data da versão mais recente será indicada no topo desta página."] },
];

export default function PrivacyPage() {
  return <LegalPage title="Política de Privacidade" updatedAt="19 de julho de 2026" sections={sections} />;
}
