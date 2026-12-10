import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { asImageSrc } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { ArrowUpRight } from "lucide-react";

import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { Bounded } from "@/components/Bounded";

const SOCIAL = [
  {
    label: "Github",
    url: "https://www.github.com/sagarkhadka",
  },
  {
    label: "Linkedin",
    url: "https://www.linkedin.com/in/sagarkdk/",
  },
];

export default async function Page() {
  const client = createClient();
  const page = await client.getSingle("home_page").catch(() => notFound());

  return (
    <>
      <Bounded className="py-16">
        <div className="grid grid-cols-[20rem_1fr] gap-16">
          <div className="flex flex-col gap-6">
            <div className="space-y-3">
              <h1 className="text-4xl font-heading font-bold">
                Sagar <br />
                Khadka
              </h1>
              <p className="font-sans">
                Front-End Developer Focused on People, Not Just Pixels. |
                Aspiring Full Stack
              </p>
            </div>
            <hr className="border-gray-200" />
            <div className="flex flex-col gap-2">
              {SOCIAL.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  className="flex items-center gap-1 w-full py-1.5 justify-between text-sm text-gray-900 relative before:absolute before:h-px before:w-0 before:bottom-0 before:left-1/2 before:-translate-x-1/2 before:bg-gray-200 before:duration-200 hover:before:w-full"
                >
                  <span>{label}</span>
                  <ArrowUpRight className="text-gray-900 size-5" />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <SliceZone slices={page.data.slices} components={components} />
          </div>
        </div>
      </Bounded>
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const client = createClient();
  const page = await client.getSingle("home_page").catch(() => notFound());

  return {
    title: page.data.meta_title,
    description: page.data.meta_description,
    openGraph: {
      images: [{ url: asImageSrc(page.data.meta_image) ?? "" }],
    },
  };
}
