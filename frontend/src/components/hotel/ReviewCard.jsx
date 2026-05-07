export function ReviewCard({ review }) {
  return (
    <article className="figma-frame p-5 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-full bg-[#d9e2ec]" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[14px] font-semibold text-[#111a24]">{review.author || "Name"}</p>
              <p className="mt-1 text-[12px] text-[#6b7b93]">{review.hotelName || "Hotel Name"}</p>
            </div>
            <p className="text-[12px] text-[#6b7b93]">{review.daysAgo ?? 0} days ago</p>
          </div>
        </div>
      </div>
      <p className="mt-5 text-[14px] leading-[1.55] text-[#405165] sm:mt-6">{review.text}</p>
    </article>
  );
}
