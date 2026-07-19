import type { Metadata } from "next";
import { LandingPage } from "./components/landing";

export const metadata: Metadata = {
  title: "Devocionais Caminho Cristão — 30 e 365 Dias",
  description:
    "Escolha entre os devocionais de 30 e 365 dias para fortalecer sua fé e criar uma rotina diária com Deus.",
};

export default function Home() {
  return <LandingPage />;
}
