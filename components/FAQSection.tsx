"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const FAQSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [faqCategory, setFaqCategory] = useState("all");

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      category: "general",
      q: "How long does it take to build a website?",
      a: "Standard business websites (5-10 pages): 7 days. Complex websites with custom functionality: 14-21 days. E-commerce stores: 4-8 weeks. Multi-vendor marketplaces: 8-12 weeks. We don't make you wait 3-6 months like traditional agencies.",
    },
    {
      category: "pricing",
      q: "Why are your prices so much lower than other agencies?",
      a: "We're SMB specialists, not an enterprise agency. We have streamlined processes, smart team structures, AI-enhanced workflows, and volume focus. You get world-class technical expertise without paying for fancy offices and bloated account management layers.",
    },
    {
      category: "general",
      q: "Can I update the website myself after you build it?",
      a: "Absolutely! We build on user-friendly platforms like WordPress, Shopify, and Webflow. We provide recorded video tutorials, written documentation, and a live training session. Common updates like changing text, images, and adding products are easy to do yourself.",
    },
    {
      category: "pricing",
      q: "Are there any hidden costs?",
      a: "No hidden costs. Period. Our quoted price includes complete design and development, SEO, mobile responsiveness, security, forms, analytics, testing, training, and post-launch support. Separate costs we tell you upfront: domain (₹1-2K/year), hosting (₹500-3K/month), and premium plugins if needed.",
    },
    {
      category: "technical",
      q: "Will my website work on mobile?",
      a: "Not just work—it will be OPTIMIZED for mobile. We design mobile-first, then scale to desktop. 80% of Indian internet users browse on smartphones. We test on 20+ real devices, target under 2 seconds load time, and ensure touch-friendly elements throughout.",
    },
    {
      category: "technical",
      q: "Will my website rank on Google?",
      a: "Every website we build includes technical SEO foundation: fast loading, mobile optimization, SSL, schema markup, XML sitemap, SEO-friendly URLs, and more. Typical timeline: Week 1-2 indexing, Month 1 branded searches, Month 4-6 competitive keywords. Our client Impulse Branding achieved Top 5 rankings in 90 days.",
    },
    {
      category: "ecommerce",
      q: "Which payment gateways do you integrate?",
      a: "We integrate all major gateways: Razorpay (our top recommendation), PayU, CCAvenue, Instamojo, Stripe (international), and Cashfree. Each accepts credit cards, debit cards, UPI, netbanking, and wallets. We can integrate multiple gateways simultaneously to increase conversions by 15-20%.",
    },
    {
      category: "ecommerce",
      q: "Can you build a marketplace like Amazon?",
      a: "Yes! Multi-vendor marketplaces are one of our specialties. We build vendor portals, admin dashboards, commission/payout automation, product approval workflows, dispute resolution, and more. Investment: ₹5-25 lakhs. One of our marketplace clients now processes ₹2 crore GMV/month.",
    },
  ];

  const filteredFaqs =
    faqCategory === "all"
      ? faqs
      : faqs.filter((faq) => faq.category === faqCategory);

  return (
    <section id="faq" className="py-20 sm:py-28 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 scroll-reveal">
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#0052CC" }}
          >
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Everything You Need to Know
          </h2>
        </div>

        {/* FAQ Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 scroll-reveal">
          {[
            { id: "all", label: "All" },
            { id: "general", label: "General" },
            { id: "pricing", label: "Pricing" },
            { id: "technical", label: "Technical" },
            { id: "ecommerce", label: "E-Commerce" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFaqCategory(tab.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                faqCategory === tab.id
                  ? "text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
              style={faqCategory === tab.id ? { background: "#0052CC" } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const originalIndex = faqs.findIndex((f) => f === faq);
            return (
              <div
                key={idx}
                className="scroll-reveal bg-white border border-slate-200 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(originalIndex)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-medium text-slate-900">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      openFaq === originalIndex ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {openFaq === originalIndex && (
                  <div className="px-6 pb-6">
                    <p className="text-slate-600 text-sm">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

