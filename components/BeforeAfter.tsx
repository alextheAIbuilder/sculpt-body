"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const cases = [
  {
    id: 1,
    name: "Sarah M.",
    treatment: "CoolSculpting — Abdomen",
    sessions: 3,
    duration: "6 months",
    measurements: {
      waist: { before: '34"', after: '29"', diff: '-5"' },
      weight: { before: "162 lbs", after: "155 lbs", diff: "-7 lbs" },
      fat: { before: "28%", after: "21%", diff: "-7%" },
    },
    beforeColor: "#D1D5DB",
    afterColor: "#E11D48",
    quote: "I finally feel confident in a bikini after two kids!",
  },
  {
    id: 2,
    name: "Jennifer R.",
    treatment: "EMSculpt — Abdomen & Glutes",
    sessions: 4,
    duration: "3 months",
    measurements: {
      waist: { before: '31"', after: '28"', diff: '-3"' },
      weight: { before: "148 lbs", after: "146 lbs", diff: "-2 lbs" },
      fat: { before: "24%", after: "19%", diff: "-5%" },
    },
    beforeColor: "#D1D5DB",
    afterColor: "#E11D48",
    quote: "My abs have never looked this defined even in my 20s.",
  },
  {
    id: 3,
    name: "Michelle T.",
    treatment: "Laser Lipo — Thighs & Flanks",
    sessions: 6,
    duration: "4 months",
    measurements: {
      waist: { before: '36"', after: '30"', diff: '-6"' },
      weight: { before: "178 lbs", after: "166 lbs", diff: "-12 lbs" },
      fat: { before: "32%", after: "24%", diff: "-8%" },
    },
    beforeColor: "#D1D5DB",
    afterColor: "#E11D48",
    quote: "The most dramatic change I've ever seen without surgery!",
  },
  {
    id: 4,
    name: "Amanda K.",
    treatment: "RF Tightening — Arms & Abdomen",
    sessions: 8,
    duration: "5 months",
    measurements: {
      waist: { before: '33"', after: '30"', diff: '-3"' },
      weight: { before: "155 lbs", after: "151 lbs", diff: "-4 lbs" },
      fat: { before: "26%", after: "21%", diff: "-5%" },
    },
    beforeColor: "#D1D5DB",
    afterColor: "#E11D48",
    quote: "My skin feels 10 years younger. Absolutely remarkable!",
  },
];

export default function BeforeAfter() {
  const [active, setActive] = useState(0);

  return (
    <section id="results" className="py-24 px-6 bg-white">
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
            Real Results
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
          >
            Before & After Gallery
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#6B7280" }}>
            Verified results from real clients. Measurements taken by certified staff.
          </p>
        </motion.div>

        {/* Case selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {cases.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className="px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-200"
              style={{
                backgroundColor: active === i ? "#E11D48" : "white",
                borderColor: active === i ? "#E11D48" : "#E5E7EB",
                color: active === i ? "white" : "#1F2937",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Case {i + 1}
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-2 gap-12 items-start"
        >
          {/* Visual comparison */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {/* Before */}
              <div className="rounded-2xl overflow-hidden" style={{ border: "2px solid #E5E7EB" }}>
                <div
                  className="h-64 flex items-center justify-center"
                  style={{ backgroundColor: "#F3F4F6" }}
                >
                  {/* Placeholder silhouette - Before */}
                  <svg viewBox="0 0 120 200" className="h-48">
                    <ellipse cx="60" cy="30" rx="22" ry="25" fill="#9CA3AF" />
                    <path
                      d="M38 55 C28 80 25 120 30 160 L50 160 C46 130 46 95 50 80 L60 85 L70 80 C74 95 74 130 70 160 L90 160 C95 120 92 80 82 55 C72 65 65 70 60 70 C55 70 48 65 38 55Z"
                      fill="#9CA3AF"
                    />
                    {/* Belly bulge */}
                    <ellipse cx="60" cy="115" rx="28" ry="22" fill="#6B7280" />
                    <path d="M30 160 C28 180 27 195 30 210 L55 210 L55 160Z" fill="#9CA3AF" />
                    <path d="M90 160 C92 180 93 195 90 210 L65 210 L65 160Z" fill="#9CA3AF" />
                  </svg>
                </div>
                <div className="p-3 text-center" style={{ backgroundColor: "#F3F4F6" }}>
                  <span className="text-sm font-bold" style={{ color: "#6B7280" }}>BEFORE</span>
                </div>
              </div>

              {/* After */}
              <div className="rounded-2xl overflow-hidden" style={{ border: "2px solid #E11D48" }}>
                <div
                  className="h-64 flex items-center justify-center"
                  style={{ backgroundColor: "#FFF1F2" }}
                >
                  {/* Placeholder silhouette - After (slimmer) */}
                  <svg viewBox="0 0 120 200" className="h-48">
                    <ellipse cx="60" cy="30" rx="22" ry="25" fill="#E11D48" opacity="0.7" />
                    <path
                      d="M42 55 C33 78 32 120 36 160 L52 160 C49 130 49 95 52 80 L60 84 L68 80 C71 95 71 130 68 160 L84 160 C88 120 87 78 78 55 C70 64 65 69 60 69 C55 69 50 64 42 55Z"
                      fill="#E11D48"
                      opacity="0.7"
                    />
                    {/* Flat belly */}
                    <path d="M36 160 C34 180 33 195 36 210 L57 210 L57 160Z" fill="#E11D48" opacity="0.7" />
                    <path d="M84 160 C86 180 87 195 84 210 L63 210 L63 160Z" fill="#E11D48" opacity="0.7" />
                  </svg>
                </div>
                <div className="p-3 text-center" style={{ backgroundColor: "#FFF1F2" }}>
                  <span className="text-sm font-bold" style={{ color: "#E11D48" }}>AFTER</span>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="rounded-2xl p-6" style={{ backgroundColor: "#FFF1F2" }}>
              <p className="text-base italic mb-3" style={{ color: "#1F2937" }}>
                &ldquo;{cases[active].quote}&rdquo;
              </p>
              <p className="text-sm font-semibold" style={{ color: "#E11D48" }}>
                — {cases[active].name}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div>
            <div className="mb-6">
              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
              >
                {cases[active].name}
              </h3>
              <p className="text-sm" style={{ color: "#6B7280" }}>
                {cases[active].treatment}
              </p>
              <div className="flex gap-4 mt-3">
                <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                  {cases[active].sessions} Sessions
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                  {cases[active].duration}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {Object.entries(cases[active].measurements).map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-2xl p-5"
                  style={{ border: "1px solid #E5E7EB" }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span
                      className="text-sm font-semibold capitalize"
                      style={{ color: "#1F2937", fontFamily: "Inter, sans-serif" }}
                    >
                      {key === "fat" ? "Body Fat %" : key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                    <span
                      className="text-sm font-bold px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: "#E11D48" }}
                    >
                      {val.diff}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <div className="text-center">
                      <div className="text-xs text-gray-400 mb-1">Before</div>
                      <div className="text-lg font-bold text-gray-500">{val.before}</div>
                    </div>
                    <div className="flex items-center text-gray-300">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-400 mb-1">After</div>
                      <div className="text-lg font-bold" style={{ color: "#E11D48" }}>{val.after}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl" style={{ backgroundColor: "#F9FAFB", border: "1px solid #E5E7EB" }}>
              <p className="text-xs" style={{ color: "#9CA3AF" }}>
                * Results vary by individual. Measurements verified by certified staff. Photos and data shared with client consent.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
