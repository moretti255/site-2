"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ArrowDown, Clock3, X } from "lucide-react";
import { products } from "@/config/products";
import { promotionEndDate } from "@/config/site";
import { trackViewContent } from "@/lib/meta-pixel";
import { CheckoutLink } from "./checkout-link";

type ModalKind = "timed" | "exit" | null;

function getRemainingTime(target: string) {
  const difference = new Date(target).getTime() - Date.now();
  if (!target || Number.isNaN(difference) || difference <= 0) return null;

  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
}

export function PromotionBar() {
  const [remaining, setRemaining] = useState(() => getRemainingTime(promotionEndDate));

  useEffect(() => {
    if (!promotionEndDate) return;
    const timer = window.setInterval(() => setRemaining(getRemainingTime(promotionEndDate)), 1_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="promotion-bar">
      <div className="container-shell promotion-inner">
        <span>Condição especial disponível por tempo limitado.</span>
        {remaining ? (
          <span className="promotion-countdown" aria-label="Tempo restante da condição especial">
            <Clock3 aria-hidden="true" size={14} />
            {remaining.days > 0 ? `${remaining.days}d ` : ""}
            {String(remaining.hours).padStart(2, "0")}:{String(remaining.minutes).padStart(2, "0")}:{String(remaining.seconds).padStart(2, "0")}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function ConversionModal({ kind, onClose }: { kind: Exclude<ModalKind, null>; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isExit = kind === "exit";

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("button, a")?.focus();
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel) return;
      const focusable = [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <m.div
      className="modal-backdrop"
      role="presentation"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <m.div
        ref={panelRef}
        className="conversion-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="conversion-modal-title"
        initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Fechar janela">
          <X aria-hidden="true" size={20} />
        </button>
        <span className="modal-kicker">CAMINHO CRISTÃO</span>
        <h2 id="conversion-modal-title">{isExit ? "Antes de ir..." : "Sua jornada pode começar hoje."}</h2>
        <p>
          {isExit
            ? "Talvez este seja o momento ideal para fortalecer sua rotina com Deus."
            : "Escolha o devocional ideal e fortaleça sua caminhada com Deus."}
        </p>
        <div className="modal-actions">
          <CheckoutLink productKey="devotional30" className="modal-product-button" onClick={onClose}>
            30 Dias · {products.devotional30.price}
          </CheckoutLink>
          <CheckoutLink productKey="devotional365" className="modal-product-button modal-product-button-featured" onClick={onClose}>
            365 Dias · {products.devotional365.price}
          </CheckoutLink>
        </div>
        <small>Pagamento único · acesso digital · 7 dias de garantia</small>
      </m.div>
    </m.div>
  );
}

export function ConversionLayer() {
  const [modal, setModal] = useState<ModalKind>(null);
  const [showMobileNudge, setShowMobileNudge] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    trackViewContent();

    const fallbackSeen = new Set<string>();
    const hasSeen = (scope: "local" | "session", key: string) => {
      try {
        return window[scope === "local" ? "localStorage" : "sessionStorage"].getItem(key) === "shown";
      } catch {
        return fallbackSeen.has(key);
      }
    };
    const markSeen = (scope: "local" | "session", key: string) => {
      fallbackSeen.add(key);
      try {
        window[scope === "local" ? "localStorage" : "sessionStorage"].setItem(key, "shown");
      } catch {
        // O estado em memória preserva o comportamento quando o navegador bloqueia storage.
      }
    };

    const timer = window.setTimeout(() => {
      if (!hasSeen("local", "caminho-popup-20s-v1")) {
        markSeen("local", "caminho-popup-20s-v1");
        setModal("timed");
      }
    }, 20_000);

    function handleExitIntent(event: MouseEvent) {
      if (event.clientY > 0 || window.innerWidth < 768) return;
      if (hasSeen("local", "caminho-popup-exit-v1")) return;
      markSeen("local", "caminho-popup-exit-v1");
      setModal((current) => current || "exit");
    }

    function handleScroll() {
      if (window.innerWidth > 760 || hasSeen("session", "caminho-mobile-compare-v1")) return;
      const progress = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (progress >= 0.6) {
        markSeen("session", "caminho-mobile-compare-v1");
        setShowMobileNudge(true);
      }
    }

    document.addEventListener("mouseleave", handleExitIntent);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseleave", handleExitIntent);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const nudgeAnimation = useMemo(
    () => (reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 12 } }),
    [reduceMotion],
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <a className="floating-start-button" href="#oferta" aria-label="Ir para as opções de devocionais">
        Começar Agora <ArrowDown aria-hidden="true" size={17} />
      </a>

      <AnimatePresence>
        {showMobileNudge ? (
          <m.aside className="mobile-compare-nudge" {...nudgeAnimation} role="status">
            <button type="button" onClick={() => setShowMobileNudge(false)} aria-label="Fechar sugestão"><X size={16} /></button>
            <strong>Ainda está em dúvida?</strong>
            <span>Compare os dois devocionais.</span>
            <a
              href="#comparacao"
              onClick={() => setShowMobileNudge(false)}
            >
              Comparar
            </a>
          </m.aside>
        ) : null}
      </AnimatePresence>

      <div className="mobile-purchase-bar" aria-label="Compra rápida">
        <div className="mobile-purchase-option">
          <span><b>30 Dias</b><small>{products.devotional30.price}</small></span>
          <CheckoutLink productKey="devotional30" showIcon={false}>Comprar</CheckoutLink>
        </div>
        <div className="mobile-purchase-option mobile-purchase-option-featured">
          <span><b>365 Dias</b><small>{products.devotional365.price}</small></span>
          <CheckoutLink productKey="devotional365" showIcon={false}>Comprar</CheckoutLink>
        </div>
      </div>

      <AnimatePresence>
        {modal ? <ConversionModal kind={modal} onClose={() => setModal(null)} /> : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
