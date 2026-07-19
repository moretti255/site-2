"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProductKey } from "@/config/products";
import { products } from "@/config/products";
import { trackInitiateCheckout } from "@/lib/meta-pixel";

type CheckoutLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  productKey: ProductKey;
  children: ReactNode;
  showIcon?: boolean;
};

export function CheckoutLink({ productKey, children, className = "", showIcon = true, onClick, ...props }: CheckoutLinkProps) {
  const product = products[productKey];

  return (
    <a
      {...props}
      href={product.checkout}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`${children}. Abrir checkout seguro em nova aba`}
      onClick={(event) => {
        trackInitiateCheckout(productKey);
        onClick?.(event);
      }}
    >
      <span>{children}</span>
      {showIcon ? <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2} /> : null}
    </a>
  );
}
