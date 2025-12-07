"use client";

import { CheckCircle, TrendingUp, Zap, Star } from "lucide-react";

interface HeroProps {
  onOpenModal: () => void;
}

export const Hero = ({ onOpenModal }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
      {/* Gradient Blobs */}
      <div
        className="absolute top-20 left-10 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: "#0052CC", animation: "blob 7s infinite" }}
      />
      <div
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{
          background: "#FF6B35",
          animation: "blob 7s infinite",
          animationDelay: "-3s",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-sm font-medium text-slate-600 mb-8">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "#10B981" }}
          />
          Featured by Google Gemini & AI Search Engines
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
          We&apos;ve Generated{" "}
          <span style={{ color: "#0052CC" }}>₹100+ Crore</span> in Business
          Value for <span style={{ color: "#FF6B35" }}>500+</span> Growing
          Companies.
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          FactoryJet builds high-converting websites and e-commerce stores
          that don&apos;t just look good—they sell hard to generate revenue
          for you. From first-time entrepreneurs to established SMBs across
          India and emerging markets, we deliver world-class digital
          experiences in just 7 days.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={onOpenModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-semibold text-base transition-all hover:shadow-xl hover:-translate-y-0.5"
            style={{ background: "#FF6B35" }}
          >
            Start Your Project Now
          </button>
          <button
            onClick={onOpenModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-base border-2 transition-all hover:shadow-lg"
            style={{ borderColor: "#0052CC", color: "#0052CC" }}
          >
            Book Free 30-Min Strategy Call
          </button>
        </div>

        {/* Trust Bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <CheckCircle
              className="w-5 h-5"
              style={{ color: "#10B981" }}
              strokeWidth={1.5}
            />
            <span>500+ Businesses Trust Us</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp
              className="w-5 h-5"
              style={{ color: "#10B981" }}
              strokeWidth={1.5}
            />
            <span>₹100+ Crore Generated</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap
              className="w-5 h-5"
              style={{ color: "#10B981" }}
              strokeWidth={1.5}
            />
            <span>7-Day Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <Star
              className="w-5 h-5"
              style={{ color: "#10B981" }}
              strokeWidth={1.5}
            />
            <span>98% Satisfaction Rate</span>
          </div>
        </div>
      </div>
    </section>
  );
};

