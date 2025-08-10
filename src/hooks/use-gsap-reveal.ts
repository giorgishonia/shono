import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Ensure plugin is registered once
if (!gsap.core.globals()["ScrollTrigger"]) {
  gsap.registerPlugin(ScrollTrigger);
}

type RevealType = "up" | "down" | "left" | "right" | "scale" | "fade" | "stagger-up" | "stagger-left" | "stagger-right";

function getFromVars(type: RevealType) {
  switch (type) {
    case "up":
      return { autoAlpha: 0, y: 40 };
    case "down":
      return { autoAlpha: 0, y: -40 };
    case "left":
      return { autoAlpha: 0, x: -40 };
    case "right":
      return { autoAlpha: 0, x: 40 };
    case "scale":
      return { autoAlpha: 0, y: 20, scale: 0.95 };
    case "fade":
      return { autoAlpha: 0 };
    default:
      return { autoAlpha: 0, y: 40 };
  }
}

export function useGsapReveal(rootRef: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const revealElements = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));

      revealElements.forEach((el) => {
        // Skip if already animated
        if (el.dataset.animated === "true") return;
        
        const type = (el.dataset.reveal as RevealType) || "up";
        const delay = el.dataset.revealDelay ? Number(el.dataset.revealDelay) : 0;
        const duration = el.dataset.revealDuration ? Number(el.dataset.revealDuration) : 0.8;
        const stagger = el.dataset.revealStagger ? Number(el.dataset.revealStagger) : 0.08;

        const baseTo = { duration, ease: "power3.out", delay } as gsap.TweenVars;

        // Mark as animated immediately to prevent re-triggering
        el.dataset.animated = "true";

        // Staggered container variants animate children
        if (type.startsWith("stagger-")) {
          const direction = type.replace("stagger-", "") as RevealType;
          const children = Array.from(el.children) as HTMLElement[];
          if (children.length === 0) return;

          gsap.fromTo(
            children,
            getFromVars(direction),
            {
              ...baseTo,
              x: 0,
              y: 0,
              scale: 1,
              autoAlpha: 1,
              stagger,
              clearProps: "all",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
                onComplete: () => {
                  // Ensure cleanup after animation
                  el.dataset.animated = "true";
                }
              },
            }
          );
          return;
        }

        // Single element variant
        gsap.fromTo(
          el,
          getFromVars(type),
          {
            ...baseTo,
            x: 0,
            y: 0,
            scale: 1,
            autoAlpha: 1,
            clearProps: "all",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
              onComplete: () => {
                // Ensure cleanup after animation
                el.dataset.animated = "true";
              }
            },
          }
        );
      });
    }, root);

    return () => {
      ctx.revert();
      // Reset animation flags when component unmounts
      if (root) {
        const animatedElements = root.querySelectorAll("[data-animated]");
        animatedElements.forEach(el => {
          el.removeAttribute("data-animated");
        });
      }
    };
  }, [rootRef]);
}

export default useGsapReveal;


