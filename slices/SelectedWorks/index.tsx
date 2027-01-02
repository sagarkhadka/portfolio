import { type FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import { ArrowUpRight } from "lucide-react";

export type SelectedWorksProps = { slice: Content.SelectedWorksSlice };

const SelectedWorks: FC<SelectedWorksProps> = ({ slice }) => (
  <section
    id="work"
    aria-labelledby="work-heading"
    className="portfolio-section"
  >
    <div className="section-kicker" data-reveal>
      <h2 id="work-heading">02 · SELECTED WORKS</h2>
      <span>SELECT A PROJECT TO VISIT</span>
    </div>
    <div className="work-ledger" data-reveal-group>
      {slice.primary.works.map(
        ({ title, description, tech_stack, work_link }, index) => {
          const content = (
            <>
              <span className="work-row-title">
                <span className="row-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{title}</span>
              </span>
              <span className="work-row-description">{description}</span>
              <span className="work-row-tech">{tech_stack}</span>
              <ArrowUpRight className="work-row-arrow" aria-hidden="true" />
            </>
          );

          const targetProps = {
            target: "_blank",
            rel: "noopener noreferrer",
          };

          return (
            <div
              className="work-row"
              data-reveal-item
              key={`${title}-${index}`}
            >
              {!isFilled.link(work_link) ? (
                <div className="work-row-summary">{content}</div>
              ) : work_link.link_type === "Web" ? (
                <PrismicNextLink
                  href={
                    /^https?:\/\//i.test(work_link.url)
                      ? work_link.url
                      : `https://${work_link.url}`
                  }
                  {...targetProps}
                  className="work-row-summary"
                >
                  {content}
                </PrismicNextLink>
              ) : (
                <PrismicNextLink
                  field={work_link}
                  {...targetProps}
                  className="work-row-summary"
                >
                  {content}
                </PrismicNextLink>
              )}
            </div>
          );
        },
      )}
    </div>
  </section>
);

export default SelectedWorks;
