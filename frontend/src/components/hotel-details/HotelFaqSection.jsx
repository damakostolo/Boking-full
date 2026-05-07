import { useState } from "react";

const faqDecorIcon = "/assets/icons/FAQs.svg";

const defaultFaqs = [
  {
    id: 1,
    question: "What time is check-in and check-out?",
    answer:
      "Check-in usually starts in the afternoon, while check-out is available until late morning. Exact times may vary depending on the hotel policy.",
  },
  {
    id: 2,
    question: "Is free Wi-Fi available in the hotel?",
    answer:
      "Yes, most rooms and common areas include free Wi-Fi access for guests.",
  },
  {
    id: 3,
    question: "Are pets allowed?",
    answer:
      "Some hotels allow pets with no extra charge, while others may apply restrictions. Please review the property details before booking.",
  },
  {
    id: 4,
    question: "Is parking available on site?",
    answer:
      "Many properties provide on-site parking or nearby parking options. Availability depends on the hotel.",
  },
  {
    id: 5,
    question: "Can I cancel my booking for free?",
    answer:
      "Free cancellation depends on the room rate and booking conditions selected during reservation.",
  },
  {
    id: 6,
    question: "Are breakfast and other meals included?",
    answer:
      "Meal options depend on the selected room or tariff. Some bookings include breakfast, while others offer it as an extra service.",
  },
  {
    id: 7,
    question: "Is the hotel close to public transport or attractions?",
    answer:
      "Yes, hotel details usually include nearby transport points, beaches, restaurants, and popular attractions.",
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-[#DDDEE5]">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-[56px] w-full items-center justify-between gap-6 py-4 text-left"
      >
        <span className="text-[16px] font-normal leading-[1.35] text-[#6F6F7B]">
          {item.question}
        </span>

        <span
          className={`shrink-0 text-[20px] leading-none text-[#7E7E8C] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>

      {isOpen && (
        <div className="pb-4 pr-10">
          <p className="text-[14px] leading-[1.7] text-[#8C8C98]">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}

export function HotelFaqSection({ faqs = defaultFaqs }) {
  const [openId, setOpenId] = useState(1);
  const normalizedFaqs = Array.isArray(faqs) && faqs.length ? faqs : defaultFaqs;

  if (!normalizedFaqs.length) return null;

  return (
    <section className="pt-14 pb-10">
      <div className="mx-auto max-w-[1184px] px-4">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
          <div className="relative min-h-[180px]">
            <img
              src={faqDecorIcon}
              alt="FAQs"
              className="w-[300px] max-w-full object-contain opacity-18"
            />
          </div>

          <div className="pt-1">
            {normalizedFaqs.map((item, index) => {
              const itemId = item.id || `faq-${index}`;

              return (
              <FaqItem
                key={itemId}
                item={item}
                isOpen={openId === itemId}
                onToggle={() =>
                  setOpenId((current) => (current === itemId ? null : itemId))
                }
              />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
