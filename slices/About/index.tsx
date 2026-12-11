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
      className="rounded-xl border border-slate-200/80 bg-white p-5 font-sans shadow-[0_24px_70px_-48px_rgba(20,40,36,0.3)] md:p-6"
    >
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-900">
        {slice.primary.heading}
      </h2>
      <p className="mt-3 max-w-3xl leading-7 text-slate-600">
        {slice.primary.paragraph}
      </p>
    </div>
  );
};

export default About;
