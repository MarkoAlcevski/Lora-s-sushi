"use client";

import { useEffect, useState } from "react";
import OrderButton from "./OrderButton";

const links: [string, string][] = [
  ["#meni", "Мени"],
  ["#zaednica", "Заедница"],
  ["#catering", "Кетеринг"],
  ["#kontakt", "Контакт"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-[clamp(22px,5vw,52px)] text-ink transition-all duration-300 ${
          scrolled
            ? "h-16 border-b border-ink/15 bg-sand/90 backdrop-blur-md"
            : "h-[74px] border-b border-transparent"
        }`}
      >
        <a
          href="#top"
          className="pt-1 font-script text-[1.7rem] leading-none text-ink"
          aria-label="Lora's Sushi"
        >
          Lora&apos;s sushi
        </a>

        <div className="flex items-center gap-[clamp(16px,2vw,26px)]">
          <ul className="hidden items-center gap-[clamp(18px,2.4vw,32px)] md:flex">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] opacity-80 transition hover:opacity-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <OrderButton className="hidden !px-[22px] !py-[11px] !text-[0.7rem] md:inline-flex">
            Нарачај
          </OrderButton>

          <button
            onClick={() => setOpen((o) => !o)}
            className="flex flex-col gap-[5px] p-2 md:hidden"
            aria-label="Мени"
            aria-expanded={open}
          >
            <span
              className={`h-[1.6px] w-6 bg-current transition-transform duration-300 ${
                open ? "translate-y-[6.6px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.6px] w-6 bg-current transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[1.6px] w-6 bg-current transition-transform duration-300 ${
                open ? "-translate-y-[6.6px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-x-0 top-16 z-[95] border-b border-ink/15 bg-cream px-[clamp(22px,5vw,52px)] pb-7 pt-3 shadow-xl transition-transform duration-300 md:hidden ${
          open ? "translate-y-0" : "-translate-y-[130%]"
        }`}
      >
        {links.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="block border-b border-ink/10 py-3.5 font-display text-xl text-ink"
          >
            {label}
          </a>
        ))}
        <OrderButton className="mt-4 w-full" onClick={() => setOpen(false)}>
          Нарачај
        </OrderButton>
      </div>
    </>
  );
}
