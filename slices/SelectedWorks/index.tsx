import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { ArrowUpRight } from "lucide-react";

/**
 * Props for `SelectedWorks`.
 */
export type SelectedWorksProps =
  SliceComponentProps<Content.SelectedWorksSlice>;

/**
 * Component for "SelectedWorks" Slices.
 */
const SelectedWorks: FC<SelectedWorksProps> = ({ slice }) => {
  return (
    <div
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="rounded-xl border border-slate-200/80 bg-white p-5 font-sans shadow-[0_24px_70px_-48px_rgba(20,40,36,0.3)] md:p-6"
    >
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-900">
        Selected works
      </h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {slice.primary.works.map(
          (
            { cover_image, description, tech_stack, title, work_link },
            index,
          ) => (
            <article
              key={`${title}-${index}`}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-200 hover:border-emerald-200 hover:shadow-sm"
            >
              <div
                className={`project-art project-art-${index % 3} relative aspect-16/7 overflow-hidden`}
              >
                {isFilled.image(cover_image) ? (
                  <PrismicNextImage
                    field={cover_image}
                    fallbackAlt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-end justify-between p-5 text-emerald-950">
                    <span className="font-heading text-6xl font-bold tracking-tighter opacity-80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em]">
                      Selected project
                    </span>
                    <span className="absolute -right-8 -top-10 size-40 rounded-full border-[22px] border-white/25" />
                  </div>
                )}
              </div>
              <div className="space-y-3 p-4">
                {isFilled.link(work_link) ? (
                  work_link.link_type === "Web" ? (
                    <PrismicNextLink
                      href={
                        /^https?:\/\//i.test(work_link.url)
                          ? work_link.url
                          : `https://${work_link.url}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center gap-1.5 font-heading text-lg font-semibold text-slate-900 underline-offset-4 hover:text-emerald-800 hover:underline"
                    >
                      {title}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </PrismicNextLink>
                  ) : (
                    <PrismicNextLink
                      field={work_link}
                      className="inline-flex w-full items-center gap-1.5 font-heading text-lg font-semibold text-slate-900 underline-offset-4 hover:text-emerald-800 hover:underline"
                    >
                      {title}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </PrismicNextLink>
                  )
                ) : (
                  <h3 className="font-heading text-lg font-semibold text-slate-900">
                    {title}
                  </h3>
                )}
                {isFilled.keyText(description) && (
                  <p className="text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                )}
                {isFilled.keyText(tech_stack) && (
                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label="Technologies"
                  >
                    {tech_stack
                      .split(",")
                      .map((technology) => technology.trim())
                      .filter(Boolean)
                      .map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-medium text-emerald-800"
                        >
                          {technology}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </article>
          ),
        )}
      </div>
    </div>
  );
};

export default SelectedWorks;
