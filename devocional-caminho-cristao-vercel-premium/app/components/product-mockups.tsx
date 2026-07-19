import Image from "next/image";
import { Check, Feather, Heart, Sun } from "lucide-react";

function CrossMark({ small = false }: { small?: boolean }) {
  return <span aria-hidden="true" className={small ? "cross-mark cross-mark-small" : "cross-mark"} />;
}

export function BrandSymbol() {
  return (
    <span className="brand-symbol" aria-hidden="true">
      <CrossMark small />
    </span>
  );
}

export function HeroProductMockup() {
  return (
    <figure className="hero-product-stage hero-product-stage-photo">
      <Image
        className="hero-product-photo"
        src="/images/hero-products-30-365.webp"
        alt="Devocionais Caminho Cristão de 30 e 365 dias ao lado de um celular"
        width="1000"
        height="1500"
        priority
        unoptimized
      />
      <div className="access-badge">
        <span className="access-badge-icon"><Check size={15} strokeWidth={2.5} /></span>
        <span><strong>Escolha sua jornada</strong><small>30 ou 365 dias</small></span>
      </div>
    </figure>
  );
}

export function DeviceShowcase() {
  return (
    <figure className="device-showcase-photo-wrap">
      <Image
        className="device-showcase-photo"
        src="/images/product-showcase-v2.webp"
        alt="Devocional disponível em computador, tablet, celular e páginas impressas"
        width="1500"
        height="1000"
        loading="lazy"
        unoptimized
      />
      <figcaption>Um único material, do seu jeito: leia na tela ou imprima para escrever à mão.</figcaption>
    </figure>
  );
}

export function PagePreviewCards() {
  const previews = [
    { day: "DIA 01", title: "Recomeçar com Deus", icon: Sun },
    { day: "DIA 12", title: "Paz para a mente cansada", icon: Heart },
    { day: "DIA 24", title: "Firme mesmo nos dias difíceis", icon: Feather },
  ];

  return (
    <div className="page-preview-grid">
      {previews.map(({ day, title, icon: Icon }) => (
        <article className="page-preview-card" key={day}>
          <div className="preview-card-top">
            <span>{day}</span>
            <Icon size={18} />
          </div>
          <h3>{title}</h3>
          <p className="preview-verse">“A tua palavra é lâmpada que ilumina os meus passos.”</p>
          <div className="preview-lines"><i /><i /><i /><i /></div>
          <div className="preview-question">PARA REFLETIR</div>
          <div className="preview-lines short-lines"><i /><i /></div>
        </article>
      ))}
    </div>
  );
}
