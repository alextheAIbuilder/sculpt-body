"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const areas = ["Abdomen", "Flanks/Love Handles", "Thighs", "Arms", "Glutes", "Chin/Neck", "Back", "Full Body"];
const treatments = ["Not sure (recommend me)", "CoolSculpting", "Laser Lipo", "RF Skin Tightening", "EMSculpt", "Cellulite Treatment"];

export default function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "",
    timeline: "",
    message: "",
  });

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="consultation" className="py-24 px-6" style={{ backgroundColor: "#1F2937" }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center"
            style={{ backgroundColor: "#E11D48" }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </motion.div>
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
            You&apos;re on Your Way!
          </h2>
          <p className="text-lg" style={{ color: "#9CA3AF" }}>
            We&apos;ll contact you within 24 hours to schedule your free consultation. Get ready to sculpt your confidence!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="consultation" className="py-24 px-6" style={{ backgroundColor: "#1F2937" }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="text-sm font-semibold uppercase tracking-widest mb-4 block"
            style={{ color: "#E11D48", fontFamily: "Inter, sans-serif" }}
          >
            Book Now
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Free Consultation
          </h2>
          <p className="text-lg" style={{ color: "#9CA3AF" }}>
            Zero obligation. Our specialists will create a personalized plan just for you.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="rounded-3xl p-8 space-y-6"
          style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#D1D5DB" }}>
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Smith"
                className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 outline-none transition-all"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  fontFamily: "Inter, sans-serif",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#E11D48")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#D1D5DB" }}>
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@example.com"
                className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 outline-none transition-all"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  fontFamily: "Inter, sans-serif",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#E11D48")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#D1D5DB" }}>
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="(555) 000-0000"
                className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 outline-none transition-all"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  fontFamily: "Inter, sans-serif",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#E11D48")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
              />
            </div>

            {/* Treatment interest */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#D1D5DB" }}>
                Treatment Interest
              </label>
              <select
                value={form.treatment}
                onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-white outline-none transition-all"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  fontFamily: "Inter, sans-serif",
                  color: form.treatment ? "white" : "#6B7280",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#E11D48")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
              >
                <option value="" style={{ color: "#1F2937" }}>Select treatment</option>
                {treatments.map((t) => (
                  <option key={t} value={t} style={{ color: "#1F2937" }}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Target areas */}
          <div>
            <label className="block text-sm font-medium mb-3" style={{ color: "#D1D5DB" }}>
              Target Areas (select all that apply)
            </label>
            <div className="flex flex-wrap gap-2">
              {areas.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => toggleArea(area)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                  style={{
                    backgroundColor: selectedAreas.includes(area) ? "#E11D48" : "rgba(255,255,255,0.08)",
                    color: selectedAreas.includes(area) ? "white" : "#D1D5DB",
                    border: selectedAreas.includes(area) ? "1px solid #E11D48" : "1px solid rgba(255,255,255,0.15)",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "#D1D5DB" }}>
              When are you looking to start?
            </label>
            <div className="grid grid-cols-3 gap-3">
              {["ASAP", "1-3 months", "3-6 months"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm({ ...form, timeline: t })}
                  className="py-2.5 rounded-xl text-sm font-medium transition-all"
                  style={{
                    backgroundColor: form.timeline === t ? "#E11D48" : "rgba(255,255,255,0.08)",
                    color: form.timeline === t ? "white" : "#D1D5DB",
                    border: form.timeline === t ? "1px solid #E11D48" : "1px solid rgba(255,255,255,0.15)",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "#D1D5DB" }}>
              Additional notes
            </label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={3}
              placeholder="Tell us about your goals or any questions you have..."
              className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 outline-none transition-all resize-none"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                fontFamily: "Inter, sans-serif",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#E11D48")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-full text-white font-bold text-lg transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
            style={{ backgroundColor: "#E11D48", fontFamily: "Inter, sans-serif" }}
          >
            Book My Free Consultation →
          </button>

          <p className="text-xs text-center" style={{ color: "#6B7280" }}>
            No obligation • Zero commitment • Your data is safe with us
          </p>
        </motion.form>
      </div>
    </section>
  );
}
