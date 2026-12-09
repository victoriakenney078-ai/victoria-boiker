import { GalleryProvider } from "@/components/GalleryContext";
import { WorkLanding } from "@/components/WorkLanding";
import { artworks, getArtwork } from "@/data/artworks";
import { formatPrice } from "@/lib/money";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type WorkRoute = {
  params: { slug: string };
};

export function generateStaticParams() {
  return artworks.map((work) => ({ slug: work.id }));
}

export function generateMetadata({ params }: WorkRoute): Metadata {
  const work = getArtwork(params.slug);
  if (!work) return { title: "Work" };
  const description = `${work.blurb} ${formatPrice(work.price)}. Original painting by Victoria Boiker. Prices in EUR, worldwide insured shipping, reserve with a bank transfer.`;
  return {
    title: `${work.title} — Victoria Boiker`,
    description,
    alternates: { canonical: `/works/${work.id}` },
    openGraph: {
      title: `${work.title} — Victoria Boiker`,
      description,
      type: "website",
      images: [{ url: work.textureUrl, alt: work.title }],
    },
  };
}

export default function WorkPage({ params }: WorkRoute) {
  const work = getArtwork(params.slug);
  if (!work) notFound();
  return (
    <GalleryProvider initialInterestId={work.id}>
      <WorkLanding id={work.id} />
    </GalleryProvider>
  );
}
