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
      className="relative overflow-hidden rounded-md border border-ui-border bg-card p-5 font-sans md:p-6"
    >
      <div className="relative">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          About me
        </h2>
      </div>
      <PrismicRichText
        field={slice.primary.copy}
        components={{
          paragraph: ({ children }) => (
            <p className="relative mt-3 max-w-3xl font-sans text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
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
