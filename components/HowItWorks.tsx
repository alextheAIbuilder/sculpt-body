"use client";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "Meet with our certified body contouring specialist for a personalized assessment of your goals, body composition analysis, and custom treatment plan.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12l-3-3-4 4V5h14v11l-7-2z"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Custom Treatment Plan",
    desc: "We create a personalized protocol combining the most effective treatments for your body type, target areas, and lifestyle for maximum results.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Treatment Sessions",
    desc: "Relax during your treatments in our luxurious clinic. Most sessions take 30-60 minutes with zero downtime — you can return to daily activities immediately.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Track Your Progress",
    desc: "We take precise measurements and photos at every appointment. You'll see your transformation in real data — inches lost, fat percentage, and muscle tone improved.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
      </svg>
    ),
  },
  {
    num: "05",
    title: "Maintain & Enhance",
    desc: "Enjoy your transformed body with our maintenance plans. We'll guide you on lifestyle tips and periodic touch-up sessions to keep your results looking incredible.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 px-6"
      style={{ backgroundColor: "#1F2937" }}
    >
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
            The Process
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            How It Works
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#9CA3AF" }}>
            From consultation to results, we guide you every step of the way.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div
            className="absolute left-8 top-12 bottom-12 w-0.5 hidden lg:block"
            style={{ backgroundColor: "rgba(225,29,72,0.3)" }}
          />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 items-start"
              >
                {/* Number + Icon */}
                <div className="flex-shrink-0 flex flex-col items-center gap-2">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: "#E11D48" }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="text-xs font-bold"
                    style={{ color: "#E11D48", fontFamily: "Sora, sans-serif" }}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <div
                  className="flex-1 rounded-2xl p-6"
                  style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <h3
                    className="text-xl font-bold text-white mb-3"
                    style={{ fontFamily: "Sora, sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ color: "#9CA3AF", fontFamily: "Inter, sans-serif" }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="#consultation"
            className="inline-block px-10 py-4 rounded-full text-white font-bold text-lg transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{ backgroundColor: "#E11D48", fontFamily: "Inter, sans-serif" }}
          >
            Start Your Journey Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
