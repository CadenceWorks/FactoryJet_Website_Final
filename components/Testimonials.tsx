"use client";

import { Star } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "The ROI was immediate. We generated our investment back in the first month and have 10X'd it since then. FactoryJet understands SMB challenges like no other agency.",
      name: "Belle Maison",
      role: "Premium Home Decor",
    },
    {
      quote:
        "They didn't just build a website—they built a business asset. We now rank alongside industry giants and get cited by AI engines. Worth every rupee.",
      name: "Impulse Branding Solutions",
      role: "B2B Agency",
    },
    {
      quote:
        "We had zero online presence. Now we're in Google's top 10 and getting weekly inquiries. The 7-day delivery wasn't marketing fluff—they actually delivered.",
      name: "Formative Concepts",
      role: "Architecture Firm",
    },
    {
      quote:
        "Six months post-launch, they're still optimizing our site and helping us grow. The AMC is worth 10X what we pay. This is a real partnership.",
      name: "Bombay Petals",
      role: "Floristry & Events",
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
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="scroll-reveal p-8 rounded-3xl border border-slate-200 bg-slate-50"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5"
                    style={{ color: "#FF6B35" }}
                    fill="#FF6B35"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <p className="text-slate-700 mb-6">
                &quot;{testimonial.quote}&quot;
              </p>
              <p className="text-sm font-semibold text-slate-900">
                {testimonial.name}
              </p>
              <p className="text-xs text-slate-500">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

