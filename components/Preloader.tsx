"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const blocks = useRef<HTMLSpanElement[]>([]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(root.current, { autoAlpha: 0, display: "none" });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { value: 0 };
        const timeline = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => gsap.set(root.current, { display: "none" }),
        });

        timeline
          .from(title.current, { yPercent: 110, autoAlpha: 0, duration: 0.75 })
          .to(
            counter,
            {
              value: 100,
              duration: 1.45,
              ease: "power1.inOut",
              onUpdate: () => {
                if (number.current) {
                  number.current.textContent = `${Math.round(counter.value)}`.padStart(3, "0");
                }
              },
            },
            0.1,
          )
          .to(title.current, { yPercent: -110, autoAlpha: 0, duration: 0.55 }, 1.85)
          .fromTo(
            blocks.current,
            { scaleY: 0, transformOrigin: "bottom" },
            { scaleY: 1, duration: 0.55, stagger: 0.08, ease: "power4.inOut" },
            2.05,
          )
          .to(root.current, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, 2.5);
      });

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex min-h-dvh flex-col justify-between overflow-hidden bg-[#10110f] px-5 py-5 text-[#f3f1e8] sm:px-8 sm:py-7"
    >
      <div className="flex items-start justify-between font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:text-[10px]">
        <span>SK · Portfolio</span>
        <span>Loading experience</span>
      </div>

      <div className="relative flex flex-col items-center gap-8 text-center">
        <div className="overflow-hidden pb-2">
          <div ref={title} className="font-heading text-[clamp(2.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.07em]">
            Sagar Khadka
            <br />
            <span className="font-serif font-normal italic tracking-[-0.055em]">Creative developer</span>
          </div>
        </div>
        <div className="flex items-end gap-1.5" aria-label="Loading">
          <span ref={(node) => { if (node) blocks.current[0] = node; }} className="h-5 w-5 bg-[#f3f1e8] sm:h-7 sm:w-7" />
          <span ref={(node) => { if (node) blocks.current[1] = node; }} className="h-5 w-5 bg-[#f3f1e8] sm:h-7 sm:w-7" />
          <span ref={(node) => { if (node) blocks.current[2] = node; }} className="h-5 w-5 bg-[#f3f1e8] sm:h-7 sm:w-7" />
        </div>
      </div>

      <div className="flex items-end justify-between font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:text-[10px]">
        <span>Kathmandu, Nepal</span>
        <span className="tabular-nums"><span ref={number}>000</span> %</span>
      </div>
    </div>
  );
}
