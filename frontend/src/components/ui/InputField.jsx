export function InputField({
  label,
  name,
  error,
  helper,
  className = "",
  as = "input",
  ...props
}) {
  const Tag = as;

  return (
    <label className="block">
      {label ? <span className="label-text">{label}</span> : null}
      <Tag
        name={name}
        className={`input-shell ${error ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""} ${className}`.trim()}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs font-medium text-red-600">{error}</span> : null}
      {!error && helper ? <span className="mt-1 block text-xs text-ink-500">{helper}</span> : null}
    </label>
  );
}