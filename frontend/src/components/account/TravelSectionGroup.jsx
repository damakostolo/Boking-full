export function TravelSectionGroup({ title, items, selectedItems, onToggle }) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-ink-700">{title}</h2>
      <div className="mt-3 space-y-2">
        {items.map((item, index) => {
          const key = `${title}-${item}-${index}`;
          const checked = Boolean(selectedItems[key]);

          return (
            <label key={key} className="flex cursor-pointer items-start gap-2 text-sm text-ink-600">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(key)}
                className="peer sr-only"
              />
              <span className="mt-0.5 h-4 w-4 rounded-full border border-ink-300 bg-white transition peer-checked:border-brand-500 peer-checked:bg-brand-500" />
              <span className="leading-5">{item}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
