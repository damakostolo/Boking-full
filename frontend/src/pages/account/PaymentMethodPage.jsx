import { useState } from "react";
import { InputField } from "../../components/ui/InputField";
import { paymentCardTypes } from "../../utils/accountData";

export function PaymentMethodPage() {
  const [form, setForm] = useState({
    cardType: "",
    cardNumber: "",
    expiry: ""
  });

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-700">Payment method</h1>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_240px]">
        <div className="card-surface p-5 sm:p-6">
          <div className="max-w-[390px] space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <InputField
                as="select"
                value={form.cardType}
                onChange={(event) => updateField("cardType", event.target.value)}
                aria-label="Type of your debit card"
              >
                <option value="">Type of your debit card</option>
                {paymentCardTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </InputField>

              <button
                type="button"
                className="text-left text-sm font-medium text-brand-700 transition hover:text-brand-800"
              >
                No card?
              </button>
            </div>

            <InputField
              value={form.cardNumber}
              onChange={(event) => updateField("cardNumber", event.target.value)}
              placeholder="Credit or debit card number"
              inputMode="numeric"
              aria-label="Credit or debit card number"
            />

            <div className="max-w-[140px]">
              <InputField
                value={form.expiry}
                onChange={(event) => updateField("expiry", event.target.value)}
                placeholder="Month | Date"
                aria-label="Month and date"
              />
            </div>
          </div>
        </div>

        <aside className="card-surface p-5 sm:p-6">
          <p className="text-sm leading-7 text-ink-500">
            This information will be kept private and confidential.
          </p>
          <p className="mt-5 text-sm leading-7 text-ink-500">
            Once your booking is confirmed, the payment details will be automatically
            filled in for your convenience.
          </p>
        </aside>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-500">
          Saved payment methods
        </p>
        <div className="card-surface mt-3 flex min-h-[180px] items-center justify-center p-6 text-center">
          <p className="text-sm text-ink-500">You have no saved payment methods</p>
        </div>
      </div>

      <div className="mt-6 max-w-[530px]">
        <p className="text-sm leading-7 text-ink-500">
          Rest assured that the payment information you enter on our site is meticulously
          protected to ensure your utmost security. We prioritize the safety of your
          transactions, employing robust encryption protocols and industry-standard
          security measures. With our steadfast commitment to providing a completely safe
          payment process, you can confidently book with us knowing that your financial
          information is in trusted hands.
        </p>

        <button
          type="button"
          className="mt-6 text-sm font-medium text-brand-700 transition hover:text-brand-800"
        >
          See privacy policy
        </button>
      </div>
    </div>
  );
}
