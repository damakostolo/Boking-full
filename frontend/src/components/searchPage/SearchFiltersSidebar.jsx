import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, MapPin, Search } from "lucide-react";

function FilterSection({
  title,
  sectionKey,
  isOpen,
  onToggle,
  children
}) {
  return (
    <section className="border-b border-[#ececf2] pb-4 last:border-b-0 last:pb-0">
      <button
        type="button"
        onClick={() => onToggle(sectionKey)}
        className="flex w-full items-center justify-between gap-3 py-1 text-left"
      >
        <span className="text-[13px] font-semibold text-[#505266]">{title}</span>
        {isOpen ? (
          <ChevronUp size={16} className="text-[#7d7f93]" />
        ) : (
          <ChevronDown size={16} className="text-[#7d7f93]" />
        )}
      </button>

      {isOpen ? <div className="mt-3">{children}</div> : null}
    </section>
  );
}

function CheckboxOption({ label, value, checked, count, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-[12px] text-[#8a8da3]">
      <span className="flex min-w-0 items-center gap-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onChange(value)}
          className="h-3.5 w-3.5 rounded-full border border-[#b7b9c8] text-[#6f3cff] focus:ring-[#6f3cff]"
        />
        <span className="truncate">{label}</span>
      </span>

      <span className="shrink-0 text-[12px] text-[#8a8da3]">{count}</span>
    </label>
  );
}

function RadioOption({ label, value, checked, count, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-[12px] text-[#8a8da3]">
      <span className="flex min-w-0 items-center gap-2">
        <input
          type="radio"
          name="rating-filter"
          checked={checked}
          onChange={() => onChange(value)}
          className="h-3.5 w-3.5 border border-[#b7b9c8] text-[#6f3cff] focus:ring-[#6f3cff]"
        />
        <span className="truncate">{label}</span>
      </span>

      <span className="shrink-0 text-[12px] text-[#8a8da3]">{count}</span>
    </label>
  );
}

function PriceRange({ value, onChange }) {
  const minGap = 10;
  const min = value.min;
  const max = value.max;

  function handleMin(nextMin) {
    const parsed = Number(nextMin);
    onChange({
      min: Math.min(parsed, max - minGap),
      max
    });
  }

  function handleMax(nextMax) {
    const parsed = Number(nextMax);
    onChange({
      min,
      max: Math.max(parsed, min + minGap)
    });
  }

  return (
  <div className="rounded-[16px]  bg-white px-4 py-3">
    <p className="text-[14px] font-medium leading-none text-[#55576a]">Price</p>

    <div className="mt-3 flex items-center justify-between text-[13px] leading-none text-[#7a7d8f]">
      <span>{min}$ night</span>
      <span>{max}$ night</span>
    </div>

    <div className="relative mt-4 h-5">
      <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#8e8e8e]" />

      <input
        type="range"
        min="0"
        max="1000"
        value={min}
        onChange={(event) => handleMin(event.target.value)}
        className="pointer-events-none absolute left-0 top-1/2 h-5 w-full -translate-y-1/2 appearance-none bg-transparent
          [&::-webkit-slider-runnable-track]:h-[2px]
          [&::-webkit-slider-runnable-track]:bg-transparent
          [&::-webkit-slider-thumb]:pointer-events-auto
          [&::-webkit-slider-thumb]:mt-[-7px]
          [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:w-4
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:border
          [&::-webkit-slider-thumb]:border-[#8e8e8e]
          [&::-webkit-slider-thumb]:bg-[#ececec]"
      />

      <input
        type="range"
        min="0"
        max="1000"
        value={max}
        onChange={(event) => handleMax(event.target.value)}
        className="pointer-events-none absolute left-0 top-1/2 h-5 w-full -translate-y-1/2 appearance-none bg-transparent
          [&::-webkit-slider-runnable-track]:h-[2px]
          [&::-webkit-slider-runnable-track]:bg-transparent
          [&::-webkit-slider-thumb]:pointer-events-auto
          [&::-webkit-slider-thumb]:mt-[-7px]
          [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:w-4
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:border
          [&::-webkit-slider-thumb]:border-[#8e8e8e]
          [&::-webkit-slider-thumb]:bg-[#ececec]"
      />
    </div>
  </div>
);
}

export function SearchFiltersSidebar({
  filters,
  counts,
  attractionQuery,
  onAttractionQueryChange,
  onPriceChange,
  onRatingChange,
  onToggleMultiValue,
  onReset
}) {
  const [openSections, setOpenSections] = useState({
    rating: true,
    popular: true,
    stars: true,
    near: true,
    facilities: true,
    type: true,
    chain: true
  });

  const starOptions = useMemo(
    () => [
      { label: "★★★★★", value: 5 },
      { label: "★★★★", value: 4 },
      { label: "★★★", value: 3 },
      { label: "★★", value: 2 },
      { label: "★", value: 1 }
    ],
    []
  );

  function toggleSection(sectionKey) {
    setOpenSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  }

  return (
    <aside className="h-fit rounded-[20px] border border-[#ececf2] bg-white px-4 py-4 shadow-[0_8px_28px_rgba(15,23,42,0.04)]">
      <button
        type="button"
        className="mb-4 flex items-center gap-2 text-[12px] font-medium text-[#ff5b7f]"
      >
        <span>See the map</span>
        <MapPin size={14} />
      </button>

      <div className="space-y-4">
        <PriceRange value={filters.price} onChange={onPriceChange} />

        <div className="relative border-b border-[#ececf2] pb-4">
          <input
            type="text"
            value={attractionQuery}
            onChange={(event) => onAttractionQueryChange(event.target.value)}
            placeholder="Attractions near..."
            className="h-9 w-full rounded-full border border-[#ececf2] bg-[#fafafd] pl-4 pr-10 text-[12px] text-[#505266] placeholder:text-[#b3b5c3] focus:border-[#d8d9e4] focus:outline-none"
          />
          <Search
            size={14}
            className="pointer-events-none absolute right-3 top-[10px] text-[#a9abbb]"
          />
        </div>

        <FilterSection
          title="Rating"
          sectionKey="rating"
          isOpen={openSections.rating}
          onToggle={toggleSection}
        >
          <div className="space-y-2.5">
            {[9, 8, 7, 6].map((item) => (
              <RadioOption
                key={item}
                label={`${item}+`}
                value={item}
                checked={filters.rating === item}
                count={counts.rating[item] || 0}
                onChange={onRatingChange}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Popular"
          sectionKey="popular"
          isOpen={openSections.popular}
          onToggle={toggleSection}
        >
          <div className="space-y-2.5">
            {[
              { label: "City centre", value: "cityCentre" },
              { label: "Popular places", value: "popularPlaces" },
              { label: "Best rating", value: "bestRating" }
            ].map((item) => (
              <CheckboxOption
                key={item.value}
                label={item.label}
                value={item.value}
                checked={filters.popular.includes(item.value)}
                count={counts.popular[item.value] || 0}
                onChange={(value) => onToggleMultiValue("popular", value)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Stars"
          sectionKey="stars"
          isOpen={openSections.stars}
          onToggle={toggleSection}
        >
          <div className="space-y-2.5">
            {starOptions.map((item) => (
              <CheckboxOption
                key={item.value}
                label={item.label}
                value={item.value}
                checked={filters.stars.includes(item.value)}
                count={counts.stars[item.value] || 0}
                onChange={(value) => onToggleMultiValue("stars", value)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Near"
          sectionKey="near"
          isOpen={openSections.near}
          onToggle={toggleSection}
        >
          <div className="space-y-2.5">
            {[
              { label: "Metro", value: "metro" },
              { label: "Airport", value: "airport" },
              { label: "Station", value: "station" }
            ].map((item) => (
              <CheckboxOption
                key={item.value}
                label={item.label}
                value={item.value}
                checked={filters.near.includes(item.value)}
                count={counts.near[item.value] || 0}
                onChange={(value) => onToggleMultiValue("near", value)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Facilities"
          sectionKey="facilities"
          isOpen={openSections.facilities}
          onToggle={toggleSection}
        >
          <div className="space-y-2.5">
            {[
              { label: "Wi-Fi", value: "Wi-Fi" },
              { label: "Restaurants", value: "Restaurant" },
              { label: "24/7", value: "24/7" },
              { label: "Food in the hotel", value: "Breakfast" },
              { label: "Bar", value: "Bar" },
              { label: "Children's area", value: "Children's area" }
            ].map((item) => (
              <CheckboxOption
                key={item.value}
                label={item.label}
                value={item.value}
                checked={filters.facilities.includes(item.value)}
                count={counts.facilities[item.value] || 0}
                onChange={(value) => onToggleMultiValue("facilities", value)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Type of hotel"
          sectionKey="type"
          isOpen={openSections.type}
          onToggle={toggleSection}
        >
          <div className="space-y-2.5">
            {[
              { label: "Motel", value: "motel" },
              { label: "Resort", value: "resort" },
              { label: "Inn", value: "inn" },
              { label: "All-suite", value: "allSuite" },
              { label: "Conference center", value: "conferenceCenter" },
              { label: "Extended stay", value: "extendedStay" },
              { label: "Boutique", value: "boutique" },
              { label: "Bunkhouse", value: "bunkhouse" },
              { label: "Bed and breakfast", value: "bedBreakfast" }
            ].map((item) => (
              <CheckboxOption
                key={item.value}
                label={item.label}
                value={item.value}
                checked={filters.type.includes(item.value)}
                count={counts.type[item.value] || 0}
                onChange={(value) => onToggleMultiValue("type", value)}
              />
            ))}
          </div>
        </FilterSection>

        <FilterSection
          title="Chain hotels"
          sectionKey="chain"
          isOpen={openSections.chain}
          onToggle={toggleSection}
        >
          <div className="space-y-2.5">
            {[
              "Saphire Suites",
              "Ocean View Hotel",
              "Sunflower Resort",
              "Starlight Lodge",
              "Paradise Plaza",
              "Golden Sands Inn",
              "Moonlight Manor",
              "Sunset Suites",
              "Skyline Hotel"
            ].map((label) => (
              <CheckboxOption
                key={label}
                label={label}
                value={label}
                checked={filters.chain.includes(label)}
                count={counts.chain[label] || 0}
                onChange={(value) => onToggleMultiValue("chain", value)}
              />
            ))}
          </div>
        </FilterSection>

        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-full border border-[#ececf2] px-4 py-2 text-[12px] font-medium text-[#505266] transition hover:bg-[#f8f8fc]"
        >
          Reset filters
        </button>
      </div>
    </aside>
  );
}