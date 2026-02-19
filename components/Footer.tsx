"use client";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#111827" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#E11D48" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: "Sora, sans-serif" }}>
                Sculpt<span style={{ color: "#E11D48" }}>Body</span>
              </span>
            </div>
            <p className="text-sm mb-6" style={{ color: "#9CA3AF" }}>
              Transform your body with advanced contouring treatments delivered by certified specialists.
            </p>
            <div className="flex gap-3">
              {["FB", "IG", "TW", "YT"].map((social) => (
                <div
                  key={social}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#9CA3AF" }}
                >
                  {social}
                </div>
              ))}
            </div>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-semibold text-white mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
              Treatments
            </h4>
            <ul className="space-y-3">
              {["CoolSculpting", "Laser Lipo", "RF Skin Tightening", "EMSculpt", "Cellulite Treatment"].map((t) => (
                <li key={t}>
                  <a
                    href="#treatments"
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "#9CA3AF", fontFamily: "Inter, sans-serif" }}
                  >
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
              Company
            </h4>
            <ul className="space-y-3">
              {["About Us", "Our Team", "Results Gallery", "Blog", "Careers", "Press"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "#9CA3AF", fontFamily: "Inter, sans-serif" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#E11D48" className="mt-0.5 flex-shrink-0">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span className="text-sm" style={{ color: "#9CA3AF" }}>
                  123 Wellness Blvd, Suite 400<br />Beverly Hills, CA 90210
                </span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#E11D48">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <span className="text-sm" style={{ color: "#9CA3AF" }}>(310) 555-0100</span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#E11D48">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span className="text-sm" style={{ color: "#9CA3AF" }}>hello@sculptbody.com</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="text-xs font-semibold text-white mb-2" style={{ fontFamily: "Sora, sans-serif" }}>
                Hours
              </h5>
              <div className="space-y-1">
                <div className="flex justify-between text-xs" style={{ color: "#9CA3AF" }}>
                  <span>Mon – Fri</span><span>9am – 7pm</span>
                </div>
                <div className="flex justify-between text-xs" style={{ color: "#9CA3AF" }}>
                  <span>Saturday</span><span>10am – 5pm</span>
                </div>
                <div className="flex justify-between text-xs" style={{ color: "#9CA3AF" }}>
                  <span>Sunday</span><span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="text-xs" style={{ color: "#6B7280" }}>
            © 2025 Sculpt Body Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "HIPAA Compliance"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs hover:text-white transition-colors"
                style={{ color: "#6B7280" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
