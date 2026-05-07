export function CommentCard({ comment, borderColor = "#BFE5CA" }) {
  return (
    <article
      className="flex min-h-[180px] w-full flex-col rounded-[14px] border bg-white px-5 pb-5 pt-4 md:h-[208px] md:px-6"
      style={{ borderColor }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <img
            src={comment.avatar}
            alt={comment.author}
            className="h-[40px] w-[40px] rounded-full object-cover"
          />

          <div>
            <h3 className="text-[16px] font-medium leading-[1.2] text-[#2F2F39] md:text-[18px]">
              {comment.author}
            </h3>

            <p className="mt-1 text-[13px] leading-[1.2] text-[#9898A3] md:text-[14px]">
              {comment.hotelName}
            </p>
          </div>
        </div>

        <span className="pt-[2px] text-[13px] leading-[1.2] text-[#8E8E99] md:text-[14px]">
          {comment.date}
        </span>
      </div>

      <p className="mt-6 text-[14px] leading-[1.55] text-[#3E3E48] md:mt-7 md:text-[16px]">
        {comment.text}
      </p>
    </article>
  );
}
