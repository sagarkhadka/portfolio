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
      className="rounded-xl border border-slate-200/80 bg-white p-5 font-sans shadow-[0_24px_70px_-48px_rgba(20,40,36,0.3)] md:p-6"
    >
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-900">
        Experience
      </h2>

      <div className="relative mt-5 flex flex-col before:absolute before:bottom-5 before:left-[5px] before:top-3 before:w-px before:bg-slate-200">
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
                  <span className="relative z-10 size-3 shrink-0 rounded-full border-2 border-emerald-700 bg-white ring-4 ring-emerald-50" />
                  <p className="font-heading text-lg font-semibold text-slate-900">
                    {isFilled.keyText(role) ? role : company_name}
                  </p>
                </div>
                {(start_date || end_date || current) && (
                  <p className="shrink-0 text-xs font-medium text-slate-500">
                  {formatDate(start_date)}
                  {start_date && " – "}
                  {current ? "Present" : formatDate(end_date)}
                  </p>
                )}
              </div>
              {isFilled.keyText(role) && (
                <p className="ml-7 mt-0.5 text-sm text-slate-500">
                  {company_name}
                </p>
              )}
              {isFilled.richText(description) && (
                <div className="ml-7 mt-2 max-w-2xl text-sm leading-6 text-slate-600">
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
