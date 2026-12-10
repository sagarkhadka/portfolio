import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

/**
 * Props for `SelectedWorks`.
 */
export type SelectedWorksProps =
  SliceComponentProps<Content.SelectedWorksSlice>;

/**
 * Component for "SelectedWorks" Slices.
 */
const SelectedWorks: FC<SelectedWorksProps> = ({ slice }) => {
  console.log(slice.primary);

  return (
    <div
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="space-y-2"
    >
      <h3 className="font-bold text-xl font-heading text-gray-600">
        Selected works
      </h3>

      <div className="flex flex-col gap-3">
        {slice.primary.works.map(({ description, title, work_link }) => (
          <div key={title}>
            <p className="font-sans">{title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectedWorks;
