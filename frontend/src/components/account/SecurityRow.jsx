export function SecurityRow({ value, hint, action, onAction }) {
  return (
    <div className="flex flex-col gap-3 border-b border-ink-100 py-5 last:border-b-0 sm:flex-row sm:items-center sm:gap-4">
      <div className="input-shell sm:max-w-[280px]">{value}</div>
      <p className="text-sm text-ink-500">{hint}</p>
      <button
        type="button"
        onClick={onAction}
        className="text-left text-sm font-medium text-brand-700 transition hover:text-brand-800 sm:ml-auto"
      >
        {action}
      </button>
    </div>
  );
}
