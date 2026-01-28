"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { Typewriter } from "react-simple-typewriter";

export default function HeroSection() {
  const { portfolio } = usePortfolio();
  const { name, title, bio, image } = portfolio.personal;

  return (
    <section id="hero" className="min-h-[90vh] flex items-center justify-center px-6 pt-16">
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Side - Text */}
        <div className="flex-1 z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-2">
            Hello, My name is{" "}
            <span className="text-white">{name || "Your Name"}</span>
          </h1>
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
            I am{" "}
            <span className="text-white">
              <Typewriter
                words={[title || "Full Stack Developer", "Web Developer", "Software Engineer"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h1>

          {bio && (
            <p className="text-lg text-gray-200 mb-6 max-w-lg">
              {bio}
            </p>
          )}
        </div>

        {/* Right Side - Image with animated border */}
        <div className="flex-1 flex justify-center items-center z-10">
          <div className="relative flex justify-center items-center">
            {/* Animated gradient border */}
            <div
              className="w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full"
              style={{
                background: "conic-gradient(#1e2128, #ffffff, #743ff1, #4801ff)",
                animation: "spin 3s linear infinite"
              }}
            />

            {/* Profile Image */}
            <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden bg-[#4801ff]">
              {image ? (
                <img
                  src={image}
                  alt={name || "Profile"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600">
                  <svg
                    className="w-32 h-32 text-white/60"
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
            </div>
          </div>
        </div>
      </div>

      {/* Add keyframes for rotation */}
      <style jsx global>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}
