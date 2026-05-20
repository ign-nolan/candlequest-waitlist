const STAR_COUNT = 50;

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function buildStars() {
  return Array.from({ length: STAR_COUNT }, (_, i) => {
    const size = seededRandom(i * 3 + 1) > 0.85 ? 2 : 1;
    return {
      id: i,
      left: `${seededRandom(i * 7 + 2) * 100}%`,
      top: `${seededRandom(i * 11 + 3) * 100}%`,
      size,
      delay: `${seededRandom(i * 13 + 4) * 5}s`,
      duration: `${2 + seededRandom(i * 17 + 5) * 3}s`,
    };
  });
}

const stars = buildStars();

export function HeroBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_0%,#0f1a2e_0%,#0a0a0a_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_80%,#0d1520_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_85%_30%,#12182a_0%,transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_100%,#050508_0%,transparent_60%)]" />

      <div className="absolute inset-0 animate-drift-slow opacity-40">
        <div className="absolute left-[-10%] top-[20%] h-[40%] w-[50%] rounded-full bg-[radial-gradient(circle,#1a2840_0%,transparent_70%)]" />
        <div className="absolute right-[-5%] top-[50%] h-[35%] w-[45%] rounded-full bg-[radial-gradient(circle,#152035_0%,transparent_70%)]" />
      </div>

      <div className="absolute inset-0 animate-drift-slower opacity-30">
        <div className="absolute left-[30%] top-[-5%] h-[50%] w-[40%] rounded-full bg-[radial-gradient(circle,#0f1a28_0%,transparent_65%)]" />
      </div>

      <div className="absolute inset-0 animate-drift-celestial">
        <div className="absolute left-[15%] top-[25%] h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(212,160,23,0.12)_0%,transparent_70%)] sm:h-64 sm:w-64" />
        <div className="absolute right-[10%] top-[40%] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(100,140,200,0.1)_0%,transparent_70%)] sm:h-72 sm:w-72" />
        <div className="absolute bottom-[20%] left-[45%] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(180,120,60,0.08)_0%,transparent_70%)]" />
      </div>

      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0a0a_100%)] opacity-80" />
    </div>
  );
}
