/**
 * Site Studio — AI adjusts the page with visuals (not a chat wall).
 * Expert pattern: select a block → see visual variants → human approves publish.
 */
export function SiteStudioAiVisual({
  compact = false,
}: {
  /** Tiny tile (problem strip) vs room/offering preview */
  compact?: boolean;
}) {
  const variants = [
    { id: 'A', label: 'Centered', active: true, layout: 'center' as const },
    { id: 'B', label: 'Split', active: false, layout: 'split' as const },
    { id: 'C', label: 'Bold', active: false, layout: 'bold' as const },
  ];

  return (
    <div className={`flex h-full min-h-0 flex-col ${compact ? 'gap-1.5 p-2' : 'gap-2.5 p-3'}`}>
      {/* Live canvas — selected block */}
      <div
        className={`relative overflow-hidden rounded-xl bg-gradient-to-b from-slate-50 to-white ring-2 ring-sky-400/80 ring-offset-1 ring-offset-white ${
          compact ? 'min-h-[4.25rem]' : 'min-h-[7rem] sm:min-h-[8rem]'
        }`}
      >
        <div className="absolute left-2 top-2 z-10 rounded-md bg-[#101c37] px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-wider text-white">
          Hero · selected
        </div>
        <div
          className={`flex h-full flex-col items-center justify-center px-3 ${
            compact ? 'pt-5' : 'pt-7'
          }`}
        >
          <div
            className={`rounded-md bg-slate-200/90 ${compact ? 'h-1.5 w-16' : 'h-2 w-24'}`}
            aria-hidden
          />
          <div
            className={`mt-1 rounded-md bg-slate-100 ${compact ? 'h-1 w-12' : 'h-1.5 w-20'}`}
            aria-hidden
          />
          <div
            className={`mt-2 rounded-full bg-sky-600 ${compact ? 'h-3 w-10' : 'h-4 w-14'}`}
            aria-hidden
          />
          {!compact ? (
            <div className="mt-3 h-8 w-full max-w-[10rem] rounded-lg bg-sky-50 ring-1 ring-sky-100" />
          ) : null}
        </div>
        <div className="absolute bottom-1.5 right-1.5 rounded-md bg-sky-600/95 px-1.5 py-0.5 text-[7px] font-semibold text-white shadow-sm">
          Design with AI
        </div>
      </div>

      {/* Visual variants — pick by eye */}
      <div>
        <p
          className={`font-semibold uppercase tracking-[0.12em] text-slate-400 ${
            compact ? 'mb-1 text-[7px]' : 'mb-1.5 text-[9px]'
          }`}
        >
          Visual options
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {variants.map((v) => (
            <div
              key={v.id}
              className={`overflow-hidden rounded-lg ${
                v.active
                  ? 'ring-2 ring-sky-500 ring-offset-1 ring-offset-white'
                  : 'ring-1 ring-slate-200'
              }`}
            >
              <VariantThumb layout={v.layout} compact={compact} />
              <p
                className={`bg-white text-center font-semibold ${
                  compact ? 'py-0.5 text-[7px] text-slate-600' : 'py-1 text-[9px] text-slate-700'
                }`}
              >
                {v.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {!compact ? (
        <div className="mt-auto flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#101c37] px-2.5 py-1 text-[9px] font-semibold text-white">
            Apply look
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-medium text-slate-600">
            Request a change
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-medium text-slate-600">
            Live session
          </span>
        </div>
      ) : (
        <p className="text-center text-[7px] font-medium text-slate-400">Pick a look · you approve</p>
      )}
    </div>
  );
}

function VariantThumb({
  layout,
  compact,
}: {
  layout: 'center' | 'split' | 'bold';
  compact: boolean;
}) {
  const h = compact ? 'h-7' : 'h-10';
  if (layout === 'split') {
    return (
      <div className={`flex ${h} bg-slate-50`}>
        <div className="w-1/2 space-y-0.5 p-1">
          <div className="h-1 w-3/4 rounded-sm bg-slate-300" />
          <div className="h-1 w-1/2 rounded-sm bg-slate-200" />
          <div className="h-1.5 w-4 rounded-full bg-sky-500" />
        </div>
        <div className="w-1/2 bg-sky-100/80" />
      </div>
    );
  }
  if (layout === 'bold') {
    return (
      <div className={`flex ${h} flex-col items-center justify-center bg-[#101c37] px-1`}>
        <div className="h-1 w-3/4 rounded-sm bg-white/80" />
        <div className="mt-0.5 h-1 w-1/2 rounded-sm bg-sky-300/70" />
        <div className="mt-1 h-1.5 w-4 rounded-full bg-sky-400" />
      </div>
    );
  }
  return (
    <div className={`flex ${h} flex-col items-center justify-center bg-slate-50 px-1`}>
      <div className="h-1 w-2/3 rounded-sm bg-slate-300" />
      <div className="mt-0.5 h-1 w-1/2 rounded-sm bg-slate-200" />
      <div className="mt-1 h-1.5 w-4 rounded-full bg-sky-500" />
    </div>
  );
}
