"use client";

import { type ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function PortfolioMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      root.current
        ?.querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((item) => {
          gsap.fromTo(
            item,
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 86%",
                once: true,
              },
            },
          );
        });

      root.current
        ?.querySelectorAll<HTMLElement>("[data-reveal-group]")
        .forEach((group) => {
          const items =
            group.querySelectorAll<HTMLElement>("[data-reveal-item]");
          if (!items.length) return;
          gsap.fromTo(
            items,
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: group, start: "top 84%", once: true },
            },
          );
        });

      const statement =
        root.current?.querySelector<HTMLElement>("[data-scroll-fill]");
      if (statement) {
        const split = SplitText.create(statement, {
          type: "words",
          tag: "span",
          wordsClass: "split-word",
        });
        gsap.fromTo(
          split.words,
          { "--ink-progress": "0%" },
          {
            "--ink-progress": "100%",
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: statement,
              start: "top 76%",
              end: "bottom 38%",
              scrub: 0.7,
            },
          },
        );
      }
    },
    { scope: root },
  );

  return (
    <div ref={root} className="portfolio-motion">
      {children}
    </div>
  );
}
