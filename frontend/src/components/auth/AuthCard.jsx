import { Link } from "react-router-dom";
import { CloseGlyph } from "../ui/FigmaGlyphs";

export function AuthCard({
  title,
  subtitle,
  children,
  footerLabel,
  footerLinkLabel,
  footerLinkTo,
  social = true
}) {
  return (
    <div className="mx-auto w-full max-w-[430px] rounded-[8px] border border-[#d9e2ec] bg-white px-4 pb-8 pt-4 shadow-[0_20px_60px_rgba(17,26,36,0.12)] sm:px-7 sm:pb-10">
      <div className="flex justify-end">
        <Link
          to="/"
          className="inline-flex h-6 w-6 items-center justify-center text-[#6b7b93]"
          aria-label="Close"
        >
          <CloseGlyph className="h-4 w-4" />
        </Link>
      </div>
      <h1 className="mt-2 text-center text-[28px] font-bold text-ink-900">{title}</h1>
      {subtitle ? <p className="mt-4 text-center text-[14px] leading-[1.45] text-[#6b7b93]">{subtitle}</p> : null}
      <div className="mt-7">{children}</div>
      {social ? (
        <div className="mt-6 space-y-4">
          <button type="button" className="btn-secondary h-14 w-full !justify-start !px-6">
            Sign In with Google
          </button>
          <button type="button" className="btn-secondary h-14 w-full !justify-start !px-6">
            Sign in with Facebook
          </button>
          <button type="button" className="btn-secondary h-14 w-full !justify-start !px-6">
            Sign in with Apple
          </button>
        </div>
      ) : null}
      {footerLabel && footerLinkTo ? (
        <p className="mt-5 text-center text-sm text-ink-600">
          {footerLabel}{" "}
          <Link className="font-semibold text-brand-700 hover:underline" to={footerLinkTo}>
            {footerLinkLabel}
          </Link>
        </p>
      ) : null}
    </div>
  );
}
