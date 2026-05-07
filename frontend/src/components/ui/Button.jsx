export function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const base = variant === "secondary" ? "btn-secondary" : "btn-primary";

  return (
    <button type={type} className={`${base} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}