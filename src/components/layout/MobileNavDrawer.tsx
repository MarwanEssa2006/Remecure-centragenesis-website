"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/products";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

/** Focus-trapped full-screen black mobile menu that matches the sticky header. */
export function MobileNavDrawer({
  isOpen,
  onClose,
  triggerRef,
}: MobileNavDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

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
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-50 flex flex-col bg-black text-white md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-4">
        <Link
          href="/"
          onClick={onClose}
          className="inline-flex items-center"
          aria-label={`${BRAND.name} — Homepage`}
        >
          <Image
            src={BRAND.logoWhitePath}
            alt={BRAND.name}
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            className="h-[40px] w-auto"
          />
        </Link>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center text-white"
          aria-label="Close navigation menu"
        >
          <X className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto px-6 pb-8 pt-10">
        <nav aria-label="Mobile sections" className="flex flex-col gap-5">
          {BRAND.navLinks.map((item) => (
            <Link
              key={item.sectionId}
              href={item.href}
              onClick={onClose}
              className="font-display text-[34px] uppercase leading-none tracking-[-0.05em] text-white transition-colors hover:text-brand-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="text-[13px] uppercase tracking-[-0.01em] text-white/60">
            The Kids Collection
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {PRODUCTS.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 text-[18px] text-white transition-colors hover:text-brand-gold"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: product.accentHex }}
                      aria-hidden="true"
                    />
                    {product.name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-white/60" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-auto pt-10 text-[12px] leading-relaxed text-white/55">
          {BRAND.disclaimer}
        </p>
      </div>
    </div>
  );
}
