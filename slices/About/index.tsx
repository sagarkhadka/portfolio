import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

/**
 * Props for `About`.
 */
export type AboutProps = SliceComponentProps<Content.AboutSlice>;

/**
 * Component for "About" Slices.
 */
const About: FC<AboutProps> = ({ slice }) => {
  return (
    <div
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="rounded-md border border-white/15 bg-[#171717] p-5 font-sans md:p-6"
    >
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-white">
        {slice.primary.heading}
      </h2>
      <p className="mt-3 max-w-3xl leading-7 text-white/65">
        {slice.primary.paragraph}
      </p>
    </div>
  );
};

export default About;
