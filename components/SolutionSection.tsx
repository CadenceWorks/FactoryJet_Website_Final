"use client";

export const SolutionSection = () => {
  const steps = [
    {
      num: "1",
      bg: "#0052CC",
      title: "Strategic Consultation",
      desc: "We don't start with code—we start by understanding YOUR business, your customers, and your revenue goals. Free 30-minute consultation.",
    },
    {
      num: "2",
      bg: "#FF6B35",
      title: "Rapid Development",
      desc: "Our team builds your custom website or e-commerce store in 7-14 days (standard sites) or 4-8 weeks (complex stores). No compromises on quality.",
    },
    {
      num: "3",
      bg: "#10B981",
      title: "Revenue Optimization",
      desc: "Post-launch, we monitor performance, optimize conversions, and ensure you're generating measurable ROI from day one.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
        style={{ background: "#0052CC" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 scroll-reveal">
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#0052CC" }}
          >
            The Solution
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            FactoryJet&apos;s Proven 3-Step System
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="scroll-reveal text-center"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div
                className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold"
                style={{ background: step.bg }}
              >
                {step.num}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

