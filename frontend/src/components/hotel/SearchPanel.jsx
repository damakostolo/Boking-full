import { useState } from "react";
import { Button } from "../ui/Button";
import { InputField } from "../ui/InputField";

const initialState = {
  destination: "",
  checkIn: "",
  checkOut: "",
  guests: 2
};

export function SearchPanel({ onSearch, compact = false, defaultValues = {} }) {
  const [form, setForm] = useState({ ...initialState, ...defaultValues });

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`card-surface ${compact ? "p-4" : "p-5 md:p-6"}`}
    >
      <div className={`grid gap-3 ${compact ? "md:grid-cols-4" : "md:grid-cols-5"}`}>
        <InputField
          label="Destination"
          placeholder="Where are you going?"
          value={form.destination}
          onChange={(event) => updateField("destination", event.target.value)}
        />
        <InputField
          label="Check in"
          type="date"
          value={form.checkIn}
          onChange={(event) => updateField("checkIn", event.target.value)}
        />
        <InputField
          label="Check out"
          type="date"
          value={form.checkOut}
          onChange={(event) => updateField("checkOut", event.target.value)}
        />
        <InputField
          label="Guests"
          type="number"
          min="1"
          max="8"
          value={form.guests}
          onChange={(event) => updateField("guests", Number(event.target.value || 1))}
        />
        <div className="flex items-end">
          <Button type="submit" className="w-full">
            Search
          </Button>
        </div>
      </div>
    </form>
  );
}