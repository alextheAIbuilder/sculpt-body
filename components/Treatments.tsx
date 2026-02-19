"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const treatments = [
  {
    name: "CoolSculpting",
    icon: "❄️",
    tag: "Most Popular",
    tagColor: "#E11D48",
    description:
      "FDA-cleared fat freezing technology that eliminates stubborn fat cells. Targets abdomen, flanks, thighs, chin & more. Zero downtime.",
    benefits: ["25% fat reduction per session", "No surgery or needles", "Permanent results", "60-min treatment"],
    ideal: "Stubborn fat pockets resistant to diet and exercise",
  },
  {
    name: "Laser Lipo",
    icon: "⚡",
    tag: "High Precision",
    tagColor: "#7C3AED",
    description:
      "Low-level laser technology disrupts fat cell membranes, releasing stored fat for the body to metabolize naturally.",
    benefits: ["30% inch loss average", "Painless & relaxing", "Skin tightening bonus", "40-min sessions"],
    ideal: "All-over inch loss and contouring",
  },
  {
    name: "RF Skin Tightening",
    icon: "🔆",
    tag: "Anti-Aging",
    tagColor: "#D97706",
    description:
      "Radiofrequency energy heats deep skin layers, stimulating collagen production for firmer, tighter skin.",
    benefits: ["40% skin tightening", "Collagen boost", "Lifts & firms", "No recovery time"],
    ideal: "Loose skin after weight loss or aging",
  },
  {
    name: "EMSculpt",
    icon: "💪",
    tag: "Muscle Builder",
    tagColor: "#059669",
    description:
      "Electromagnetic technology induces 20,000 muscle contractions per session — equivalent to 20,000 crunches.",
    benefits: ["19% fat reduction", "16% muscle increase", "Tones & defines", "30-min treatment"],
    ideal: "Toning abs, glutes, arms & legs",
  },
  {
    name: "Cellulite Treatments",
    icon: "✨",
    tag: "Smooth Skin",
    tagColor: "#DB2777",
    description:
      "Combined approach using acoustic wave therapy and RF energy to break up fibrous bands causing cellulite.",
    benefits: ["Smoother skin texture", "Improves circulation", "Long-lasting results", "Series of 6-8"],
    ideal: "Dimpled skin on thighs, buttocks & arms",
  },
];

export default function Treatments() {
  const [active, setActive] = useState(0);

  return (
    <section id="treatments" className="py-24 px-6" style={{ backgroundColor: "#F9FAFB" }}>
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
            Our Treatments
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
          >
            Clinically Proven Solutions
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#6B7280" }}>
            Each treatment is FDA-cleared and delivered by certified specialists for safe, effective results.
          </p>
        </motion.div>

        {/* Tab navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {treatments.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === i ? "text-white shadow-lg scale-105" : "bg-white border hover:border-rose-300"
              }`}
              style={{
                backgroundColor: active === i ? "#E11D48" : undefined,
                borderColor: active === i ? "#E11D48" : "#E5E7EB",
                color: active === i ? "white" : "#1F2937",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {t.icon} {t.name}
            </button>
          ))}
        </div>

        {/* Active treatment card */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-10 shadow-xl"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-5xl">{treatments[active].icon}</span>
              <div>
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-1"
                  style={{ backgroundColor: treatments[active].tagColor }}
                >
                  {treatments[active].tag}
                </div>
                <h3
                  className="text-3xl font-bold"
                  style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
                >
                  {treatments[active].name}
                </h3>
              </div>
            </div>

            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "#6B7280", fontFamily: "Inter, sans-serif" }}
            >
              {treatments[active].description}
            </p>

            <div className="mb-6">
              <p className="text-sm font-semibold mb-2" style={{ color: "#1F2937" }}>
                Ideal for:
              </p>
              <p className="text-sm italic" style={{ color: "#9CA3AF" }}>
                {treatments[active].ideal}
              </p>
            </div>

            <a
              href="#consultation"
              className="inline-block px-6 py-3 rounded-full text-white font-semibold transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: "#E11D48", fontFamily: "Inter, sans-serif" }}
            >
              Book This Treatment
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {treatments[active].benefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-5 text-center"
                style={{ backgroundColor: "#FFF1F2", border: "1px solid #FFE4E6" }}
              >
                <div
                  className="w-8 h-8 rounded-full mx-auto mb-3 flex items-center justify-center"
                  style={{ backgroundColor: "#E11D48" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
                <p className="text-sm font-medium" style={{ color: "#1F2937", fontFamily: "Inter, sans-serif" }}>
                  {benefit}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
