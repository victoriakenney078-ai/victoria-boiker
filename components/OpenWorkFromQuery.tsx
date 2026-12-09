"use client";

import { useGallery } from "@/components/GalleryContext";
import { getArtwork } from "@/data/artworks";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

export function OpenWorkFromQuery() {
  const params = useSearchParams();
  const { openInspection } = useGallery();
  const opened = useRef("");

  useEffect(() => {
    const id = params.get("work")?.trim() ?? "";
    if (!id || opened.current === id || !getArtwork(id)) return;
    opened.current = id;
    openInspection(id, null);
  }, [params, openInspection]);

  return null;
}
