import checkMarkIcon from "../../../public/assets/icons/checkMark.svg";
import layerIcon from "../../../public/assets/icons/Layer.svg";
import stepsIcon from "../../../public/assets/icons/steps.svg";
import langIcon from "../../../public/assets/icons/Lang.svg";
import parkingIcon from "../../../public/assets/icons/Parking.svg";
import serviceIcon from "../../../public/assets/icons/service.svg";
import cleaningIcon from "../../../public/assets/icons/serviseCleaning.svg";
import safetyIcon from "../../../public/assets/icons/safety.svg";
import bathroomIcon from "../../../public/assets/icons/bathroom.svg";
import bedroomIcon from "../../../public/assets/icons/Bedroom.svg";
import kitchenIcon from "../../../public/assets/icons/Kitchen.svg";
import roomAmenitiesIcon from "../../../public/assets/icons/roomAmenities.svg";
import petsIcon from "../../../public/assets/icons/pets.svg";
import foodDrinksIcon from "../../../public/assets/icons/foodDrinks.svg";
import internetIcon from "../../../public/assets/icons/internet.svg";

const iconMap = {
  general: layerIcon,
  accessibility: stepsIcon,
  languages: langIcon,
  parking: parkingIcon,
  reception: serviceIcon,
  cleaning: cleaningIcon,
  safety: safetyIcon,
  bathroom: bathroomIcon,
  bedroom: bedroomIcon,
  kitchen: kitchenIcon,
  roomAmenities: roomAmenitiesIcon,
  pets: petsIcon,
  foodDrinks: foodDrinksIcon,
  internet: internetIcon,
  media: layerIcon
};

function FacilityGroup({ icon, title, items }) {
  const normalizedItems = Array.isArray(items) ? items : [String(items || "")].filter(Boolean);

  return (
    <div>
      <div className="flex items-center gap-2">
        <img src={icon} alt="" className="h-4 w-4 shrink-0" />
        <h3 className="text-[14px] font-medium leading-5 text-[#666674] md:text-[16px]">
          {title}
        </h3>
      </div>

      <ul className="mt-3 space-y-1.5">
        {normalizedItems.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <img src={checkMarkIcon} alt="" className="mt-[4px] h-[10px] w-[10px] shrink-0" />
            <span className="text-[13px] leading-5 text-[#8B8B97] md:text-[14px]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HotelFacilitiesSection({ facilities = [] }) {
  const normalizedFacilities = Array.isArray(facilities) ? facilities : [];

  if (!normalizedFacilities.length) return null;

  return (
    <section className="pb-6 pt-10">
      <div className="mx-auto max-w-[1184px] px-4">
        <h2 className="text-center text-[13px] font-medium uppercase tracking-[0.08em] text-[#8B8B97]">
          Facilities
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 md:gap-x-10 xl:grid-cols-3 xl:gap-x-16">
          {normalizedFacilities.map((group, index) => (
            <FacilityGroup
              key={group.title || `facility-${index}`}
              title={group.title || "Facilities"}
              items={group.items}
              icon={iconMap[group.icon] || layerIcon}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="inline-flex h-[36px] min-w-[132px] items-center justify-center rounded-full border border-[#E4E4EA] bg-white px-5 text-[13px] text-[#8B8B97]"
          >
            Show all facilities
          </button>
        </div>
      </div>
    </section>
  );
}
