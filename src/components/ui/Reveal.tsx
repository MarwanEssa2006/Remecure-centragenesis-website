"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "fade" | "float-in" | "fade-up";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay before the transition starts. */
  delayMs?: number;
  /** Transition length; the reference uses 1100–1300 ms entrances. */
  durationMs?: number;
  /** CSS easing; defaults to the reference's easeInOutSine curve. */
  easing?: string;
  variant?: RevealVariant;
  as?: ElementType;
  /** Fire on mount instead of on scroll (used for above-the-fold content). */
  immediate?: boolean;
}

/**
 * One-shot entrance animation that plays when the element enters the viewport,
 * mirroring the reference site's fadeIn / floatIn behaviour.
 * Respects prefers-reduced-motion via globals.css.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  durationMs = 1200,
  easing,
  variant = "fade-up",
  as: Tag = "div",
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (immediate || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const style: CSSProperties & Record<`--${string}`, string> = {
    "--reveal-duration": `${durationMs}ms`,
    "--reveal-delay": `${delayMs}ms`,
  };
  if (easing) style["--reveal-ease"] = easing;

  return (
    <Tag
      ref={ref}
      data-variant={variant}
      data-visible={visible ? "true" : "false"}
      style={style}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}
