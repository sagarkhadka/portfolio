import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { Bounded } from "@/components/Bounded";

/**
 * Props for `Hero`.
 */
export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/**
 * Component for "Hero" Slices.
 */
const Hero: FC<HeroProps> = ({ slice }) => {
  return (
    <div
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-white p-5 font-sans shadow-[0_24px_70px_-48px_rgba(20,40,36,0.35)] md:p-6"
    >
      <div className="absolute -right-12 -top-16 size-44 rounded-full bg-emerald-100/70 blur-3xl" />
      <div className="relative">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-900">
          About me
        </h2>
      </div>
      <PrismicRichText
        field={slice.primary.copy}
        components={{
          paragraph: ({ children }) => (
            <p className="relative mt-3 max-w-3xl font-sans text-base leading-7 text-slate-600 md:text-lg md:leading-8">
              {children}
            </p>
          ),
        }}
      />
      {/*{slice.primary.button.map((link) => (
        <PrismicNextLink key={link.key} field={link} className={link.variant} />
      ))}*/}
    </div>
  );
};

export default Hero;
