import { Link, Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-[100dvh] overflow-y-auto overflow-x-hidden bg-[#eef3f9] px-4 pb-14 pt-6 sm:pb-10 sm:py-10">
      <div className="mx-auto mb-6 max-w-[430px] sm:mb-8">
        <Link to="/" className="text-[24px] font-extrabold text-brand-700">
          Hotel for you.
        </Link>
      </div>
      <Outlet />
    </div>
  );
}
