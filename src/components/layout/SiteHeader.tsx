"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";
import { MobileNavDrawer } from "./MobileNavDrawer";

const SCROLL_SPY_SECTIONS = [
  "collection",
  "formulation-statement",
  "philosophy",
  "why-choose",
  "transparency",
  "contact",
] as const;

type ActiveKey = "collection" | "philosophy" | "contact" | null;

/** Sticky black header with right-aligned scroll-spy links, as on the reference. */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [scrolledActive, setScrolledActive] = useState<ActiveKey>(null);

  const collectionRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const isCollectionMenuOpen = menuOpenPath === pathname;
  const isMobileOpen = drawerPath === pathname;
  const isProductRoute = pathname.startsWith("/products/");
  const activeKey: ActiveKey = isProductRoute ? "collection" : scrolledActive;

  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          if (id === "collection" || id === "formulation-statement") {
            setScrolledActive("collection");
          } else if (id === "philosophy") {
            setScrolledActive("philosophy");
          } else if (id === "contact") {
            setScrolledActive("contact");
          } else if (id === "why-choose" || id === "transparency") {
            setScrolledActive(null);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    for (const id of SCROLL_SPY_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isCollectionMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpenPath(null);
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        collectionRef.current &&
        !collectionRef.current.contains(event.target as Node)
      ) {
        setMenuOpenPath(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isCollectionMenuOpen]);

  const linkClass = (isActive: boolean) =>
    cn(
      "relative inline-block py-1 text-[16px] leading-none tracking-[-0.01em] underline-offset-[6px] transition-colors duration-200",
      isActive
        ? "text-brand-gold underline decoration-1"
        : "text-white hover:text-brand-gold"
    );

  return (
    <>
      <header className="sticky top-0 z-40 h-[var(--header-h)] w-full bg-black text-white">
        <div className="flex h-full w-full items-center justify-between px-4 sm:px-[16px] md:pr-[34px]">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-85"
            aria-label={`${BRAND.name} — Homepage`}
          >
            <Image
              src={BRAND.logoWhitePath}
              alt={BRAND.name}
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              className="h-[40px] w-auto"
              loading="eager"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-[36px] md:flex"
          >
            <div
              ref={collectionRef}
              className="relative"
              onMouseEnter={() => setMenuOpenPath(pathname)}
              onMouseLeave={() => setMenuOpenPath(null)}
            >
              <Link
                href="/#collection"
                onFocus={() => setMenuOpenPath(pathname)}
                onClick={() => setMenuOpenPath(null)}
                aria-expanded={isCollectionMenuOpen}
                aria-haspopup="true"
                className={linkClass(activeKey === "collection")}
              >
                Collection
              </Link>

              <div
                className={cn(
                  "absolute right-1/2 top-full translate-x-1/2 pt-[18px] transition-[opacity,transform] duration-300 ease-[var(--ease-wix)]",
                  isCollectionMenuOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-1 opacity-0"
                )}
              >
                <div className="w-[300px] rounded-[10px] bg-white p-2 text-ink shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)]">
                  {PRODUCTS.map((product) => {
                    const isCurrent = pathname === `/products/${product.slug}`;
                    return (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        tabIndex={isCollectionMenuOpen ? 0 : -1}
                        onClick={() => setMenuOpenPath(null)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-[8px] px-3 py-2.5 transition-colors",
                          isCurrent ? "bg-band-warm" : "hover:bg-page"
                        )}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: product.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="flex flex-col">
                          <span className="font-display text-[15px] uppercase leading-tight tracking-[-0.02em]">
                            {product.name}
                          </span>
                          <span className="text-[12px] text-ink-muted">
                            {product.primaryFocus}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {BRAND.navLinks
              .filter((item) => item.sectionId !== "collection")
              .map((item) => (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  className={linkClass(activeKey === item.sectionId)}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setDrawerPath(pathname)}
            className="inline-flex h-11 w-11 items-center justify-center text-white md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={isMobileOpen}
          >
            <Menu className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={isMobileOpen}
        onClose={() => setDrawerPath(null)}
        triggerRef={mobileToggleRef}
      />
    </>
  );
}
