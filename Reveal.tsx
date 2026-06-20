"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type OrderContextValue = { open: () => void };

const OrderContext = createContext<OrderContextValue>({ open: () => {} });

export const useOrder = () => useContext(OrderContext);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <OrderContext.Provider value={{ open }}>
      {children}
      <OrderModal isOpen={isOpen} onClose={close} />
    </OrderContext.Provider>
  );
}

function OrderModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-espresso/60 p-5 backdrop-blur-sm transition-opacity duration-300 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Нарачај"
    >
      <div
        className={`relative w-full max-w-[430px] rounded-[20px] border border-ink/15 bg-cream p-8 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-y-0 scale-100" : "translate-y-4 scale-95"
        }`}
      >
        <button
          onClick={onClose}
          aria-label="Затвори"
          className="absolute right-4 top-4 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-ink/15 text-xl leading-none text-ink transition hover:rotate-90 hover:bg-sand"
        >
          ×
        </button>

        <p className="mb-2 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-ink-soft">
          Lora&apos;s Sushi
        </p>
        <h3 className="mb-1 font-display text-[1.6rem] font-semibold">Нарачај</h3>
        <p className="mb-6 text-[0.94rem] text-ink-soft">Избери начин на нарачка.</p>

        <OrderOpt
          href="https://wolt.com/en/mkd/skopje/restaurant/loras-sushi"
          badge="W"
          badgeClass="text-wolt"
          title="Wolt"
          desc="Достава до врата"
          external
        />
        <OrderOpt
          href="https://www.korpa.mk/partner/loras-sushi"
          badge="K"
          badgeClass="text-korpa"
          title="Korpa"
          desc="Достава до врата"
          external
        />
        <OrderOpt
          href="tel:076217959"
          badge="☎"
          title="Јави се за лично подигнување"
          desc="076 217 959 · 10% попуст"
        />

        <p className="mt-4 border-t border-ink/15 pt-4 text-center text-[0.82rem] text-ink-soft">
          🎁 Лично подигнување по телефон = <b className="text-ink">10% попуст</b>
        </p>
      </div>
    </div>
  );
}

function OrderOpt({
  href,
  badge,
  badgeClass = "",
  title,
  desc,
  external,
}: {
  href: string;
  badge: string;
  badgeClass?: string;
  title: string;
  desc: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className="mb-3 flex items-center gap-4 rounded-[14px] border border-ink/15 bg-ivory p-4 text-ink transition hover:-translate-y-0.5 hover:border-ink hover:bg-sand"
    >
      <span
        className={`flex h-[46px] w-[46px] flex-none items-center justify-center rounded-[11px] border border-ink/15 bg-cream text-[1.05rem] font-bold ${badgeClass}`}
      >
        {badge}
      </span>
      <span className="flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="block text-[0.8rem] text-ink-soft">{desc}</span>
      </span>
      <span className="text-ink-soft">→</span>
    </a>
  );
}
