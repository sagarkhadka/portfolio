import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

/**
 * Props for `Experience`.
 */
export type ExperienceProps = SliceComponentProps<Content.ExperienceSlice>;

/**
 * Component for "Experience" Slices.
 */
const Experience: FC<ExperienceProps> = ({ slice }) => {
  return (
    <div
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="space-y-2"
    >
      <h3 className="font-bold text-xl font-heading text-gray-600">
        Experience
      </h3>

      <div className="flex flex-col gap-3">
        {slice.primary.experiences.map(
          ({ company_name, current, description, end_date, start_date }) => (
            <div key={company_name}>
              <p className="font-sans">{company_name}</p>
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default Experience;
