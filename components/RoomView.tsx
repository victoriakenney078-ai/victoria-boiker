"use client";

import { useGallery } from "@/components/GalleryContext";
import { getArtwork } from "@/data/artworks";
import { salonTransition } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";

const rooms = [
  {
    id: "salon",
    label: "The Salon",
    image: "/rooms/salon.jpg",
    trim: "#c4b49a",
    frame: "#3a342c",
    artTop: "14%",
    artLeft: "56%",
    widthScale: 0.7,
    rotateX: 0,
    rotateY: 0,
    anchor: "top",
  },
  {
    id: "daylight",
    label: "Daylight",
    image: "/rooms/daylight.jpg",
    trim: "#8d7350",
    frame: "#3a3026",
    artTop: "14%",
    artLeft: "50%",
    widthScale: 0.88,
    rotateX: 0,
    rotateY: 0,
    anchor: "top",
  },
  {
    id: "loft",
    label: "Loft",
    image: "/rooms/loft.jpg",
    trim: "#8a8178",
    frame: "#1c1a18",
    artTop: "13%",
    artLeft: "56%",
    widthScale: 0.8,
    rotateX: 0,
    rotateY: 0,
    anchor: "top",
  },
  {
    id: "white-cube",
    label: "White Cube",
    image: "/rooms/white-cube.jpg",
    trim: "#d9d4cc",
    frame: "#111111",
    artTop: "15%",
    artLeft: "50%",
    widthScale: 0.76,
    rotateX: 0,
    rotateY: 0,
    anchor: "top",
  },
  {
    id: "the-stair",
    label: "The Stair",
    image: "/rooms/the-stair.jpg",
    trim: "#c4a574",
    frame: "#1a1612",
    artTop: "36%",
    artLeft: "41%",
    widthScale: 0.88,
    rotateX: 5,
    rotateY: -6,
    anchor: "center",
  },
  {
    id: "brutalist",
    label: "Brutalist",
    image: "/rooms/brutalist.jpg",
    trim: "#b7b1a8",
    frame: "#2a2a28",
    artTop: "38%",
    artLeft: "57%",
    widthScale: 0.95,
    rotateX: 4,
    rotateY: 11,
    anchor: "center",
  },
  {
    id: "the-forge",
    label: "The Forge",
    image: "/rooms/the-forge.jpg",
    trim: "#a67c4e",
    frame: "#1c1612",
    artTop: "17%",
    artLeft: "74%",
    widthScale: 0.42,
    rotateX: 6,
    rotateY: -7,
    anchor: "center",
  },
  {
    id: "the-panels",
    label: "The Panels",
    image: "/rooms/the-panels.jpg",
    trim: "#9a9590",
    frame: "#2c2c2c",
    artTop: "43%",
    artLeft: "47%",
    widthScale: 0.82,
    rotateX: 0,
    rotateY: 0,
    anchor: "center",
  },
] as const;

const scales = [
  { id: "small", label: "Small", value: 0.72 },
  { id: "hung", label: "As hung", value: 1 },
  { id: "large", label: "Large", value: 1.28 },
] as const;

export function RoomView() {
  const reduce = useReducedMotion();
  const { roomId, closeRoom } = useGallery();
  const titleId = useId();
  const work = roomId ? getArtwork(roomId) : null;
  const [room, setRoom] = useState<(typeof rooms)[number]["id"]>("salon");
  const [scale, setScale] = useState<(typeof scales)[number]["id"]>("hung");
  const [placed, setPlaced] = useState<{ top: number; left: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const frameRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; x: number; y: number; top: number; left: number } | null>(null);
  const resizeRef = useRef<{ pointerId: number; x: number; zoom: number } | null>(null);

  useEffect(() => {
    setRoom("salon");
    setScale("hung");
    setPlaced(null);
    setZoom(1);
  }, [roomId]);

  useEffect(() => {
    setPlaced(null);
    setZoom(1);
  }, [room]);

  useEffect(() => {
    const node = artRef.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      event.stopPropagation();
      const step = event.deltaY < 0 ? 1.08 : 0.92;
      setZoom((current) => Math.min(2.8, Math.max(0.4, current * step)));
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [work, room]);

  useEffect(() => {
    if (!work) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      closeRoom();
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = overflow;
    };
  }, [work, closeRoom]);

  if (!work) return null;

  const setting = rooms.find((item) => item.id === room) ?? rooms[0];
  const factor = scales.find((item) => item.id === scale)?.value ?? 1;
  const artTop = placed?.top ?? Number.parseFloat(setting.artTop);
  const artLeft = placed?.left ?? Number.parseFloat(setting.artLeft);

  function onArtPointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, top: artTop, left: artLeft };
  }

  function onArtPointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const frame = frameRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nextLeft = drag.left + ((event.clientX - drag.x) / rect.width) * 100;
    const nextTop = drag.top + ((event.clientY - drag.y) / rect.height) * 100;
    setPlaced({
      left: Math.min(90, Math.max(10, nextLeft)),
      top: Math.min(78, Math.max(4, nextTop)),
    });
  }

  function onArtPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
  }

  function onResizePointerDown(event: PointerEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeRef.current = { pointerId: event.pointerId, x: event.clientX, zoom };
  }

  function onResizePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const resize = resizeRef.current;
    const frame = frameRef.current;
    if (!resize || resize.pointerId !== event.pointerId || !frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width === 0) return;
    const next = resize.zoom + ((event.clientX - resize.x) / rect.width) * 3.2;
    setZoom(Math.min(2.8, Math.max(0.4, next)));
  }

  function onResizePointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (resizeRef.current?.pointerId !== event.pointerId) return;
    resizeRef.current = null;
  }

  const shaped = /round|oval/i.test(work.dimensionsCm);
  const base = work.aspectRatio > 1.05 ? 34 : work.aspectRatio < 0.8 ? 18 : 24;
  const width = Math.min(base * factor * setting.widthScale * zoom, 62);
  const hung = setting.anchor === "center" ? "translate(-50%, -50%)" : "translate(-50%, 0)";

  return (
    <motion.div
      className="fixed inset-0 z-[85] bg-navy/80"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={salonTransition(reduce)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex h-full min-h-0 flex-col overflow-y-auto bg-navy lg:flex-row lg:overflow-hidden"
      >
        <div className="flex h-[62vh] w-full min-w-0 flex-1 items-center justify-center lg:h-full lg:min-h-0">
          <div ref={frameRef} className="relative max-w-full" style={{ perspective: "880px" }}>
            <img
              src={setting.image}
              alt=""
              className="block h-auto max-h-[62vh] w-auto max-w-full lg:max-h-[100dvh]"
            />
            <div
              ref={artRef}
              className="absolute cursor-grab touch-none active:cursor-grabbing"
              style={{
                width: `${width}%`,
                top: `${artTop}%`,
                left: `${artLeft}%`,
                transform: `${hung} rotateX(${setting.rotateX}deg) rotateY(${setting.rotateY}deg)`,
                transformStyle: "preserve-3d",
              }}
              onPointerDown={onArtPointerDown}
              onPointerMove={onArtPointerMove}
              onPointerUp={onArtPointerUp}
              onPointerCancel={onArtPointerUp}
            >
              <div
                className={shaped ? "" : "border p-[2.5%]"}
                style={{
                  borderColor: setting.trim,
                  background: shaped ? "transparent" : setting.frame,
                  boxShadow: "0 22px 40px rgba(11,19,32,0.28)",
                }}
              >
                <div className="relative w-full" style={{ aspectRatio: work.aspectRatio }}>
                  <Image
                    src={work.textureUrl}
                    alt={`${work.artist}, ${work.title}, viewed in a room`}
                    fill
                    sizes="40vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>
              <button
                type="button"
                aria-label="Resize artwork"
                className="absolute -bottom-1 -right-1 z-10 h-3.5 w-3.5 cursor-nwse-resize border border-brass bg-parchment"
                onPointerDown={onResizePointerDown}
                onPointerMove={onResizePointerMove}
                onPointerUp={onResizePointerUp}
                onPointerCancel={onResizePointerUp}
              />
            </div>
          </div>
        </div>
        <aside className="flex w-full shrink-0 flex-col border-t border-hairline bg-navy-elevated px-6 py-6 lg:w-[22rem] lg:border-l lg:border-t-0 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-brass">View in a Room</p>
              <h2
                id={titleId}
                className="mt-3 font-display text-4xl font-light italic leading-none tracking-[-0.025em] text-parchment"
              >
                {work.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeRoom}
              className="border border-brass px-3 py-2 font-sans text-[11px] uppercase tracking-[0.22em] text-parchment"
            >
              Close
            </button>
          </div>
          <p className="mt-4 font-sans text-sm font-light leading-6 text-ink">
            The same work, hung in eight interiors. Drag it to move it. Scroll the wheel, or drag the corner, to change its size.
          </p>
          <p className="mt-8 font-sans text-[11px] uppercase tracking-[0.22em] text-brass">Room</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {rooms.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={room === item.id}
                onClick={() => setRoom(item.id)}
                className={`border px-3 py-2 font-sans text-[11px] uppercase tracking-[0.22em] ${
                  room === item.id ? "border-brass text-parchment" : "border-hairline text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="mt-8 font-sans text-[11px] uppercase tracking-[0.22em] text-brass">Scale</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {scales.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={scale === item.id}
                onClick={() => setScale(item.id)}
                className={`border px-3 py-2 font-sans text-[11px] uppercase tracking-[0.22em] ${
                  scale === item.id ? "border-brass text-parchment" : "border-hairline text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
