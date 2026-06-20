import { OrderProvider } from "@/components/order-context";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import OrderButton from "@/components/OrderButton";
import Reveal from "@/components/Reveal";
import Logo from "@/components/Logo";

const MAPS_URL =
  "https://www.google.com/maps/place/Street+Naum+Ohridski+35,+Skopje+1000/@41.9808329,21.4344322,17z";

export default function Home() {
  return (
    <OrderProvider>
      <Nav />
      <main id="top">
        <Hero />
        <Coming id="meni" label="Мени" band="cream" />
        <Coming id="zaednica" label="Од нас за заедницата" band="sand" />
        <Coming id="catering" label="Кетеринг" band="cream" />
        <Contact />
      </main>
      <Footer />
    </OrderProvider>
  );
}

function Coming({
  id,
  label,
  band,
}: {
  id: string;
  label: string;
  band: "cream" | "sand";
}) {
  return (
    <section
      id={id}
      className={`flex min-h-[56vh] flex-col items-center justify-center gap-5 border-t border-ink/15 px-6 py-[clamp(74px,11vw,134px)] text-center ${
        band === "sand" ? "bg-sand" : "bg-cream"
      }`}
    >
      <span className="text-[0.74rem] font-semibold uppercase tracking-[0.3em] text-ink-soft">
        {label}
      </span>
      <h2 className="font-display text-[clamp(2.3rem,6.4vw,3.9rem)] font-medium tracking-tight text-ink">
        Наскоро
      </h2>
      <span className="h-px w-[52px] bg-ink/30" />
      <p className="font-display text-[1.02rem] italic text-ink-soft">
        Страницата е во изработка.
      </p>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="kontakt"
      className="border-t border-ink/15 bg-cream py-[clamp(72px,10vw,130px)]"
    >
      <div className="mx-auto w-full max-w-[1100px] px-[clamp(22px,5vw,52px)]">
        <Reveal className="mb-[clamp(34px,5vw,56px)] max-w-[560px]">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-ink-soft">
            Контакт
          </p>
          <h2 className="mb-3.5 font-display text-[clamp(1.9rem,4.4vw,2.9rem)] font-semibold tracking-tight">
            Најди нѐ &amp; нарачај
          </h2>
          <p className="text-ink-soft">
            Нарачај достава или подигни лично. За лично подигнување по телефон
            добиваш 10% попуст.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-[clamp(26px,4vw,44px)] md:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="flex flex-col gap-6 rounded-[20px] border border-ink/15 bg-ivory p-[clamp(26px,3.4vw,40px)]">
            <Row title="Адреса" icon={<IconPin />}>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener"
                className="text-ink hover:underline"
              >
                ул. Наум Охридски 35, Скопје 1000
              </a>
            </Row>

            <Row title="Работно време" icon={<IconClock />}>
              <p className="text-ink">Работни денови · 15:30 – 21:45</p>
            </Row>

            <Row title="Јави се и нарачај" icon={<IconPhone />}>
              <span className="mb-1 inline-flex items-center gap-2 self-start rounded-full bg-sand px-4 py-2 text-[0.86rem] text-ink">
                🎁 Лично подигнување = <b>10% попуст</b>
              </span>
              <div className="mt-1.5 flex flex-col gap-2.5">
                <CallLink phone="076217959" label="076 217 959" />
                <CallLink phone="075626996" label="075 626 996" />
              </div>
            </Row>

            <OrderButton className="w-full">Нарачај онлајн</OrderButton>
          </Reveal>

          <Reveal className="relative min-h-[400px] overflow-hidden rounded-[20px] border border-ink/15">
            <div className="pointer-events-none absolute left-4 top-4 z-[2] rounded-[11px] border border-ink/15 bg-cream/95 px-4 py-3 text-[0.84rem] backdrop-blur">
              <b className="block font-display text-[0.98rem]">Lora&apos;s Sushi</b>
              <span className="text-ink-soft">ул. Наум Охридски 35</span>
            </div>
            <iframe
              title="Lora's Sushi — локација"
              src="https://www.google.com/maps?q=41.9808329,21.4344322&z=17&hl=mk&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[400px] w-full border-0 [filter:grayscale(0.3)_sepia(0.1)_contrast(1.02)]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[11px] bg-sand text-ink">
        {icon}
      </span>
      <div className="flex-1">
        <h4 className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
          {title}
        </h4>
        {children}
      </div>
    </div>
  );
}

function CallLink({ phone, label }: { phone: string; label: string }) {
  return (
    <a
      href={`tel:${phone}`}
      className="flex items-center justify-between rounded-[11px] border border-ink/15 bg-cream px-4 py-3 transition hover:translate-x-1 hover:border-ink hover:bg-sand"
    >
      <span className="font-semibold">{label}</span>
      <span className="text-[0.74rem] text-ink-soft">Јави се</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="bg-espresso py-[clamp(48px,6vw,76px)] text-ivory">
      <div className="mx-auto w-full max-w-[1100px] px-[clamp(22px,5vw,52px)]">
        <div className="grid grid-cols-1 gap-11 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex text-ivory" style={{ height: "54px" }}>
              <Logo className="h-full w-auto" />
            </div>
            <p className="mt-[18px] max-w-[30ch] font-display text-[1.02rem] italic text-ivory/65">
              Redefining the art of sushi · first ghost kitchen in Skopje.
            </p>
          </div>

          <FooterCol
            title="Нарачај"
            items={[
              ["https://wolt.com/en/mkd/skopje/restaurant/loras-sushi", "Wolt", true],
              ["https://www.korpa.mk/partner/loras-sushi", "Korpa", true],
              ["tel:076217959", "076 217 959", false],
              ["tel:075626996", "075 626 996", false],
            ]}
          />

          <FooterCol
            title="Локација"
            items={[[MAPS_URL, "ул. Наум Охридски 35, Скопје", true]]}
            extra={
              <>
                <p className="text-ivory/70">Работни денови</p>
                <p className="text-ivory/70">15:30 – 21:45</p>
              </>
            }
          />
        </div>

        <div className="mt-[clamp(36px,5vw,56px)] flex flex-wrap justify-between gap-2 border-t border-ivory/15 pt-6 text-[0.76rem] text-ivory/50">
          <span>© 2026 Lora&apos;s Sushi · Skopje</span>
          <span>Сајтот е во изработка.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
  extra,
}: {
  title: string;
  items: [string, string, boolean][];
  extra?: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sand">
        {title}
      </h4>
      {items.map(([href, label, external]) => (
        <a
          key={href}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener" } : {})}
          className="block w-fit py-1 text-[0.94rem] text-ivory/70 transition hover:text-ivory"
        >
          {label}
        </a>
      ))}
      {extra}
    </div>
  );
}

function IconPin() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
    >
      <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
    >
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L19 13l2 5v3a1 1 0 0 1-1 1A16 16 0 0 1 4 7a1 1 0 0 1 1-3Z" />
    </svg>
  );
}
