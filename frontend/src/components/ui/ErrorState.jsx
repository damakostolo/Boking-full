import { Button } from "./Button";

export function ErrorState({ title = "Something went wrong", message, onRetry }) {
  return (
    <div className="card-surface border border-red-100 bg-red-50/70 p-6 text-red-800">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-red-700">{message}</p>
      {onRetry ? (
        <Button className="mt-4" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}