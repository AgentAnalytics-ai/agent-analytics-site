import React from 'react';

export type AmbientMood = 'mist' | 'sky' | 'ink' | 'warm' | 'overlay';

/**
 * 2029 atmosphere — matte wash + faint grid (not glossy orbs).
 * Section moods stay distinct without looking wet or AI-glow.
 */
export function AmbientField({
  mood = 'mist',
  className = '',
  grid = true,
}: {
  mood?: AmbientMood;
  className?: string;
  /** Soft architectural lines — preferred over glossy blobs */
  grid?: boolean;
}) {
  const overlay = mood === 'overlay';

  const wash =
    mood === 'ink'
      ? 'from-[#101c37]/[0.06] via-transparent to-sky-500/[0.04] dark:from-sky-500/[0.08] dark:to-[#101c37]/40'
      : mood === 'sky'
        ? 'from-sky-400/[0.07] via-transparent to-sky-200/[0.08] dark:from-sky-500/[0.1] dark:to-sky-900/20'
        : mood === 'warm'
          ? 'from-slate-100/50 via-transparent to-sky-100/25 dark:from-neutral-800/30 dark:to-sky-900/15'
          : overlay
            ? 'from-sky-400/20 via-transparent to-[#101c37]/30'
            : 'from-slate-200/30 via-transparent to-sky-100/20 dark:from-neutral-800/40 dark:to-sky-950/20';

  const gridColor =
    mood === 'overlay'
      ? 'rgba(255,255,255,0.06)'
      : mood === 'ink'
        ? 'rgba(16,28,55,0.06)'
        : 'rgba(14,165,233,0.07)';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}
      aria-hidden
    >
      {/* Matte gradient wash — no blur blooms */}
      <div className={`absolute inset-0 bg-gradient-to-br ${wash}`} />

      {/* One soft accent, low opacity — sky/navy only */}
      <div
        className={`absolute -right-[15%] top-[-10%] h-[45%] w-[45%] rounded-full blur-3xl opacity-40 ${
          mood === 'ink'
            ? 'bg-[#101c37]/15 dark:bg-sky-500/10'
            : 'bg-sky-300/25 dark:bg-sky-600/15'
        }`}
      />

      {grid ? (
        <div
          className="absolute inset-0 opacity-[0.55] dark:opacity-[0.35]"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${gridColor} 1px, transparent 1px),
              linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)',
          }}
        />
      ) : null}

      {/* Fine grain — paper, not gloss */}
      <div
        className={`absolute inset-0 opacity-[0.025] dark:opacity-[0.04] ${
          overlay ? 'mix-blend-overlay' : 'mix-blend-multiply dark:mix-blend-soft-light'
        }`}
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />
    </div>
  );
}

/** Soft edge so you feel the handoff between sections. */
export function SectionEdge({
  from = 'transparent',
  to = 'transparent',
}: {
  from?: string;
  to?: string;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-16 opacity-80"
      style={{
        backgroundImage: `linear-gradient(to bottom, ${from}, ${to})`,
      }}
      aria-hidden
    />
  );
}
