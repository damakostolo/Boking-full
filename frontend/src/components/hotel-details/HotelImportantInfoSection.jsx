import clockIcon from "../../../public/assets/icons/clock.svg";
import bedIcon from "../../../public/assets/icons/bed.svg";
import museumIcon from "../../../public/assets/icons/musei.svg";
import trainIcon from "../../../public/assets/icons/train.svg";
import petsIcon from "../../../public/assets/icons/pets.svg";

const defaultItems = [
  {
    id: "checkin",
    icon: clockIcon,
    text: ["Check-in time from", "15:00 to 23:00"]
  },
  {
    id: "beds",
    icon: bedIcon,
    text: ["Maximum number of", "extra beds 1"]
  },
  {
    id: "center",
    icon: museumIcon,
    text: ["City center 45 m"]
  },
  {
    id: "transport",
    icon: trainIcon,
    text: ["Train station 356 m", "Airport 543 m"]
  },
  {
    id: "pets",
    icon: petsIcon,
    text: ["Pets are allowed", "No extra charge"]
  }
];

function ImportantInfoCard({ icon, text, fullWidth = false }) {
  const lines = Array.isArray(text) ? text : [String(text || "")].filter(Boolean);

  return (
    <div
      className={[
        "flex min-h-[124px] flex-col items-center justify-center rounded-[14px] border border-[#E4E4EA] bg-white px-5 py-6 text-center md:min-h-[208px] md:min-w-[180px] md:px-6",
        fullWidth ? "col-span-2" : ""
      ].join(" ")}
    >
      <img src={icon} alt="" className="mb-5 h-[24px] w-[24px] shrink-0 object-contain opacity-70 md:mb-8" />

      <div className="space-y-1">
        {lines.map((line) => (
          <p key={line} className="text-[14px] font-normal leading-[1.45] text-[#7D7D88] md:text-[16px]">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export function HotelImportantInfoSection({ items = defaultItems }) {
  const sourceItems = Array.isArray(items) && items.length ? items : defaultItems;
  const sourceHasPlainText = sourceItems.every((item) => typeof item === "string");
  const resolvedItems = sourceHasPlainText
    ? defaultItems.map((item, index) => ({
        ...item,
        text: sourceItems[index] ? [sourceItems[index]] : item.text
      }))
    : sourceItems;

  const normalizedItems = resolvedItems.map((item, index) => {
    if (typeof item === "string") {
      return {
        id: `info-${index}`,
        icon: defaultItems[index % defaultItems.length].icon,
        text: [item]
      };
    }

    return {
      id: item.id || `info-${index}`,
      icon: item.icon || defaultItems[index % defaultItems.length].icon,
      text: item.text || item.label || item.value || ""
    };
  });

  if (!normalizedItems.length) return null;

  return (
    <section className="pb-6 pt-8">
      <div className="mx-auto max-w-[1184px] px-4">
        <h2 className="text-center text-[14px] font-medium uppercase tracking-[0.06em] text-[#8B8B97]">
          Important information
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:flex md:flex-wrap md:items-start md:justify-between md:gap-5">
          {normalizedItems.map((item, index) => (
            <ImportantInfoCard
              key={item.id}
              icon={item.icon}
              text={item.text}
              fullWidth={index === normalizedItems.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
