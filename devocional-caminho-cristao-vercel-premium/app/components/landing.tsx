import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowRight,
  BookHeart,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Download,
  Feather,
  FileText,
  HeartHandshake,
  Laptop,
  Lightbulb,
  LockKeyhole,
  NotebookPen,
  PenLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SunMedium,
  TabletSmartphone,
} from "lucide-react";
import type { ProductKey } from "@/config/products";
import { products } from "@/config/products";
import { CheckoutLink } from "./checkout-link";
import { ConversionLayer, PromotionBar } from "./conversion-ui";
import { BrandSymbol, DeviceShowcase, HeroProductMockup, PagePreviewCards } from "./product-mockups";

const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: BookOpen, title: "Versículos diários", text: "Uma passagem bíblica selecionada para orientar cada encontro." },
  { icon: HeartHandshake, title: "Orações guiadas", text: "Um ponto de partida acolhedor para conversar com Deus." },
  { icon: Feather, title: "Reflexões profundas", text: "Leituras claras, sensíveis e conectadas à vida real." },
  { icon: Lightbulb, title: "Aplicações práticas", text: "Pequenos passos para levar a Palavra para a sua rotina." },
  { icon: NotebookPen, title: "Espaço para anotações", text: "Registre aprendizados, orações e o que tocou seu coração." },
  { icon: Clock3, title: "Leitura em poucos minutos", text: "Uma estrutura simples para manter mesmo nos dias corridos." },
  { icon: Download, title: "Acesso imediato", text: "Material digital liberado após a confirmação do pagamento." },
  { icon: TabletSmartphone, title: "Em qualquer dispositivo", text: "Leia no celular, tablet ou computador e imprima se quiser." },
];

const faqs = [
  { question: "Como recebo?", answer: "Após a confirmação do pagamento, a Kiwify envia as instruções de acesso para o e-mail informado na compra." },
  { question: "É físico?", answer: "Não. Os dois devocionais são produtos digitais. Nenhum material será enviado pelos Correios." },
  { question: "Posso ler no celular?", answer: "Sim. O material foi pensado para uma leitura confortável no celular, tablet ou computador." },
  { question: "Quanto tempo tenho acesso?", answer: "Você poderá baixar o material e mantê-lo em seus dispositivos. As condições de acesso também aparecem no checkout da Kiwify." },
  { question: "Como funciona a garantia?", answer: "Você tem 7 dias para solicitar o reembolso, seguindo as políticas e o processo da plataforma de pagamento." },
  { question: "Qual a diferença entre 30 e 365 dias?", answer: "O plano de 30 dias é ideal para começar e criar ritmo. O de 365 dias acompanha você durante todo o ano e oferece o melhor custo-benefício por dia de conteúdo." },
];

const productDetails: Record<ProductKey, { days: string; description: string; highlights: string[]; label: string }> = {
  devotional30: {
    days: "30 dias",
    label: "PARA COMEÇAR",
    description: "Uma jornada objetiva para recomeçar, criar constância e fortalecer sua rotina espiritual.",
    highlights: ["30 encontros devocionais", "Ideal para criar o hábito", "Leitura simples e progressiva", "3 bônus complementares"],
  },
  devotional365: {
    days: "365 dias",
    label: "PLANO EM DESTAQUE",
    description: "Um ano inteiro de direção diária para caminhar com mais constância e profundidade.",
    highlights: ["365 encontros devocionais", "Acompanhamento para o ano todo", "Melhor custo-benefício", "3 bônus complementares"],
  },
};

function SectionHeading({ eyebrow, title, text, center = false, light = false }: { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <header className={`section-heading ${center ? "section-heading-center" : ""} ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow"><Sparkles aria-hidden="true" size={14} />{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </header>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <a href="#inicio" className="brand" aria-label="Caminho Cristão — início">
          <BrandSymbol />
          <span><strong>Caminho</strong> Cristão</span>
        </a>
        <nav className="header-nav" aria-label="Navegação principal">
          <a href="#beneficios">Benefícios</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#comparacao">Comparar</a>
        </nav>
        <a className="header-cta" href="#oferta">Escolher devocional <ArrowRight aria-hidden="true" size={15} /></a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="container-shell hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker"><span /> DEVOCIONAIS DIGITAIS · 30 E 365 DIAS</span>
          <h1>Fortaleça sua fé <em>todos os dias.</em></h1>
          <p className="hero-subtitle">Escolha o devocional ideal para transformar sua rotina espiritual e criar um hábito diário de leitura da Palavra de Deus.</p>
          <div className="hero-actions">
            <CheckoutLink productKey="devotional30" className="primary-button">
              QUERO O DEVOCIONAL DE 30 DIAS
            </CheckoutLink>
            <CheckoutLink productKey="devotional365" className="primary-button primary-button-dark">
              QUERO O DEVOCIONAL DE 365 DIAS
            </CheckoutLink>
          </div>
          <div className="hero-trust" aria-label="Informações da compra">
            <span><CheckCircle2 aria-hidden="true" size={17} /> Acesso imediato</span>
            <span><FileText aria-hidden="true" size={17} /> Produto digital</span>
            <span><LockKeyhole aria-hidden="true" size={17} /> Pagamento seguro</span>
            <span><Smartphone aria-hidden="true" size={17} /> Funciona no celular</span>
          </div>
        </div>
        <div className="hero-visual"><HeroProductMockup /></div>
      </div>
      <a className="hero-scroll" href="#oferta" aria-label="Ver as opções de devocionais">
        Escolha sua jornada <ArrowDown aria-hidden="true" size={16} />
      </a>
    </section>
  );
}

function ProductCard({ productKey, featured = false }: { productKey: ProductKey; featured?: boolean }) {
  const product = products[productKey];
  const detail = productDetails[productKey];

  return (
    <article className={`product-card ${featured ? "product-card-featured" : ""}`}>
      {featured ? <span className="featured-ribbon">MELHOR CUSTO-BENEFÍCIO</span> : null}
      <div className="product-card-top">
        <span className="product-label">{detail.label}</span>
        <CalendarDays aria-hidden="true" size={27} strokeWidth={1.5} />
      </div>
      <h3>{detail.days}</h3>
      <p>{detail.description}</p>
      <div className="product-price">
        <span>De <s>{product.priceOld}</s> por</span>
        <strong>{product.price}</strong>
        <small>pagamento único</small>
      </div>
      <ul>
        {detail.highlights.map((item) => <li key={item}><Check aria-hidden="true" size={16} />{item}</li>)}
      </ul>
      <CheckoutLink productKey={productKey} className={`primary-button product-button ${featured ? "primary-button-dark" : ""}`}>
        ESCOLHER {detail.days.toUpperCase()}
      </CheckoutLink>
      <span className="secure-note"><ShieldCheck aria-hidden="true" size={15} /> Checkout seguro na Kiwify</span>
    </article>
  );
}

function OffersSection() {
  return (
    <section id="oferta" className="offers-section reveal-section">
      <div className="container-shell">
        <SectionHeading
          eyebrow="ESCOLHA O SEU CAMINHO"
          title="Comece por 30 dias ou caminhe com Deus durante o ano inteiro"
          text="As duas opções seguem a mesma proposta: tornar o seu encontro diário com Deus mais simples, profundo e possível."
          center
        />
        <div className="product-grid">
          <ProductCard productKey="devotional30" />
          <ProductCard productKey="devotional365" featured />
        </div>
        <p className="offer-assurance"><LockKeyhole aria-hidden="true" size={16} /> Você será direcionado para o ambiente oficial e seguro da Kiwify em uma nova aba.</p>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section id="beneficios" className="benefits-section reveal-section">
      <div className="container-shell">
        <SectionHeading
          eyebrow="UM ENCONTRO COMPLETO"
          title="Tudo preparado para você apenas abrir, ler, refletir e orar"
          text="Você não precisa decidir por onde começar. Cada dia oferece uma direção clara e um espaço de pausa na rotina."
          center
        />
        <div className="benefits-grid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article className="benefit-card" key={title}>
              <span className="benefit-icon"><Icon aria-hidden="true" size={23} strokeWidth={1.7} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
        <div className="section-dual-cta">
          <CheckoutLink productKey="devotional30" className="text-cta">Começar com 30 dias</CheckoutLink>
          <CheckoutLink productKey="devotional365" className="text-cta text-cta-dark">Quero o plano de 365 dias</CheckoutLink>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { icon: LockKeyhole, number: "01", title: "Comprar", text: "Escolha 30 ou 365 dias e finalize no checkout seguro." },
    { icon: Download, number: "02", title: "Receber automaticamente", text: "O acesso é enviado após a confirmação do pagamento." },
    { icon: SunMedium, number: "03", title: "Começar a leitura", text: "Abra no seu dispositivo e inicie o primeiro encontro." },
  ];

  return (
    <section id="como-funciona" className="steps-section reveal-section">
      <div className="container-shell">
        <SectionHeading eyebrow="SIMPLES DO INÍCIO AO FIM" title="Três passos para começar" center />
        <div className="steps-grid">
          {steps.map(({ icon: Icon, number, title, text }, index) => (
            <article className="step-card" key={number}>
              <span className="step-number">{number}</span>
              <span className="step-icon"><Icon aria-hidden="true" size={25} strokeWidth={1.6} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              {index < steps.length - 1 ? <ArrowRight className="step-arrow" aria-hidden="true" size={22} /> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductVisualSection() {
  return (
    <section className="product-visual-section reveal-section">
      <div className="container-shell">
        <SectionHeading
          eyebrow="LEVE COM VOCÊ"
          title="Seu momento com Deus, onde você estiver"
          text="Abra no celular, tablet ou computador. Se preferir escrever à mão, também pode imprimir as páginas."
          center
          light
        />
        <DeviceShowcase />
        <div className="device-features">
          <span><Smartphone aria-hidden="true" size={18} /> Celular</span>
          <span><Laptop aria-hidden="true" size={18} /> Computador</span>
          <span><PenLine aria-hidden="true" size={18} /> Impressão opcional</span>
        </div>
      </div>
      <div className="container-shell previews-wrap">
        <div className="preview-heading">
          <span>UMA PRÉVIA DAS PÁGINAS</span>
          <p>Leitura confortável, hierarquia clara e espaço para registrar o que tocar o seu coração.</p>
        </div>
        <PagePreviewCards />
      </div>
    </section>
  );
}

const comparisonRows = [
  ["Período da jornada", "30 dias", "365 dias"],
  ["Reflexões devocionais", "30", "365"],
  ["Versículos e orações", "Inclusos", "Inclusos"],
  ["Aplicações práticas", "Inclusas", "Inclusas"],
  ["Espaço para anotações", "Incluso", "Incluso"],
  ["Melhor para", "Criar o hábito", "Manter o hábito o ano todo"],
  ["Investimento", products.devotional30.price, products.devotional365.price],
];

function ComparisonSection() {
  return (
    <section id="comparacao" className="comparison-section reveal-section">
      <div className="container-shell">
        <SectionHeading
          eyebrow="COMPARE AS OPÇÕES"
          title="Qual jornada combina com o seu momento?"
          text="Comece com uma experiência de 30 dias ou escolha a continuidade de um ano inteiro."
          center
        />
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <caption className="sr-only">Comparação entre os devocionais de 30 e 365 dias</caption>
            <thead><tr><th>O que comparar</th><th>30 dias</th><th className="featured-column">365 dias</th></tr></thead>
            <tbody>
              {comparisonRows.map(([label, thirty, annual]) => (
                <tr key={label}><th scope="row">{label}</th><td>{thirty}</td><td className="featured-column">{annual}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="comparison-mobile-cards">
          <article>
            <span>DEVOCIONAL 30 DIAS</span>
            {comparisonRows.map(([label, thirty]) => <p key={label}><small>{label}</small><strong>{thirty}</strong></p>)}
            <CheckoutLink productKey="devotional30" className="primary-button">COMPRAR 30 DIAS</CheckoutLink>
          </article>
          <article className="comparison-mobile-featured">
            <span>DEVOCIONAL 365 DIAS</span>
            {comparisonRows.map(([label, , annual]) => <p key={label}><small>{label}</small><strong>{annual}</strong></p>)}
            <CheckoutLink productKey="devotional365" className="primary-button primary-button-dark">COMPRAR 365 DIAS</CheckoutLink>
          </article>
        </div>
        <div className="section-dual-cta comparison-actions">
          <CheckoutLink productKey="devotional30" className="primary-button">QUERO 30 DIAS</CheckoutLink>
          <CheckoutLink productKey="devotional365" className="primary-button primary-button-dark">QUERO 365 DIAS</CheckoutLink>
        </div>
      </div>
    </section>
  );
}

function GuaranteeSection() {
  return (
    <section className="guarantee-section reveal-section">
      <div className="container-shell guarantee-card">
        <div className="guarantee-seal"><ShieldCheck aria-hidden="true" size={45} strokeWidth={1.35} /><span>7<small>DIAS</small></span></div>
        <div className="guarantee-copy">
          <span className="eyebrow">SUA DECISÃO, SEM PRESSÃO</span>
          <h2>Conheça o material com tranquilidade</h2>
          <p>Você conta com garantia de 7 dias, conforme as políticas da plataforma de pagamento. Se o material não fizer sentido para você, poderá solicitar o reembolso dentro desse período.</p>
        </div>
        <div className="guarantee-mark"><BookHeart aria-hidden="true" size={27} /><span>Compra protegida</span></div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="faq-section reveal-section">
      <div className="container-shell faq-grid">
        <div className="faq-intro">
          <SectionHeading eyebrow="DÚVIDAS FREQUENTES" title="Tudo o que você precisa saber antes de começar" text="Respostas diretas sobre acesso, formato, garantia e a diferença entre as duas jornadas." />
          <div className="faq-note"><CheckCircle2 aria-hidden="true" size={21} /><span><strong>Pagamento único</strong>Sem mensalidade ou cobrança recorrente.</span></div>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question} open={index === 0}>
              <summary><span>{faq.question}</span><ChevronDown aria-hidden="true" size={19} /></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className="final-cta-section reveal-section">
      <div className="container-shell final-cta-card">
        <span className="eyebrow eyebrow-light"><Sparkles aria-hidden="true" size={14} /> SEU PRÓXIMO PASSO</span>
        <h2>Separe alguns minutos por dia para aquilo que pode sustentar todos os outros.</h2>
        <p>Escolha a jornada que cabe no seu momento e comece hoje.</p>
        <div className="final-cta-actions">
          <CheckoutLink productKey="devotional30" className="primary-button">30 DIAS · {products.devotional30.price}</CheckoutLink>
          <CheckoutLink productKey="devotional365" className="primary-button primary-button-light">365 DIAS · {products.devotional365.price}</CheckoutLink>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-main">
        <div className="footer-brand">
          <a href="#inicio" className="brand brand-light"><BrandSymbol /><span><strong>Caminho</strong> Cristão</span></a>
          <p>Devocionais digitais para cultivar fé, paz e constância — um dia de cada vez.</p>
        </div>
        <div className="footer-links">
          <span>INFORMAÇÕES</span>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
          <Link href="/termos-de-uso">Termos de Uso</Link>
          <a href="#faq">Contato</a>
        </div>
        <div className="footer-secure">
          <FileText aria-hidden="true" size={19} />
          <span><strong>Produto digital</strong>Acesso enviado após a confirmação da compra</span>
        </div>
      </div>
      <div className="container-shell footer-bottom">
        <p>© {new Date().getFullYear()} Caminho Cristão. Todos os direitos reservados.</p>
        <p>Este produto não substitui aconselhamento pastoral, psicológico ou médico.</p>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <>
      <PromotionBar />
      <Header />
      <main>
        <HeroSection />
        <OffersSection />
        <BenefitsSection />
        <HowItWorksSection />
        <ProductVisualSection />
        <ComparisonSection />
        <GuaranteeSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <ConversionLayer />
    </>
  );
}
