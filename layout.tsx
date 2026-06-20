@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  background: #e6d2ac;
  color: #3a2f22;
  font-family: var(--font-golos), system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

::selection {
  background: #3a2f22;
  color: #fbf6ec;
}

/* Hero video feathers softly into the cream — right edge + top/bottom on desktop */
.hero-video-mask {
  -webkit-mask-image: linear-gradient(to right, #000 66%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(to right, #000 66%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%);
  mask-composite: intersect;
}

/* On mobile the video sits on top and feathers into the cream below it */
@media (max-width: 767px) {
  .hero-video-mask {
    -webkit-mask-image: linear-gradient(to bottom, #000 76%, transparent 100%);
    -webkit-mask-composite: source-over;
    mask-image: linear-gradient(to bottom, #000 76%, transparent 100%);
    mask-composite: add;
  }
}

@keyframes scroll-drop {
  0% { transform: translateY(-120%); }
  100% { transform: translateY(260%); }
}
.scroll-cue::after {
  content: "";
  position: absolute;
  inset: 0 auto auto 0;
  width: 100%;
  height: 40%;
  background: #3a2f22;
  animation: scroll-drop 2.2s cubic-bezier(0.22, 0.68, 0.18, 1) infinite;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .scroll-cue::after { animation: none; }
}
