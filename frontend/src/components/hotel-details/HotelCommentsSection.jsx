import { CommentCard } from "./CommentCard";

const defaultComments = [
  {
    id: 1,
    author: "Name",
    hotelName: "Hotel Name",
    date: "12 days ago",
    avatar: "https://i.pravatar.cc/80?img=12",
    text: "Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eu. Ac netus tincidunt arcu er sed.",
    tone: "green",
  },
  {
    id: 2,
    author: "Name",
    hotelName: "Hotel Name",
    date: "19 days ago",
    avatar: "https://i.pravatar.cc/80?img=32",
    text: "Lorem ipsum dolor sit amet consectetur. Facilisis nulla eu. Ac netus tincidunt sed.",
    tone: "green",
  },
  {
    id: 3,
    author: "Name",
    hotelName: "Hotel Name",
    date: "12 days ago",
    avatar: "https://i.pravatar.cc/80?img=15",
    text: "Viverra ultricies enim interdum fermentu tor. Facilisis nulla eu. Ac netus tincidunt.",
    tone: "red",
  },
  {
    id: 4,
    author: "Name",
    hotelName: "Hotel Name",
    date: "12 days ago",
    avatar: "https://i.pravatar.cc/80?img=49",
    text: "Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eu. Ac netus tincidunt arcu er sed.",
    tone: "green",
  },
  {
    id: 5,
    author: "Name",
    hotelName: "Hotel Name",
    date: "19 days ago",
    avatar: "https://i.pravatar.cc/80?img=57",
    text: "Lorem ipsum dolor sit amet consectetur. Facilisis nulla eu. Ac netus tincidunt sed.",
    tone: "red",
  },
  {
    id: 6,
    author: "Name",
    hotelName: "Hotel Name",
    date: "12 days ago",
    avatar: "https://i.pravatar.cc/80?img=5",
    text: "Viverra ultricies enim interdum fermentu tor. Facilisis nulla eu. Ac netus tincidunt.",
    tone: "green",
  },
  {
    id: 7,
    author: "Name",
    hotelName: "Hotel Name",
    date: "12 days ago",
    avatar: "https://i.pravatar.cc/80?img=68",
    text: "Lorem ipsum dolor sit amet consectetur. Viverra ultricies enim interdum fermentu tor. Facilisis nulla eu. Ac netus tincidunt arcu er sed.",
    tone: "green",
  },
  {
    id: 8,
    author: "Name",
    hotelName: "Hotel Name",
    date: "19 days ago",
    avatar: "https://i.pravatar.cc/80?img=44",
    text: "Lorem ipsum dolor sit amet consectetur. Facilisis nulla eu. Ac netus tincidunt sed.",
    tone: "green",
  },
  {
    id: 9,
    author: "Name",
    hotelName: "Hotel Name",
    date: "12 days ago",
    avatar: "https://i.pravatar.cc/80?img=23",
    text: "Viverra ultricies enim interdum fermentu tor. Facilisis nulla eu. Ac netus tincidunt.",
    tone: "green",
  },
];

const toneBorderMap = {
  green: "#B7E2C3",
  red: "#F1C8CF",
};

export function HotelCommentsSection({ comments = defaultComments }) {
  if (!comments?.length) return null;

  return (
    <section className="pt-10 pb-8">
      <div className="mx-auto max-w-[1184px] px-4">
        <h2 className="text-center text-[13px] font-medium uppercase tracking-[0.08em] text-[#8B8B97]">
          Comments
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-7 gap-y-7 md:grid-cols-2 xl:grid-cols-3">
          {comments.map((comment) => (
            <CommentCard
              key={comment.id}
              comment={comment}
              borderColor={toneBorderMap[comment.tone] || toneBorderMap.green}
            />
          ))}
        </div>

        <div className="mx-auto mt-8 flex w-full max-w-[424px] flex-col items-center">
          <button
            type="button"
            className="inline-flex h-[36px] min-w-[132px] items-center justify-center rounded-full border border-[#E4E4EA] bg-white px-5 text-[13px] text-[#8B8B97]"
          >
            Show all reviews
          </button>
        </div>
      </div>
    </section>
  );
}
