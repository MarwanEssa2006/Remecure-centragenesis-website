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

/** Sticky dark forest green header reproducing the reference 3-link scroll-spy bar. */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [scrolledActive, setScrolledActive] = useState<ActiveKey>("collection");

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

  return (
    <>
      <header className="sticky top-0 z-40 h-[58px] w-full bg-[#093628] text-white">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded bg-white px-2.5 py-0.5 shadow-xs transition-opacity hover:opacity-95"
            aria-label="CENTRAGENESIS — Homepage"
          >
            <Image
              src={BRAND.logoPath}
              alt={BRAND.name}
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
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
                className={cn(
                  "relative inline-block py-1.5 text-[13px] tracking-[0.01em] transition-colors",
                  activeKey === "collection"
                    ? "text-[#F4D573]"
                    : "text-white/95 hover:text-[#F4D573]"
                )}
              >
                <span>Collection</span>
                {activeKey === "collection" && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#D4A437]"
                    aria-hidden="true"
                  />
                )}
              </Link>

              {isCollectionMenuOpen && (
                <div className="absolute right-0 top-full pt-2">
                  <div className="w-72 rounded-xl border border-[#E5E7EB] bg-white p-2 text-[#111111] shadow-xl">
                    <p className="px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                      Three Kids Formulations
                    </p>
                    <div className="space-y-1">
                      {PRODUCTS.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          onClick={() => setMenuOpenPath(null)}
                          className={cn(
                            "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs transition-colors",
                            pathname === `/products/${product.slug}`
                              ? "bg-[#F3EEE8] font-semibold text-[#093628]"
                              : "hover:bg-[#F9F8F6]"
                          )}
                        >
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: product.accentHex }}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-display font-medium text-[#111111]">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-[#6B7280]">
                              {product.primaryFocus}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {BRAND.navLinks
              .filter((item) => item.sectionId !== "collection")
              .map((item) => {
                const isActive = activeKey === item.sectionId;
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    className={cn(
                      "relative py-1.5 text-[13px] tracking-[0.01em] transition-colors",
                      isActive
                        ? "text-[#F4D573]"
                        : "text-white/95 hover:text-[#F4D573]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#D4A437]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
          </nav>

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setDrawerPath(pathname)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:bg-white/10 md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={isMobileOpen}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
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
