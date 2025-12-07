"use client";

interface NavigationProps {
  onOpenModal: () => void;
}

export const Navigation = ({ onOpenModal }: NavigationProps) => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-4xl px-4">
      <div
        className="backdrop-blur-xl bg-white/70 border border-white/20 shadow-lg rounded-full px-6 py-3 flex items-center justify-between"
        style={{ animation: "floatNav 3s ease-in-out infinite" }}
      >
        <a
          href="/"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Factory<span style={{ color: "#0052CC" }}>Jet</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          <a
            href="#services"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Services
          </a>
          <a
            href="#results"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Results
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            FAQ
          </a>
        </div>
        <button
          onClick={onOpenModal}
          className="text-sm font-medium px-5 py-2 rounded-full text-white transition-all hover:shadow-lg"
          style={{ background: "#0052CC" }}
        >
          Start Project
        </button>
      </div>
    </nav>
  );
};

