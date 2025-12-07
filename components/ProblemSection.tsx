"use client";

import { XCircle, EyeOff, Smartphone, Wallet, ShoppingCart, UserX } from "lucide-react";

export const ProblemSection = () => {
  const problems = [
    {
      icon: XCircle,
      text: "Your current website looks outdated and you're losing customers to competitors with modern, professional sites",
    },
    {
      icon: EyeOff,
      text: "You're invisible on Google — potential customers can't find you when they search",
    },
    {
      icon: Smartphone,
      text: "Your website doesn't work on mobile — 70% of your traffic bounces immediately",
    },
    {
      icon: Wallet,
      text: "You're paying too much to agencies that promise the world but deliver templates",
    },
    {
      icon: ShoppingCart,
      text: "Your e-commerce store has high cart abandonment — people add products but never checkout",
    },
    {
      icon: UserX,
      text: "You need changes but your developer disappeared or charges astronomical rates",
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Your Business Deserves Better Than a Cookie-Cutter Website
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Does this sound familiar?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {problems.map((item, idx) => (
            <div
              key={idx}
              className="scroll-reveal p-6 rounded-2xl bg-white border border-slate-200 shadow-sm"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <item.icon
                className="w-8 h-8 mb-4 text-red-500"
                strokeWidth={1.5}
              />
              <p className="text-slate-700">
                <strong>{item.text.split(" ")[0]}</strong>{" "}
                {item.text.split(" ").slice(1).join(" ")}
              </p>
            </div>
          ))}
        </div>

        <div className="scroll-reveal backdrop-blur-xl bg-white/80 border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="text-center mb-8">
            <p
              className="text-sm font-semibold uppercase tracking-wider mb-2"
              style={{ color: "#FF6B35" }}
            >
              The Hidden Cost
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              The average SMB loses{" "}
              <span style={{ color: "#FF6B35" }}>₹15-25 lakhs annually</span>{" "}
              due to poor website performance.
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

