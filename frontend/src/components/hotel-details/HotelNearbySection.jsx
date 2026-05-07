import attractionsIcon from "../../../public/assets/icons/attractions.svg";
import foodIcon from "../../../public/assets/icons/foodDrinks.svg";
import carIcon from "../../../public/assets/icons/car.svg";
import transportIcon from "../../../public/assets/icons/publicTransport.svg";
import beachesIcon from "../../../public/assets/icons/beaches.svg";

const iconMap = {
  attractions: attractionsIcon,
  food: foodIcon,
  transport: transportIcon,
  airport: carIcon,
  beaches: beachesIcon
};

const defaultData = [
  [
    {
      type: "attractions",
      title: "Attractions",
      items: [
        { name: "Park Yunist", distance: "2 km" },
        { name: "Skver Pavla Shkliaruka", distance: "1 km" },
        { name: "Mikreiova baza moriakiv", distance: "5 km" },
        { name: "Skver heroiv-lotchykiv", distance: "8 km" },
        { name: "Botanical Garden", distance: "2 km" }
      ]
    }
  ],
  [
    {
      type: "food",
      title: "Food",
      items: [
        { name: "Cafe SDOBA", distance: "2 km" },
        { name: "Restaurant Shipnat", distance: "1 km" }
      ]
    }
  ],
  [
    {
      type: "beaches",
      title: "Beaches in the neighbourhood",
      items: [
        { name: "Arkadia Beach", distance: "9 km" },
        { name: "Chayka", distance: "12 km" }
      ]
    }
  ]
];

function NearbyGroup({ icon, title, items }) {
  const normalizedItems = Array.isArray(items) ? items : [];

  return (
    <div>
      <div className="flex items-center gap-2">
        <img src={icon} className="h-4 w-4 opacity-70" alt="" />
        <h3 className="text-[14px] font-medium text-[#6F6F7B] md:text-[15px]">{title}</h3>
      </div>

      <ul className="mt-3 space-y-2">
        {normalizedItems.map((item, index) => (
          <li key={`${item.name}-${index}`} className="flex items-start justify-between gap-4">
            <span className="text-[13px] text-[#8B8B97] md:text-[14px]">{item.name}</span>

            <span className="whitespace-nowrap text-[13px] text-[#8B8B97] md:text-[14px]">
              {item.distance}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function splitNearbyItem(value) {
  const text = String(value || "").trim();
  const [name, ...distanceParts] = text.split(" - ");

  return {
    name: name || text,
    distance: distanceParts.join(" - ") || ""
  };
}

function normalizeNearbyData(value) {
  if (!Array.isArray(value) || !value.length) {
    return defaultData;
  }

  if (value.every((item) => typeof item === "string")) {
    const items = value.map(splitNearbyItem);
    const titles = [
      { type: "attractions", title: "Attractions" },
      { type: "transport", title: "Transport" },
      { type: "food", title: "Food" }
    ];

    return titles.map((group, index) => [
      {
        ...group,
        items: items[index] ? [items[index]] : defaultData[index]?.[0]?.items || []
      }
    ]);
  }

  if (value.every((item) => Array.isArray(item))) {
    return value.map((column) =>
      column.map((group, index) => ({
        type: group?.type || "attractions",
        title: group?.title || `Nearby ${index + 1}`,
        items: Array.isArray(group?.items) ? group.items : []
      }))
    );
  }

  return [
    value.map((group, index) => ({
      type: group?.type || "attractions",
      title: group?.title || `Nearby ${index + 1}`,
      items: Array.isArray(group?.items)
        ? group.items.map((item) => (typeof item === "string" ? splitNearbyItem(item) : item))
        : []
    }))
  ];
}

export function HotelNearbySection({ data, nearby }) {
  const resolvedData = normalizeNearbyData(data || nearby);

  return (
    <section className="pb-6 pt-10">
      <div className="mx-auto max-w-[1184px] px-4">
        <h2 className="text-center text-[13px] font-medium uppercase tracking-[0.08em] text-[#8B8B97]">
          What&apos;s nearby
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {resolvedData.map((column, i) => (
            <div key={i} className={i > 0 ? "hidden md:block" : ""}>
              <div className="space-y-8">
                {column.map((group) => (
                  <NearbyGroup
                    key={`${group.title}-${group.type}`}
                    icon={iconMap[group.type]}
                    title={group.title}
                    items={group.items}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="inline-flex h-[36px] min-w-[104px] items-center justify-center rounded-full border border-[#E4E4EA] bg-white px-5 text-[13px] text-[#8B8B97]"
          >
            Show all
          </button>
        </div>
      </div>
    </section>
  );
}
