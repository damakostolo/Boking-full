export function ScoreCircle({ value, label }) {
  const clamped = Math.max(0, Math.min(10, Number(value) || 0));
  const pct = clamped / 10;
  const r = 30; // radius
  const c = 2 * Math.PI * r; // circumference
  const dashOffset = Math.round(c * (1 - pct));

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex h-[76px] w-[76px] items-center justify-center">
        <svg width="76" height="76" viewBox="0 0 76 76" className="block">
          <circle
            cx="38"
            cy="38"
            r={r}
            stroke="#EEF3F9"
            strokeWidth="4"
            fill="none"
          />
          <circle
            cx="38"
            cy="38"
            r={r}
            stroke="#6f3cff"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={dashOffset}
            transform="rotate(0 38 38)"
            style={{ transition: 'stroke-dashoffset 600ms ease' }}
          />
        </svg>

        <span className="absolute text-[20px] font-medium text-[#6f3cff]">
          {clamped.toFixed(1)}
        </span>
      </div>

      {label ? (
        <div className="mt-3 text-[12px] font-medium uppercase tracking-[0.04em] text-[#6f3cff]">
          {label}
        </div>
      ) : null}
    </div>
  );
}


export function HotelScoreRow({ items = [] }) {
  const normalizedItems = Array.isArray(items) ? items : [];

  return (
    <section className="pt-6 pb-2 md:pt-2">
      <h2 className="text-center text-[13px] font-medium uppercase tracking-[0.08em] text-[#8B8B97]">
        Guest Reviews
      </h2>
      <div className="mx-auto mt-8 grid max-w-[1150px] grid-cols-2 gap-x-8 gap-y-8 px-4 md:mt-10 md:flex md:flex-wrap md:items-start md:justify-between md:gap-x-6">
        {normalizedItems.map((item, index) => (
          <ScoreCircle
            key={item.label || `score-${index}`}
            value={item.value}
            label={item.label}
          />
        ))}
      </div>
    </section>
  );
}
