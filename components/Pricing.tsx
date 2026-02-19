"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const packages = [
  {
    name: "Starter",
    price: 299,
    priceNote: "per session",
    description: "Perfect for targeting one specific area",
    popular: false,
    features: [
      "1 treatment session",
      "Body composition analysis",
      "Pre/post measurements",
      "Aftercare guide",
      "Email support",
    ],
    notIncluded: ["Maintenance plan", "Combination therapy", "Priority booking"],
    cta: "Get Started",
  },
  {
    name: "Transform",
    price: 1299,
    priceNote: "package of 5",
    description: "Our most popular package for real transformation",
    popular: true,
    features: [
      "5 treatment sessions",
      "Full body assessment",
      "Progress tracking & photos",
      "Nutrition consultation",
      "Maintenance guide",
      "Priority booking",
      "WhatsApp support",
    ],
    notIncluded: ["Combination therapy"],
    cta: "Most Popular",
  },
  {
    name: "Elite",
    price: 2499,
    priceNote: "full program",
    description: "Complete body transformation experience",
    popular: false,
    features: [
      "10 treatment sessions",
      "Combination therapy",
      "Weekly progress tracking",
      "Nutrition & lifestyle coaching",
      "3-month maintenance plan",
      "VIP priority booking",
      "24/7 support line",
      "Complimentary touch-up",
    ],
    notIncluded: [],
    cta: "Go Elite",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 px-6" style={{ backgroundColor: "#F9FAFB" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="text-sm font-semibold uppercase tracking-widest mb-4 block"
            style={{ color: "#E11D48", fontFamily: "Inter, sans-serif" }}
          >
            Investment
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
          >
            Pricing Packages
          </h2>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "#6B7280" }}>
            Transparent pricing with no hidden fees. Financing options available.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full" style={{ backgroundColor: "#E5E7EB" }}>
            <button
              onClick={() => setAnnual(false)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                backgroundColor: !annual ? "#1F2937" : "transparent",
                color: !annual ? "white" : "#6B7280",
              }}
            >
              Pay-as-you-go
            </button>
            <button
              onClick={() => setAnnual(true)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                backgroundColor: annual ? "#1F2937" : "transparent",
                color: annual ? "white" : "#6B7280",
              }}
            >
              Packages{" "}
              <span
                className="ml-1 text-xs px-2 py-0.5 rounded-full text-white"
                style={{ backgroundColor: "#E11D48" }}
              >
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-3xl p-8 relative ${pkg.popular ? "shadow-2xl scale-105" : "shadow-md"}`}
              style={{
                backgroundColor: pkg.popular ? "#1F2937" : "white",
                border: pkg.popular ? "2px solid #E11D48" : "1px solid #E5E7EB",
              }}
            >
              {pkg.popular && (
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full text-white text-sm font-bold"
                  style={{ backgroundColor: "#E11D48" }}
                >
                  ⭐ Most Popular
                </div>
              )}

              <h3
                className="text-2xl font-bold mb-2"
                style={{
                  fontFamily: "Sora, sans-serif",
                  color: pkg.popular ? "white" : "#1F2937",
                }}
              >
                {pkg.name}
              </h3>
              <p
                className="text-sm mb-6"
                style={{ color: pkg.popular ? "#9CA3AF" : "#6B7280" }}
              >
                {pkg.description}
              </p>

              <div className="mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{
                    fontFamily: "Sora, sans-serif",
                    color: pkg.popular ? "#E11D48" : "#1F2937",
                  }}
                >
                  ${annual ? Math.round(pkg.price * 0.8) : pkg.price}
                </span>
                <span
                  className="text-sm ml-2"
                  style={{ color: pkg.popular ? "#9CA3AF" : "#6B7280" }}
                >
                  {pkg.priceNote}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: "#E11D48" }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <span
                      className="text-sm"
                      style={{
                        color: pkg.popular ? "#D1D5DB" : "#374151",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
                {pkg.notIncluded.map((f) => (
                  <li key={f} className="flex items-center gap-3 opacity-40">
                    <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center bg-gray-300">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                        <path d="M19 13H5v-2h14v2z" />
                      </svg>
                    </div>
                    <span
                      className="text-sm line-through"
                      style={{ color: pkg.popular ? "#9CA3AF" : "#9CA3AF", fontFamily: "Inter, sans-serif" }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#consultation"
                className="block w-full text-center py-3.5 rounded-full font-semibold transition-all duration-200 hover:opacity-90 hover:scale-105"
                style={{
                  backgroundColor: pkg.popular ? "#E11D48" : "transparent",
                  color: pkg.popular ? "white" : "#E11D48",
                  border: pkg.popular ? "none" : "2px solid #E11D48",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {pkg.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm mt-8" style={{ color: "#9CA3AF" }}>
          Financing available from $0 down. HSA/FSA accepted. Free consultation included with all packages.
        </p>
      </div>
    </section>
  );
}
