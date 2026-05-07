import { useMemo, useState } from "react";
import { TravelSectionGroup } from "../../components/account/TravelSectionGroup";
import { travelSections } from "../../utils/accountData";

export function TravelInformationPage() {
  const [selectedItems, setSelectedItems] = useState({});

  const columns = useMemo(
    () => [
      travelSections.filter((section) => section.column === 0),
      travelSections.filter((section) => section.column === 1)
    ],
    []
  );

  function toggleItem(key) {
    setSelectedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-700">Travel information</h1>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_240px]">
        <div className="grid gap-8 md:grid-cols-2">
          {columns.map((sections, columnIndex) => (
            <div key={columnIndex} className="space-y-8">
              {sections.map((section) => (
                <TravelSectionGroup
                  key={section.title}
                  title={section.title}
                  items={section.items}
                  selectedItems={selectedItems}
                  onToggle={toggleItem}
                />
              ))}
            </div>
          ))}
        </div>

        <aside className="card-surface h-fit p-5 sm:p-6">
          <p className="text-sm leading-7 text-ink-500">
            With this information at hand, we can tailor the best deals specifically for
            you and provide highlighted details in the hotel descriptions to ensure you
            have all the important information.
          </p>
          <p className="mt-5 text-sm leading-7 text-ink-500">
            Select the services that you prioritize.
          </p>
        </aside>
      </div>
    </div>
  );
}
