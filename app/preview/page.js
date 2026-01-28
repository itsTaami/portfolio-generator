"use client";

import Link from "next/link";
import { usePortfolio } from "@/context/PortfolioContext";
import { downloadHtml } from "@/lib/exportHtml";
import NavBar from "@/components/portfolio/NavBar";
import HeroSection from "@/components/portfolio/HeroSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ContactSection from "@/components/portfolio/ContactSection";

export default function PreviewPage() {
  const { portfolio } = usePortfolio();

  const handleExport = () => {
    downloadHtml(portfolio);
  };

  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <NavBar />

      {/* Floating Buttons */}
      <div className="fixed top-20 right-4 z-50 flex gap-2">
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium shadow-lg hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Export HTML
        </button>
        <Link
          href="/create"
          className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium shadow-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          Edit Portfolio
        </Link>
        <Link
          href="/"
          className="px-4 py-2 bg-gray-800 text-white rounded-lg font-medium shadow-lg hover:bg-gray-900 transition-colors"
        >
          Home
        </Link>
      </div>

      {/* Portfolio Sections */}
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
