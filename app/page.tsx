import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { asImageSrc } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";

import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { Bounded } from "@/components/Bounded";

export default async function Page() {
  const client = createClient();
  const page = await client.getSingle("home_page").catch(() => notFound());

  return (
    <>
      <Bounded className="py-16">
        <div className="grid grid-cols-[20rem_1fr]">
          <div className="flex flex-col gap-20">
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
          </div>
          <div>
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
