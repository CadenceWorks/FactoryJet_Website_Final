"use client";

import { ChevronDown, Zap, Layout, ShoppingBag, Store } from "lucide-react";

interface ServicesSectionProps {
  onOpenModal: () => void;
}

export const ServicesSection = ({ onOpenModal }: ServicesSectionProps) => {
  return (
    <section id="services" className="py-20 sm:py-28 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#0052CC" }}
          >
            Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            What We Build
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Large Card - Web Design */}
          <div className="scroll-reveal md:col-span-2 lg:col-span-2 backdrop-blur-xl bg-white/90 border border-slate-200 rounded-3xl p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-start justify-between mb-6">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all"
                style={{ background: "rgba(0, 82, 204, 0.1)" }}
              >
                <Layout
                  className="w-7 h-7"
                  style={{ color: "#0052CC" }}
                  strokeWidth={1.5}
                />
              </div>
              <span
                className="text-sm font-medium px-3 py-1 rounded-full"
                style={{
                  background: "rgba(0, 82, 204, 0.1)",
                  color: "#0052CC",
                }}
              >
                7-Day Delivery
              </span>
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-3">
              Professional Website Design & Development
            </h3>
            <p className="text-slate-600 mb-6">
              Custom UI/UX design, mobile-responsive, SEO/AEO/GEO/AIO
              optimized. Perfect for service providers, manufacturers,
              healthcare, real estate, consultants.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["WordPress", "Webflow", "Framer", "Custom"].map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span
                className="text-lg font-semibold"
                style={{ color: "#0052CC" }}
              >
                Starting From ₹29,999
              </span>
              <button
                onClick={onOpenModal}
                className="flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: "#0052CC" }}
              >
                Explore <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
              </button>
            </div>
          </div>

          {/* Small Card - Quick Commerce */}
          <div className="scroll-reveal backdrop-blur-xl bg-white/90 border border-slate-200 rounded-3xl p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all"
              style={{ background: "rgba(255, 107, 53, 0.1)" }}
            >
              <Zap
                className="w-6 h-6"
                style={{ color: "#FF6B35" }}
                strokeWidth={1.5}
              />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Quick-Commerce Apps
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Zepto/Blinkit model. Customer apps, dark store management,
              real-time tracking.
            </p>
            <span
              className="text-base font-semibold"
              style={{ color: "#FF6B35" }}
            >
              ₹10L+
            </span>
          </div>

          {/* Medium Card - E-Commerce */}
          <div className="scroll-reveal backdrop-blur-xl bg-white/90 border border-slate-200 rounded-3xl p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all"
              style={{ background: "rgba(16, 185, 129, 0.1)" }}
            >
              <ShoppingBag
                className="w-7 h-7"
                style={{ color: "#10B981" }}
                strokeWidth={1.5}
              />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              E-Commerce Store Development
            </h3>
            <p className="text-slate-600 mb-4">
              Complete online store setup with payment gateways, shipping
              integration, inventory management.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {["Shopify", "WooCommerce"].map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span
              className="text-lg font-semibold"
              style={{ color: "#10B981" }}
            >
              Starting From ₹60K
            </span>
          </div>

          {/* Medium Card - Marketplace */}
          <div className="scroll-reveal backdrop-blur-xl bg-white/90 border border-slate-200 rounded-3xl p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all"
              style={{ background: "rgba(0, 82, 204, 0.1)" }}
            >
              <Store
                className="w-7 h-7"
                style={{ color: "#0052CC" }}
                strokeWidth={1.5}
              />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Multi-Vendor Marketplace
            </h3>
            <p className="text-slate-600 mb-4">
              Amazon/Flipkart-style platform with vendor portals, commission
              automation, admin dashboard.
            </p>
            <span
              className="text-lg font-semibold"
              style={{ color: "#0052CC" }}
            >
              Starting From ₹5L
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

