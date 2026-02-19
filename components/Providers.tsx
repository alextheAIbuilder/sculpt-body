"use client";
import { motion } from "framer-motion";

const providers = [
  {
    name: "Dr. Sarah Chen",
    title: "Medical Director & Body Contouring Specialist",
    credentials: ["MD, FACS", "Board Certified Plastic Surgeon", "15+ Years Experience", "CoolSculpting Elite Certified"],
    initials: "SC",
    color: "#E11D48",
  },
  {
    name: "Jessica Martinez",
    title: "Senior Body Contouring Technician",
    credentials: ["Certified Body Contouring Specialist", "EMSculpt Neo Certified", "RF Therapy Expert", "10+ Years Experience"],
    initials: "JM",
    color: "#7C3AED",
  },
  {
    name: "Dr. Michael Torres",
    title: "Clinical Director",
    credentials: ["PhD, Biomedical Sciences", "Laser Safety Officer", "Clinical Research Lead", "12+ Years Experience"],
    initials: "MT",
    color: "#059669",
  },
  {
    name: "Amanda Wilson",
    title: "Patient Care Coordinator",
    credentials: ["Registered Nurse", "Body Composition Analyst", "Nutrition Counselor Certified", "8+ Years Experience"],
    initials: "AW",
    color: "#D97706",
  },
];

const certifications = [
  "CoolSculpting Elite",
  "EMSculpt Neo",
  "Syneron-Candela",
  "BTL Aesthetics",
  "American Society of Plastic Surgeons",
  "International Society of Aesthetic Plastic Surgery",
];

export default function Providers() {
  return (
    <section id="providers" className="py-24 px-6 bg-white">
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
            Our Team
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
          >
            Expert Providers
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#6B7280" }}>
            Board-certified specialists with combined decades of body contouring expertise.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {providers.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300"
              style={{ border: "1px solid #E5E7EB" }}
            >
              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold"
                style={{ backgroundColor: p.color, fontFamily: "Sora, sans-serif" }}
              >
                {p.initials}
              </div>

              <h3
                className="text-lg font-bold mb-1"
                style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
              >
                {p.name}
              </h3>
              <p
                className="text-xs mb-4"
                style={{ color: "#6B7280", fontFamily: "Inter, sans-serif" }}
              >
                {p.title}
              </p>

              <div className="space-y-2">
                {p.credentials.map((cred) => (
                  <div
                    key={cred}
                    className="flex items-center gap-2 text-left"
                  >
                    <div
                      className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: p.color }}
                    >
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <span className="text-xs" style={{ color: "#374151", fontFamily: "Inter, sans-serif" }}>
                      {cred}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl p-8"
          style={{ backgroundColor: "#1F2937" }}
        >
          <h3
            className="text-xl font-bold text-white text-center mb-8"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Our Certifications & Partnerships
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="px-5 py-2.5 rounded-full text-sm font-medium border"
                style={{
                  borderColor: "rgba(225,29,72,0.5)",
                  color: "#E11D48",
                  backgroundColor: "rgba(225,29,72,0.1)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                ✓ {cert}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
