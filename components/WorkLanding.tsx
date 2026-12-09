"use client";

import { ArtworkCanvasSlot } from "@/components/ArtworkCanvasSlot";
import { CommerceTerms } from "@/components/CommerceTerms";
import { Concierge } from "@/components/Concierge";
import { Footer } from "@/components/Footer";
import { useGallery } from "@/components/GalleryContext";
import { InspectionModal } from "@/components/InspectionModal";
import { LiveChat } from "@/components/LiveChat";
import { Navbar } from "@/components/Navbar";
import { RoomView } from "@/components/RoomView";
import { useCart } from "@/components/CartContext";
import { formatDimensions, getArtwork } from "@/data/artworks";
import { trackViewContent } from "@/lib/meta";
import { formatPrice } from "@/lib/money";
import Link from "next/link";
import { useEffect } from "react";

export function WorkLanding({ id }: { id: string }) {
  const work = getArtwork(id);
  const { openInspection, openRoom, requestDossier } = useGallery();
  const { add, lines } = useCart();

  useEffect(() => {
    if (!work) return;
    trackViewContent(work);
  }, [work]);

  if (!work) return null;

  const inCart = lines.some((line) => line.id === work.id);

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-parchment focus:px-4 focus:py-2 focus:font-sans focus:text-[11px] focus:uppercase focus:tracking-[0.22em] focus:text-navy"
      >
        Skip to the work
      </a>
      <Navbar />
      <main>
        <article id="work" className="scroll-mt-24 border-t border-hairline bg-navy">
          <div className="mx-auto max-w-salon px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-brass">
              <Link href="/#collection" className="transition-colors duration-700 ease-salon hover:text-parchment">
                The Collection
              </Link>
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl font-light italic leading-none tracking-[-0.025em] text-parchment md:text-7xl">
              {work.title}
            </h1>
            <p className="mt-6 font-sans text-[12px] uppercase tracking-[0.22em] text-ink">
              {work.artist}
              {work.year ? (
                <>
                  <span className="mx-2 text-brass">·</span>
                  {work.year}
                </>
              ) : null}
            </p>
            <div className="mt-10 border-t border-hairline pt-8">
              <CommerceTerms />
            </div>
            <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              <ArtworkCanvasSlot
                priority
                id={work.id}
                title={work.title}
                artist={work.artist}
                year={work.year}
                medium={work.medium}
                dimensions={formatDimensions(work)}
                textureUrl={work.textureUrl}
                frameStyle={work.frameStyle}
                aspectRatio={work.aspectRatio}
                hoverVideoUrl={work.hoverVideoUrl}
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
              <div>
                <p className="font-sans text-sm font-light leading-7 text-ink">{work.blurb}</p>
                <p className="mt-6 font-sans text-[12px] uppercase tracking-[0.22em] text-parchment">
                  {work.medium}
                  <br />
                  {formatDimensions(work)}
                </p>
                <p className="mt-4 font-display text-4xl font-light tracking-[-0.025em] text-parchment">
                  {formatPrice(work.price)}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => add(work.id)}
                    className="border border-brass px-5 py-3 font-sans text-[11px] uppercase tracking-[0.22em] text-parchment transition-colors duration-700 ease-salon hover:bg-mahogany"
                  >
                    {inCart ? "Add another" : "Add to cart"}
                  </button>
                  <button
                    type="button"
                    onClick={() => requestDossier(work.id)}
                    className="border border-brass px-5 py-3 font-sans text-[11px] uppercase tracking-[0.22em] text-parchment transition-colors duration-700 ease-salon hover:bg-mahogany"
                  >
                    Request this dossier
                  </button>
                  <button
                    type="button"
                    onClick={() => openRoom(work.id)}
                    className="border border-hairline px-5 py-3 font-sans text-[11px] uppercase tracking-[0.22em] text-parchment transition-colors duration-700 ease-salon hover:bg-mahogany"
                  >
                    View in a Room
                  </button>
                  <button
                    type="button"
                    onClick={(event) => openInspection(work.id, event.currentTarget)}
                    className="border border-hairline px-5 py-3 font-sans text-[11px] uppercase tracking-[0.22em] text-parchment transition-colors duration-700 ease-salon hover:bg-mahogany"
                  >
                    Inspect Artwork (3D)
                  </button>
                </div>
                <h2 className="mt-12 font-sans text-[11px] uppercase tracking-[0.22em] text-brass">Provenance</h2>
                <ol className="mt-4 space-y-4 border-l border-brass/50 pl-4">
                  {work.provenance.map((line) => (
                    <li key={`${work.id}-${line.year}`}>
                      <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-brass">{line.year}</p>
                      <p className="mt-1 font-sans text-sm font-light leading-6 text-ink">{line.text}</p>
                    </li>
                  ))}
                </ol>
                <h2 className="mt-10 font-sans text-[11px] uppercase tracking-[0.22em] text-brass">Condition</h2>
                <p className="mt-4 font-sans text-sm font-light leading-6 text-ink">{work.condition}</p>
              </div>
            </div>
          </div>
        </article>
        <Concierge />
      </main>
      <Footer />
      <InspectionModal />
      <RoomView />
      <LiveChat />
    </>
  );
}
