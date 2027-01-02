"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CRAFT = [
  {
    title: "Design systems & UI craft",
    description:
      "Token-driven design systems and component architecture built for consistency.",
  },
  {
    title: "Scroll & motion choreography",
    description:
      "GSAP timelines and tactile interactions that make interfaces feel considered.",
  },
  {
    title: "React & Next.js architecture",
    description:
      "Fast, type-safe applications with clean component and state architecture.",
  },
  {
    title: "Responsive interfaces",
    description:
      "Fluid layouts that hold together from mobile screens to wide displays.",
  },
  {
    title: "Performance & accessibility",
    description:
      "Semantic markup, keyboard access, and smooth rendering as a baseline.",
  },
];

export function CraftSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const heading = root.current?.querySelector(".section-kicker");
      if (heading) gsap.set(heading, { autoAlpha: 1, clearProps: "transform" });

      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-stack-card]",
        root.current,
      );
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline();

          cards.forEach((card) => {
            timeline.fromTo(
              card,
              {
                autoAlpha: 0,
                y: () => window.innerHeight + card.offsetHeight,
              },
              { autoAlpha: 1, y: 0, duration: 1, ease: "none" },
            );
          });

          ScrollTrigger.create({
            animation: timeline,
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * timeline.duration() * 0.6}`,
            pin: true,
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
        },
      );

      media.add(
        "(max-width: 63.999rem) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: root.current?.querySelector(".craft-stack"),
                start: "top 82%",
                once: true,
              },
            },
          );
        },
      );

      let topZ = 50;
      const onCardClick = contextSafe!((event: Event) => {
        const card = event.currentTarget as HTMLElement;
        topZ += 1;
        card.style.zIndex = String(topZ);
        gsap.to(card, {
          y: -8,
          duration: 0.45,
          ease: "power3.out",
          onComplete: () =>
            gsap.to(card, { y: 0, duration: 0.35, ease: "power2.out" }),
        });
      });

      cards.forEach((card) => card.addEventListener("click", onCardClick));
      return () => {
        media.revert();
        cards.forEach((card) =>
          card.removeEventListener("click", onCardClick),
        );
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="craft"
      aria-labelledby="craft-heading"
      className="portfolio-section"
    >
      <div className="section-kicker">
        <h2 id="craft-heading">03 · WHAT I CRAFT</h2>
        <span>CAPABILITIES & APPROACH</span>
      </div>
      <div className="craft-stack">
        {CRAFT.map(({ title, description }, index) => (
          <button
            key={title}
            type="button"
            data-stack-card
            className="craft-card text-left"
            aria-label={`${title}. Bring this card to the front.`}
          >
            <span className="craft-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="craft-card-copy">
              <span className="craft-card-title">{title}</span>
              <span className="craft-card-description">{description}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
