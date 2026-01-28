"use client";

import { usePortfolio } from "@/context/PortfolioContext";

export default function SkillsSection() {
  const { portfolio, isLoaded } = usePortfolio();
  const { skills } = portfolio;

  if (!isLoaded || skills.length === 0) {
    return null;
  }

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {});

  const categoryOrder = ["Frontend", "Backend", "Database", "DevOps & Tools", "Mobile", "Other"];
  const sortedCategories = Object.keys(groupedSkills).sort((a, b) => {
    const indexA = categoryOrder.indexOf(a);
    const indexB = categoryOrder.indexOf(b);
    if (indexA === -1 && indexB === -1) return a.localeCompare(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  return (
    <section id="skills" className="py-20 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
          Skills
        </h2>
        <p className="text-gray-300 text-center mb-12 max-w-2xl mx-auto">
          Technologies and tools I work with
        </p>

        <div className="space-y-8">
          {sortedCategories.map((category) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-4 text-center" style={{ color: "var(--theme-primary-light)" }}>
                {category}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {groupedSkills[category].map((skill) => (
                  <span
                    key={skill.id}
                    className="px-5 py-3 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all text-white font-medium border border-white/20 hover:border-white/40"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
