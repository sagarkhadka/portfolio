import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";

/**
 * Props for `Experience`.
 */
export type ExperienceProps = SliceComponentProps<Content.ExperienceSlice>;

/**
 * Component for "Experience" Slices.
 */
const Experience: FC<ExperienceProps> = ({ slice }) => {
  const formatDate = (date: string | null) =>
    date
      ? new Intl.DateTimeFormat("en", {
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(date))
      : null;

  return (
    <div
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="rounded-md border border-white/15 bg-[#171717] p-5 font-sans md:p-6"
    >
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-white">
        Experience
      </h2>

      <div className="relative mt-5 flex flex-col before:absolute before:bottom-5 before:left-[5px] before:top-3 before:w-px before:bg-white/15">
        {slice.primary.experiences.map(
          (
            { company_name, current, description, end_date, role, start_date },
            index,
          ) => (
            <article
              key={`${company_name}-${index}`}
              className="relative py-4 first:pt-2 last:pb-0"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="relative z-10 size-3 shrink-0 rounded-full border-2 border-white/70 bg-[#171717] ring-4 ring-[#242424]" />
                  <p className="font-heading text-lg font-semibold text-white">
                    {isFilled.keyText(role) ? role : company_name}
                  </p>
                </div>
                {(start_date || end_date || current) && (
                  <p className="shrink-0 text-xs font-medium text-white/50">
                  {formatDate(start_date)}
                  {start_date && " – "}
                  {current ? "Present" : formatDate(end_date)}
                  </p>
                )}
              </div>
              {isFilled.keyText(role) && (
                <p className="ml-7 mt-0.5 text-sm text-white/50">
                  {company_name}
                </p>
              )}
              {isFilled.richText(description) && (
                <div className="ml-7 mt-2 max-w-2xl text-sm leading-6 text-white/65">
                  <PrismicRichText field={description} />
                </div>
              )}
            </article>
          ),
        )}
      </div>
    </div>
  );
};

export default Experience;
