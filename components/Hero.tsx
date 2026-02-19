"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1F2937 0%, #111827 60%, #1F2937 100%)" }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: "#E11D48" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: "#E11D48" }}
        />
        {/* Grid lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Sculpted body silhouette SVG */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-end opacity-20 md:opacity-30">
        <svg
          viewBox="0 0 400 700"
          className="h-full max-h-screen"
          style={{ filter: "drop-shadow(0 0 40px #E11D48)" }}
        >
          {/* Simplified body silhouette */}
          <ellipse cx="200" cy="100" rx="55" ry="65" fill="#E11D48" opacity="0.8" />
          <path
            d="M145 155 C130 200 120 260 125 320 L145 320 C140 270 145 220 155 190 L200 220 L245 190 C255 220 260 270 255 320 L275 320 C280 260 270 200 255 155 C235 175 215 185 200 185 C185 185 165 175 145 155Z"
            fill="white"
            opacity="0.9"
          />
          <path
            d="M125 320 C115 400 110 460 120 520 L160 520 C150 470 148 410 150 360 L250 360 C252 410 250 470 240 520 L280 520 C290 460 285 400 275 320 Z"
            fill="white"
            opacity="0.9"
          />
          <path
            d="M160 520 C158 580 155 630 160 670 L195 670 L195 520 Z"
            fill="white"
            opacity="0.9"
          />
          <path
            d="M240 520 C242 580 245 630 240 670 L205 670 L205 520 Z"
            fill="white"
            opacity="0.9"
          />
          {/* Measurement lines */}
          <line x1="80" y1="260" x2="320" y2="260" stroke="#E11D48" strokeWidth="1" strokeDasharray="5,5" opacity="0.6" />
          <line x1="80" y1="340" x2="320" y2="340" stroke="#E11D48" strokeWidth="1" strokeDasharray="5,5" opacity="0.6" />
          <text x="30" y="264" fill="#E11D48" fontSize="12" opacity="0.8">32"</text>
          <text x="330" y="264" fill="#E11D48" fontSize="12" opacity="0.8">→</text>
          <text x="30" y="344" fill="#E11D48" fontSize="12" opacity="0.8">36"</text>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 border"
            style={{ borderColor: "#E11D48", color: "#E11D48", backgroundColor: "rgba(225,29,72,0.1)" }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#E11D48" }} />
            FDA-Cleared Technology
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ fontFamily: "Sora, sans-serif", color: "white" }}
          >
            Sculpt Your{" "}
            <span style={{ color: "#E11D48" }}>Confidence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif", color: "#D1D5DB" }}
          >
            Advanced body contouring treatments tailored to your goals. 
            Non-invasive, clinically proven, and delivered by certified specialists.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#consultation"
              className="px-8 py-4 rounded-full text-white font-semibold text-lg transition-all duration-200 hover:opacity-90 hover:scale-105 text-center"
              style={{ backgroundColor: "#E11D48", fontFamily: "Inter, sans-serif" }}
            >
              Book Free Consultation
            </a>
            <a
              href="#results"
              className="px-8 py-4 rounded-full font-semibold text-lg border-2 text-white hover:bg-white transition-all duration-200 text-center"
              style={{ borderColor: "white", fontFamily: "Inter, sans-serif" }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = "#1F2937"; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = "white"; }}
            >
              See Results →
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 grid grid-cols-3 gap-6"
          >
            {[
              { value: "5,000+", label: "Treatments Done" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "12+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-2xl font-bold"
                  style={{ fontFamily: "Sora, sans-serif", color: "#E11D48" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs mt-1" style={{ color: "#9CA3AF" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right side card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="hidden md:block"
        >
          <div
            className="rounded-2xl p-8 border"
            style={{ backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }}
          >
            <h3
              className="text-xl font-semibold text-white mb-6"
              style={{ fontFamily: "Sora, sans-serif" }}
            >
              Quick Results Overview
            </h3>
            <div className="space-y-4">
              {[
                { treatment: "CoolSculpting", reduction: "25%", time: "1-3 sessions" },
                { treatment: "Laser Lipo", reduction: "30%", time: "4-6 sessions" },
                { treatment: "EMSculpt", reduction: "19%", time: "4 sessions" },
                { treatment: "RF Tightening", reduction: "40%", time: "6-8 sessions" },
              ].map((item) => (
                <div key={item.treatment} className="flex items-center justify-between py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                  <div>
                    <div className="text-sm font-medium text-white" style={{ fontFamily: "Inter, sans-serif" }}>{item.treatment}</div>
                    <div className="text-xs" style={{ color: "#9CA3AF" }}>{item.time}</div>
                  </div>
                  <div
                    className="text-lg font-bold"
                    style={{ color: "#E11D48", fontFamily: "Sora, sans-serif" }}
                  >
                    -{item.reduction}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs mt-4" style={{ color: "#9CA3AF" }}>
              *Average fat reduction percentages based on clinical studies
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs" style={{ color: "#9CA3AF" }}>Scroll to explore</span>
        <div className="w-6 h-10 border-2 rounded-full flex items-start justify-center p-1" style={{ borderColor: "rgba(255,255,255,0.3)" }}>
          <div className="w-1 h-3 rounded-full" style={{ backgroundColor: "#E11D48" }} />
        </div>
      </motion.div>
    </section>
  );
}
