import { useNavigate } from "react-router-dom";

export function RegisterButton({
  children = "Register an account",
  className = "",
}) {
  const navigate = useNavigate();

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* left flag */}
      <span className="absolute left-[-34px]">
        <img src="/assets/icons/flag.svg" alt="" />
      </span>

      <button
        type="button"
        onClick={() => navigate("/auth/sign-up")}
        className={`
          relative
          inline-flex items-center justify-center
          rounded-full
          bg-violet-700
          px-16 py-6
          text-[18px] font-semibold text-white
          shadow-[0_10px_30px_rgba(109,40,217,0.45)]
          transition-all duration-200
          hover:bg-violet-800
          hover:shadow-[0_14px_36px_rgba(109,40,217,0.5)]
          active:scale-[0.98]
          ${className}
        `}
      >
        <span className="relative z-10 whitespace-nowrap">
          {children}
        </span>
      </button>

      {/* right flag */}
      <span className="absolute right-[-34px] scale-x-[-1]"  >
        <img src="/assets/icons/flag.svg" alt="" />
      </span>
    </div>
  );
}