export function NewsletterTopicCard({ topic, selected, onToggle }) {
  return (
    <article className="card-surface overflow-hidden">
      <img src={topic.image} alt={topic.title} className="h-36 w-full object-cover" />
      <div className="flex h-full flex-col p-4">
        <h3 className="text-lg font-semibold text-ink-900">{topic.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-ink-600">{topic.description}</p>

        <label className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm text-ink-500">
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggle(topic.id)}
            className="peer sr-only"
          />
          <span className="h-4 w-4 rounded-full border border-ink-300 bg-white transition peer-checked:border-brand-500 peer-checked:bg-brand-500" />
          <span>Choose this topic</span>
        </label>
      </div>
    </article>
  );
}
