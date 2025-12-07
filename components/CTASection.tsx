"use client";

import { Phone, FileText, Rocket, ShieldCheck, CreditCard, Lock } from "lucide-react";

interface CTASectionProps {
  onOpenModal: () => void;
}

export const CTASection = ({ onOpenModal }: CTASectionProps) => {
  const steps = [
    {
      icon: Phone,
      color: "#0052CC",
      step: "Step 1",
      desc: "Book your free 30-min strategy call",
    },
    {
      icon: FileText,
      color: "#FF6B35",
      step: "Step 2",
      desc: "Receive your custom proposal within 24 hours",
    },
    {
      icon: Rocket,
      color: "#10B981",
      step: "Step 3",
      desc: "Launch & start generating revenue",
    },
  ];

  return (
    <section
      className="py-20 sm:py-28 px-4 text-white"
      style={{ background: "#0F172A" }}
    >
      <div className="max-w-4xl mx-auto text-center scroll-reveal">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
          Your Digital Transformation Starts Here
        </h2>
        <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
          Every day you wait is revenue left on the table. While you&apos;re
          thinking about it, your competitors are capturing customers.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white/5 border border-white/10"
            >
              <item.icon
                className="w-8 h-8 mb-3 mx-auto"
                style={{ color: item.color }}
                strokeWidth={1.5}
              />
              <h4 className="font-semibold mb-2">{item.step}</h4>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <button
            onClick={onOpenModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-semibold text-base transition-all hover:shadow-xl hover:-translate-y-0.5"
            style={{ background: "#FF6B35" }}
          >
            Book Free Strategy Call
          </button>
          <button
            onClick={onOpenModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-base border-2 border-white/20 text-white transition-all hover:bg-white/10"
          >
            Start Your Project Now
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="w-5 h-5"
              style={{ color: "#10B981" }}
              strokeWidth={1.5}
            />
            <span>30-180 Days Support</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard
              className="w-5 h-5"
              style={{ color: "#10B981" }}
              strokeWidth={1.5}
            />
            <span>50% Upfront, 50% on Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock
              className="w-5 h-5"
              style={{ color: "#10B981" }}
              strokeWidth={1.5}
            />
            <span>You Own Everything</span>
          </div>
        </div>
      </div>
    </section>
  );
};

