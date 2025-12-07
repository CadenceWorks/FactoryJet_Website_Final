"use client";

import { Target, DollarSign, Rocket, Smartphone, ShieldCheck, Handshake } from "lucide-react";

export const WhyChooseUs = () => {
  const features = [
    {
      icon: Target,
      iconColor: "#10B981",
      title: "Results, Not Just Websites",
      desc: "Real clients like Impulse Branding now rank in Google's top 5 and get cited by AI engines alongside giants like L&T.",
    },
    {
      icon: DollarSign,
      iconColor: "#0052CC",
      title: "Transparent SMB Pricing",
      desc: "Enterprise agencies charge ₹5-15 lakhs for what we deliver at ₹29,999-₹2,49,999. No hidden costs. 50% upfront, 50% on delivery.",
    },
    {
      icon: Rocket,
      iconColor: "#FF6B35",
      title: "Lightning-Fast Delivery",
      desc: "Standard websites in 7 days. E-commerce stores in 4-8 weeks. While competitors take 3-6 months, you're already generating revenue.",
    },
    {
      icon: Smartphone,
      iconColor: "#10B981",
      title: "Mobile-First = Revenue-First",
      desc: "80% of your customers are on smartphones. We design for mobile FIRST, then scale to desktop.",
    },
    {
      icon: ShieldCheck,
      iconColor: "#0052CC",
      title: "Ownership & Control",
      desc: "You own your domain, hosting, data, and code. You can leave anytime (but you won't want to).",
    },
    {
      icon: Handshake,
      iconColor: "#FF6B35",
      title: "Partnership Beyond Launch",
      desc: "30-180 days of included support. AMC from ₹2,999/month. Regular performance reports and continuous optimization.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#0052CC" }}
          >
            Why FactoryJet
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            We&apos;re Different. Here&apos;s Proof.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div key={idx} className="scroll-reveal">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${item.iconColor}1A` }}
              >
                <item.icon
                  className="w-6 h-6"
                  style={{ color: item.iconColor }}
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

