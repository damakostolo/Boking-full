import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Application render error", error, info);
  }

  render() {
    if (!this.state.error) {
      return this.props.children;
    }

    return (
      <main className="min-h-screen bg-white px-4 py-16">
        <div className="mx-auto max-w-[560px] rounded-[14px] border border-[#ececf2] bg-white p-6 text-center shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
          <h1 className="text-[20px] font-semibold text-[#2f2f39]">
            Something went wrong
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-[#7f7f89]">
            The page could not render this data. Try reloading or return to search.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#581ADB] px-5 text-[14px] font-medium text-white"
            >
              Reload
            </button>
            <a
              href="/search"
              className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#581ADB] px-5 text-[14px] font-medium text-[#581ADB]"
            >
              Search
            </a>
          </div>
        </div>
      </main>
    );
  }
}
