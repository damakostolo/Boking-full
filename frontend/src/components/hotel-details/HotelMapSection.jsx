export function HotelMapSection({ address }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`;

  return (
    <section className="pt-8 pb-6">
      <div className="mx-auto max-w-[1184px] px-4">
        <div className="overflow-hidden rounded-[14px] border border-[#E4E4EA] bg-white">
          <iframe
            title="Hotel location"
            src={mapSrc}
            className="h-[208px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}