import Image from "next/image";
import { LandscapeAnimations } from "@/components/LandscapeAnimations";
import { WaitlistForm } from "@/components/WaitlistForm";

const concepts = [
  {
    chapter: "01.",
    imageSrc: "/sword.png",
    imageAlt: "Sword icon",
    heading: "You're a character, not a spreadsheet.",
    body: "Most journals are tables of numbers. CandleQuest turns your trading career into a journey — your character earns XP, climbs ranks, and grows with every disciplined day.",
  },
  {
    chapter: "02.",
    imageSrc: "/shield.png",
    imageAlt: "Shield icon",
    heading: "Rule violations damage discipline, not P&L.",
    body: "Your account survives losses. It doesn't survive breaking your own rules. Set your trading rules, and CandleQuest tracks every time you follow them — and every time you don't.",
  },
  {
    chapter: "03.",
    imageSrc: "/flag.png",
    imageAlt: "Flag icon",
    heading: "Trade with discipline. Climb the ranks.",
    body: "Especially built for prop firm traders — pass your evaluation, hit your payouts, level up. But CandleQuest works for any trader who takes their craft seriously. Your character persists across accounts. The journey is yours.",
  },
] as const;

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/landscape-night.png')",
            imageRendering: "pixelated",
          }}
        />

        <LandscapeAnimations />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.55) 100%)",
          }}
        />

        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16">
          <div className="flex max-w-3xl flex-col items-center text-center">
            <p className="mb-10 font-mono text-xs font-bold tracking-[0.3em] text-[var(--gold)] sm:text-sm">
              CANDLEQUEST
            </p>

            <h1
              className="font-pixel text-6xl font-normal leading-none tracking-wide text-[var(--cream)] md:text-8xl"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              <span className="block">Stop blowing accounts.</span>
              <span className="block">Start leveling up.</span>
            </h1>

            <p className="selectable mt-6 max-w-lg font-sans text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
              The trading journal that turns discipline into a game
            </p>

            <div className="mt-10 flex w-full justify-center">
              <WaitlistForm />
            </div>

            <p className="mt-8 font-mono text-xs text-[var(--muted)]">
              Built for traders, by traders.
            </p>
          </div>
        </div>
      </section>

      {/* Chapter cards */}
      <section
        className="relative py-16 md:py-32"
        style={{
          background: "linear-gradient(to bottom, #060a1a 0%, #02040c 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent" />

        <div className="relative mx-auto flex max-w-md flex-col gap-6 px-4 md:max-w-2xl md:gap-8">
          {concepts.map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl border border-amber-700/30 bg-[#0d1530]/40 px-6 py-10 shadow-xl shadow-black/40 backdrop-blur-sm md:px-12 md:py-14"
            >
                <div className="flex flex-col items-center text-center">
                  <p className="font-pixel text-5xl tracking-wide text-amber-500 md:text-6xl">
                    {section.chapter}
                  </p>
                <Image
                  src={section.imageSrc}
                  alt={section.imageAlt}
                  width={112}
                  height={112}
                  className="mt-4 h-28 w-28 md:h-32 md:w-32"
                  style={{ imageRendering: "pixelated" }}
                />
                  <h2 className="mt-6 font-mono text-2xl uppercase leading-snug tracking-wider text-amber-50 md:text-3xl">
                    {section.heading}
                  </h2>
                  <p className="selectable mt-4 font-sans text-base leading-relaxed text-amber-50/70 md:text-lg">
                    {section.body}
                  </p>
                </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 font-sans text-xs text-[var(--muted)] sm:flex-row">
          <span className="font-bold tracking-[0.3em] text-[var(--gold)]">
            CANDLEQUEST
          </span>
          <span>Built for traders, by traders.</span>
          <span>© {new Date().getFullYear()} CandleQuest</span>
        </div>
      </footer>
    </main>
  );
}
