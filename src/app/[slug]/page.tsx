import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoLandingPage from "@/components/SeoLandingPage";
import { EXTRA_PAGES } from "@/content/pages";
import { getSeoLandingPage, seoPageJsonLd } from "@/lib/seoLandingPages";

/** Pages published as data by the weekly SEO run. Unknown addresses still return 404. */
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return (EXTRA_PAGES as { slug: string }[]).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getSeoLandingPage((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/${page.slug}` },
  };
}

export default async function RoutePage({ params }: Props) {
  const page = getSeoLandingPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      {seoPageJsonLd(page).map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
      <SeoLandingPage page={page} />
    </>
  );
}
