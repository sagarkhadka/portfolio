import { type FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";

export type ExperienceProps = { slice: Content.ExperienceSlice };

const formatDate = (date: string | null) =>
  date
    ? new Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(date))
    : null;

const Experience: FC<ExperienceProps> = ({ slice }) => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="portfolio-section"
  >
    <div className="section-kicker" data-reveal>
      <h2 id="experience-heading">04 · PRACTICE & EXPERIENCE</h2>
      <span>2021–2026</span>
    </div>
    <div className="experience-layout">
      <div className="experience-intro" data-reveal>
        <h3>Design is nothing without execution.</h3>
        <p>
          I work at the intersection of UI design and frontend engineering,
          translating brand systems into responsive React and Next.js
          interfaces, GSAP motion, and accessible component libraries.
        </p>
        <ul aria-label="Core skills" className="skill-tags">
          {[
            "Figma & UI systems",
            "React & Next.js",
            "GSAP motion",
            "TypeScript",
          ].map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      <div className="experience-grid">
        {slice.primary.experiences.map(
          (
            { company_name, current, description, end_date, role, start_date },
            index,
          ) => (
            <article
              className="experience-card"
              data-reveal
              key={`${company_name}-${index}`}
            >
              <div className="experience-card-meta">
                <span>
                  {[
                    formatDate(start_date),
                    current ? "Present" : formatDate(end_date),
                  ]
                    .filter(Boolean)
                    .join(" – ")}
                </span>
                <span className={index === 0 ? "text-accent" : ""}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h3>{isFilled.keyText(role) ? role : company_name}</h3>
                <p className="experience-company">{company_name}</p>
                {isFilled.richText(description) && (
                  <div className="experience-description">
                    <PrismicRichText field={description} />
                  </div>
                )}
              </div>
            </article>
          ),
        )}
      </div>
    </div>
  </section>
);

export default Experience;
