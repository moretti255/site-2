import type { ProductKey } from "@/config/products";
import { products } from "@/config/products";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function productPayload(productKey: ProductKey) {
  const product = products[productKey];

  return {
    content_name: product.title,
    content_ids: [productKey],
    content_type: "product",
    currency: "BRL",
    value: Number(product.price.replace(/[^\d,]/g, "").replace(",", ".")),
  };
}

function track(event: "ViewContent" | "AddToCart" | "InitiateCheckout", productKey?: ProductKey) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;

  window.fbq("track", event, productKey ? productPayload(productKey) : undefined);
}

export const trackViewContent = () => track("ViewContent");
export const trackAddToCart = (productKey: ProductKey) => track("AddToCart", productKey);
export const trackInitiateCheckout = (productKey: ProductKey) => track("InitiateCheckout", productKey);

// META PIXEL: insira o script-base oficial do seu Pixel no layout da aplicação.
// As funções acima passam a funcionar automaticamente quando window.fbq estiver disponível.
