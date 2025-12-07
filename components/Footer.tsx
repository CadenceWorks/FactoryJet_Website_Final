"use client";

import { Linkedin, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      className="py-16 px-4 text-white"
      style={{ background: "#0F172A" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <a
              href="/"
              className="text-xl font-semibold tracking-tight text-white mb-4 block"
            >
              Factory<span style={{ color: "#0052CC" }}>Jet</span>
            </a>
            <p className="text-sm text-slate-400 mb-6">
              Building world-class websites and e-commerce stores for
              businesses ready to grow.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Linkedin, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Twitter, href: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <social.icon className="w-5 h-5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {[
                "Website Design",
                "E-Commerce",
                "Marketplaces",
                "Quick-Commerce",
              ].map((item, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Platforms</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {["WordPress", "Shopify", "WooCommerce", "Webflow"].map(
                (item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {["About", "Case Studies", "Blog", "Contact"].map(
                (item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>hello@factoryjet.com</li>
              <li>+91-96999-77699</li>
              <li className="text-xs">Mon-Sat: 10 AM - 7 PM IST</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2025 FactoryJet Digital Solutions. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

