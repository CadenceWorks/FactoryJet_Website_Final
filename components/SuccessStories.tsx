"use client";

import { Check } from "lucide-react";

export const SuccessStories = () => {
  const stories = [
    {
      initials: "IB",
      bg: "#0052CC",
      name: "Impulse Branding Solutions",
      type: "B2B Branding Agency",
      results: [
        "Cited by Google Gemini alongside L&T",
        "Top 5 Google rankings",
        "50+ qualified inquiries in 90 days",
      ],
      quote:
        "FactoryJet didn't just build us a website—they built us a lead generation machine.",
    },
    {
      initials: "BM",
      bg: "#FF6B35",
      name: "Belle Maison",
      type: "Premium Home Furnishings",
      results: [
        "₹3+ Crore in sales in first 45 days",
        "12X ROI on website investment",
        "40% increase in store footfall",
      ],
      quote: "We recovered our entire investment in the first month.",
    },
    {
      initials: "FC",
      bg: "#10B981",
      name: "Formative Concepts",
      type: "Architecture & Interior Design",
      results: [
        "Organic traffic within 7 days",
        "70+ qualified leads in 120 days",
        "Top 10 rankings for 5+ keywords",
      ],
      quote: "We went from invisible to impossible to ignore.",
    },
  ];

  return (
    <section id="results" className="py-20 sm:py-28 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#10B981" }}
          >
            Success Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Real Businesses. Real Results. Real Revenue.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="scroll-reveal backdrop-blur-xl bg-white border border-slate-200 rounded-3xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white"
                  style={{ background: story.bg }}
                >
                  {story.initials}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    {story.name}
                  </h4>
                  <p className="text-sm text-slate-500">{story.type}</p>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                {story.results.map((result, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <Check
                      className="w-4 h-4"
                      style={{ color: "#10B981" }}
                      strokeWidth={1.5}
                    />
                    <span className="text-slate-700">
                      <strong>{result.split(" ")[0]}</strong>{" "}
                      {result.split(" ").slice(1).join(" ")}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-600 italic">
                &quot;{story.quote}&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

