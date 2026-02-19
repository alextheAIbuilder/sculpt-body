"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const reviews = [
  {
    name: "Rachel Thompson",
    rating: 5,
    date: "January 2025",
    treatment: "CoolSculpting",
    text: "After struggling with belly fat for years despite diet and exercise, CoolSculpting at Sculpt Body finally gave me the results I was after. Lost 3 inches in 3 sessions. The staff is incredibly professional and the clinic is pristine. Worth every penny!",
    avatar: "RT",
    verified: true,
  },
  {
    name: "Lisa Nguyen",
    rating: 5,
    date: "December 2024",
    treatment: "EMSculpt",
    text: "I did EMSculpt for my abs and glutes and the results are unreal. My core has never been this strong and defined, even in my athletic years. The treatment itself feels intense but not painful. The team really knows their stuff.",
    avatar: "LN",
    verified: true,
  },
  {
    name: "Stephanie Davis",
    rating: 5,
    date: "November 2024",
    treatment: "RF Skin Tightening",
    text: "Post-pregnancy skin laxity was really bothering me. After 6 sessions of RF tightening, my skin looks noticeably firmer and tighter. Dr. Chen and her team are so knowledgeable and put me at ease from day one.",
    avatar: "SD",
    verified: true,
  },
  {
    name: "Karen Mitchell",
    rating: 5,
    date: "October 2024",
    treatment: "Laser Lipo",
    text: "The laser lipo package was incredible value. I lost 5 inches off my waist over 6 sessions and the team tracked every measurement. No surgery, no downtime, no scars. This is the future of body contouring.",
    avatar: "KM",
    verified: true,
  },
  {
    name: "Diana Patel",
    rating: 5,
    date: "September 2024",
    treatment: "Cellulite Treatment",
    text: "I was skeptical about cellulite treatments but the results speak for themselves. My thighs look so much smoother after 8 sessions. The before/after photos are mind-blowing. Highly recommend the comprehensive package!",
    avatar: "DP",
    verified: true,
  },
  {
    name: "Monica Chen",
    rating: 5,
    date: "August 2024",
    treatment: "EMSculpt + CoolSculpting",
    text: "I did the combination Elite package — CoolSculpting to eliminate fat and EMSculpt to build muscle underneath. The synergy of the two treatments is remarkable. The staff was exceptional throughout my entire program.",
    avatar: "MC",
    verified: true,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < rating ? "#E11D48" : "#E5E7EB"}
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [visible, setVisible] = useState(3);

  return (
    <section id="reviews" className="py-24 px-6" style={{ backgroundColor: "#F9FAFB" }}>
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
            Testimonials
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Sora, sans-serif", color: "#1F2937" }}
          >
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <StarRating rating={5} />
            <span className="text-lg font-bold" style={{ color: "#1F2937" }}>4.9/5</span>
            <span className="text-sm" style={{ color: "#6B7280" }}>from 847 reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.slice(0, visible).map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
              style={{ border: "1px solid #E5E7EB" }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ backgroundColor: "#E11D48", fontFamily: "Sora, sans-serif" }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1F2937" }}>
                      {review.name}
                    </div>
                    <div className="text-xs" style={{ color: "#9CA3AF" }}>{review.date}</div>
                  </div>
                </div>
                {review.verified && (
                  <div
                    className="text-xs px-2 py-1 rounded-full font-medium"
                    style={{ backgroundColor: "#D1FAE5", color: "#059669" }}
                  >
                    ✓ Verified
                  </div>
                )}
              </div>

              <StarRating rating={review.rating} />

              <div
                className="text-xs font-medium mt-2 mb-3 px-2 py-1 rounded-full inline-block"
                style={{ backgroundColor: "#FFF1F2", color: "#E11D48" }}
              >
                {review.treatment}
              </div>

              <p className="text-sm leading-relaxed" style={{ color: "#4B5563", fontFamily: "Inter, sans-serif" }}>
                &ldquo;{review.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>

        {visible < reviews.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisible(reviews.length)}
              className="px-8 py-3 rounded-full font-medium border-2 transition-all duration-200 hover:bg-rose-600 hover:text-white"
              style={{
                borderColor: "#E11D48",
                color: "#E11D48",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Load More Reviews
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
