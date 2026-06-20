"use client";

import { motion } from "framer-motion";
import Logo from "./Logo";
import OrderButton from "./OrderButton";

const ease: [number, number, number, number] = [0.22, 0.68, 0.18, 1];

export default function Hero() {
  return (
    <header className="relative grid min-h-[100svh] grid-cols-1 items-stretch overflow-hidden bg-sand md:grid-cols-[1.15fr_0.85fr]">
      {/* soft cream fade at the top so the nav stays readable over the video */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32"
        style={{
          background:
            "linear-gradient(180deg,#E6D2AC 0%,rgba(230,210,172,0.7) 36%,rgba(230,210,172,0) 100%)",
        }}
      />

      {/* video — fills the left side, feathered into the cream */}
      <div className="relative order-1 min-h-[56vh] overflow-hidden md:min-h-0">
        <video
          className="hero-video-mask absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* brand — matches the screenshot */}
      <div className="relative z-10 order-2 flex flex-col items-center justify-center gap-7 px-6 py-20 text-center md:py-24">
        <motion.div
          className="flex text-ivory"
          style={{
            height: "clamp(118px,18vw,208px)",
            filter: "drop-shadow(0 3px 12px rgba(58,47,34,0.20))",
          }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <Logo className="h-full w-auto" />
        </motion.div>

        <motion.p
          className="inline-flex items-center gap-3 text-[clamp(0.72rem,1.5vw,0.84rem)] font-semibold uppercase tracking-[0.3em] text-ink"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease }}
        >
          <span className="h-px w-7 bg-ink/40" />
          First ghost kitchen in Skopje
          <span className="h-px w-7 bg-ink/40" />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22, ease }}
        >
          <OrderButton>Нарачај</OrderButton>
        </motion.div>
      </div>

      {/* scroll cue */}
      <a
        href="#meni"
        aria-label="Скролај надолу"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.62rem] uppercase tracking-[0.24em] text-ink-soft opacity-85 md:flex"
      >
        <span className="scroll-cue relative h-8 w-px overflow-hidden bg-ink/40" />
        Скролај
      </a>
    </header>
  );
}
