import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scoped GSAP + ScrollTrigger setup for one page.
 *
 * Everything is animated with `from`/`fromTo` so the authored markup is the
 * final, visible state: if a trigger never fires, or the visitor asked for
 * reduced motion, nothing is left hidden. The context is reverted on unmount
 * or when `deps` change, so filtered lists animate once per render pass.
 */
export function usePageMotion(scopeRef, setup, deps = []) {
  useLayoutEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const ctx = gsap.context(() => setup(root), root);
    // Fonts and images land after the first frame and change trigger offsets.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Staggered "designed" entrance for a list of elements, on scroll. */
export function revealBatch(elements, options = {}) {
  if (!elements || !elements.length) return;
  const { y = 34, stagger = 0.075, duration = 0.7, start = "top 92%" } = options;

  ScrollTrigger.batch(elements, {
    start,
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { y, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration,
          ease: "power3.out",
          stagger,
          overwrite: true,
          clearProps: "transform",
        }
      ),
  });
}
