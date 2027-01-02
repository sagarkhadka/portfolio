import { type FC } from "react";
import { type Content } from "@prismicio/client";

export type AboutProps = { slice: Content.AboutSlice };

const About: FC<AboutProps> = ({ slice }) => (
  <section
    id="about"
    aria-labelledby="about-heading"
    className="portfolio-section"
  >
    <div className="section-kicker" data-reveal>
      <h2 id="about-heading">01 · {slice.primary.heading || "ABOUT"}</h2>
      <span>DESIGN & FRONTEND</span>
    </div>
    <p className="about-statement" data-scroll-fill>
      {slice.primary.paragraph}
    </p>
  </section>
);

export default About;
