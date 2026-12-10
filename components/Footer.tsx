"use client";

import { useState } from "react";

const notices = {
  privacy: {
    title: "Privacy",
    body: "Names and notes sent through this page are used only to arrange a viewing. The gallery does not sell correspondence, and it does not publish a list of visitors.",
  },
  terms: {
    title: "Terms",
    body: "Viewings are by appointment. Pictures on this page are shown for private study. Nothing here is an offer of sale, and no price is stated or implied.",
  },
  impressum: {
    title: "Impressum",
    body: "Victoria Boiker. Private gallery. Viewing by appointment.",
  },
} as const;

type NoticeId = keyof typeof notices;

const contacts = [
  { label: "Belarus", value: "+375 29 762 49 58", href: "tel:+375297624958" },
  { label: "Israel", value: "+972 53 425 1365", href: "tel:+972534251365" },
  { label: "Email", value: "viktoriakenney078@gmail.com", href: "mailto:viktoriakenney078@gmail.com" },
] as const;

export function Footer() {
  const [notice, setNotice] = useState<NoticeId | null>(null);
  const active = notice ? notices[notice] : null;

  return (
    <footer className="border-t border-hairline bg-navy text-ink">
      <div className="mx-auto flex max-w-salon flex-col gap-10 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-14">
        <div>
          <p className="font-display text-3xl tracking-[-0.025em] text-parchment">Victoria Boiker</p>
          <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.22em] text-brass">
            unique art. private luxury
          </p>
          <p className="mt-5 max-w-md font-sans text-sm font-light leading-6 text-parchment">
            The art realized in this gallery is unique in terms of its meanings and its view of the world.
          </p>
          <p className="mt-6 max-w-xs font-sans text-sm font-light leading-6">Viewing by appointment.</p>
        </div>
        <address className="not-italic">
          <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-brass">Contact</p>
          <ul className="mt-4 flex flex-col gap-3">
            {contacts.map((item) => (
              <li key={item.href} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="w-16 shrink-0 font-sans text-[11px] uppercase tracking-[0.22em] text-ink">
                  {item.label}
                </span>
                <a href={item.href} className="font-sans text-sm font-light text-parchment">
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>
      <div className="mx-auto max-w-salon border-t border-hairline px-5 py-6 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[11px] uppercase tracking-[0.22em]">© 2026 Victoria Boiker</p>
          <div className="flex flex-wrap gap-5">
            {(Object.keys(notices) as NoticeId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-expanded={notice === id}
                onClick={() => setNotice((current) => (current === id ? null : id))}
                className="font-sans text-[11px] uppercase tracking-[0.22em] text-parchment"
              >
                {notices[id].title}
              </button>
            ))}
          </div>
        </div>
        {active ? (
          <div className="mt-6 max-w-2xl border-t border-hairline pt-6">
            <h2 className="font-display text-2xl italic tracking-[-0.025em] text-parchment">{active.title}</h2>
            <p className="mt-3 font-sans text-sm font-light leading-6">{active.body}</p>
          </div>
        ) : null}
      </div>
    </footer>
  );
}
