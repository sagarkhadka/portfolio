import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { type Content, asImageSrc } from "@prismicio/client";
import { ArrowUpRight } from "lucide-react";

import { createClient } from "@/prismicio";
import { CraftSection } from "@/components/CraftSection";
import { PortfolioMotion } from "@/components/PortfolioMotion";
import Hero from "@/components/hero";
import About from "@/slices/About";
import Experience from "@/slices/Experience";
import SelectedWorks from "@/slices/SelectedWorks";

const CONTACTS = [
  {
    label: "Email",
    detail: "sagar@khadka.dev",
    href: "mailto:khadkasagar109@gmail.com",
  },
  {
    label: "GitHub",
    detail: "@sagarkhadka",
    href: "https://www.github.com/sagarkhadka",
  },
  {
    label: "LinkedIn",
    detail: "/in/sagarkdk",
    href: "https://www.linkedin.com/in/sagarkdk/",
  },
  {
    label: "WhatsApp",
    detail: "Direct message",
    href: "https://wa.me/9779863692780",
  },
];

export default async function Page() {
  const client = createClient();
  const page = await client.getSingle("home_page").catch(() => notFound());
  const about = page.data.slices.find(
    (slice) => slice.slice_type === "about",
  ) as Content.AboutSlice | undefined;
  const selectedWorks = page.data.slices.find(
    (slice) => slice.slice_type === "selected_works",
  ) as Content.SelectedWorksSlice | undefined;
  const experience = page.data.slices.find(
    (slice) => slice.slice_type === "experience",
  ) as Content.ExperienceSlice | undefined;

  return (
    <>
      {/* The GSAP hero sequence remains the opening state. */}
      <Hero />
      <PortfolioMotion>
        <div className="portfolio-content">
          <main className="portfolio-sections">
            {about && <About slice={about} />}
            {selectedWorks && <SelectedWorks slice={selectedWorks} />}
            <CraftSection />
            {experience && <Experience slice={experience} />}
            <section
              id="contact"
              aria-labelledby="contact-heading"
              className="portfolio-section"
            >
              <div className="section-kicker" data-reveal>
                <h2 id="contact-heading">05 · CONTACT ME</h2>
                <span>KATHMANDU, NEPAL · OPEN TO PROJECTS</span>
              </div>
              <div className="contact-grid">
                {CONTACTS.map(({ label, detail, href }, index) => (
                  <a
                    className="contact-card"
                    data-reveal
                    href={href}
                    key={label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="contact-card-top">
                      <span className={index === 0 ? "text-accent" : ""}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                    <span className="contact-card-label">{label}</span>
                    <span className="contact-card-detail">{detail}</span>
                  </a>
                ))}
              </div>
            </section>
          </main>
          <footer className="portfolio-footer">
            <a
              href="#top"
              className="inline-flex items-center gap-3 text-muted-foreground"
            >
              <span className="brand-mark" aria-hidden="true" />
              <span>Sagar Khadka · Kathmandu, Nepal</span>
            </a>
            <span>© 2027</span>
          </footer>
        </div>
      </PortfolioMotion>
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const client = createClient();
  const page = await client.getSingle("home_page").catch(() => notFound());

  return {
    title: page.data.meta_title || "Sagar Khadka — Web Developer",
    description:
      page.data.meta_description ||
      "A design-focused web developer building thoughtful digital experiences.",
    openGraph: {
      images: [{ url: asImageSrc(page.data.meta_image) ?? "" }],
    },
  };
}
