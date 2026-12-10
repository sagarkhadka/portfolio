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
      className="font-sans"
    >
      <h3 className="font-bold text-xl font-heading">About me</h3>
      <PrismicRichText field={slice.primary.copy} />
      {slice.primary.button.map((link) => (
        <PrismicNextLink key={link.key} field={link} className={link.variant} />
      ))}
    </div>
  );
};

export default Hero;
