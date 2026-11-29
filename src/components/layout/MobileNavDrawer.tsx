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

/** Focus-trapped dark forest green slide-over mobile drawer matching the sticky header. */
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
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-[#093628] text-white shadow-2xl"
      >
        <div className="flex h-[58px] items-center justify-between border-b border-white/15 px-5">
          <Link
            href="/"
            onClick={onClose}
            className="inline-flex items-center rounded bg-white px-2 py-0.5"
            aria-label="CENTRAGENESIS Home"
          >
            <Image
              src={BRAND.logoPath}
              alt={BRAND.name}
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              className="h-7 w-auto object-contain"
            />
          </Link>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:bg-white/10"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <nav aria-label="Mobile sections" className="space-y-1">
            {BRAND.navLinks.map((item) => (
              <Link
                key={item.sectionId}
                href={item.href}
                onClick={onClose}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white/95 transition-colors hover:bg-white/10 hover:text-[#F4D573]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-7 border-t border-white/15 pt-6">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F4D573]">
              Three Kids Formulations
            </p>
            <div className="mt-3 space-y-2">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 transition-colors hover:bg-white/10"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: product.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-white">
                      {product.name}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-white/70"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 px-5 py-4">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F4D573]">
            {BRAND.tagline}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-white/75">
            {BRAND.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
