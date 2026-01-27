"use client";

import { usePortfolio } from "@/context/PortfolioContext";

export default function HeroSection() {
  const { portfolio } = usePortfolio();
  const { name, title, bio, image } = portfolio.personal;

  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700 text-white px-6">
      <div className="max-w-4xl mx-auto text-center">
        {image ? (
          <img
            src={image}
            alt={name || "Profile"}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover mx-auto mb-6 border-4 border-white shadow-xl"
          />
        ) : (
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white/20 mx-auto mb-6 flex items-center justify-center">
            <svg
              className="w-16 h-16 text-white/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
        )}

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          {name || "Your Name"}
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-6">
          {title || "Your Professional Title"}
        </p>

        {bio && (
          <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            {bio}
          </p>
        )}

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#skills"
            className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            View Skills
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
