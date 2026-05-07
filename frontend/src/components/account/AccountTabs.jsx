import { Link, NavLink } from "react-router-dom";
import { accountTabs } from "../../utils/accountData";

export function AccountTabs() {
  return (
    <div className="space-y-5">
      <Link
        to="/"
        className="inline-flex items-center rounded-full border border-ink-200 px-3 py-1 text-xs text-ink-500 transition hover:border-ink-300 hover:text-ink-700"
      >
        Main page
      </Link>

      <nav className="flex flex-wrap gap-2" aria-label="Account sections">
        {accountTabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === "/account"}
            className={({ isActive }) =>
              [
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition",
                isActive
                  ? "border-brand-500 bg-white text-brand-700 shadow-sm"
                  : "border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:text-ink-800"
              ].join(" ")
            }
          >
            <span>{tab.label}</span>
            <span
              className="h-3.5 w-3.5 rounded-full border border-current opacity-70"
              aria-hidden="true"
            />
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
