"use client";

import { usePortfolio } from "@/context/PortfolioContext";

const skillCategories = [
  {
    name: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "Angular",
      "Tailwind CSS",
      "Bootstrap",
      "SASS/SCSS",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "Flask",
      "Java",
      "Spring Boot",
      "PHP",
      "Laravel",
      "Ruby on Rails",
      "Go",
      "C#",
      ".NET",
    ],
  },
  {
    name: "Database",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "SQLite",
      "Redis",
      "Firebase",
      "Supabase",
      "Prisma",
      "Mongoose",
    ],
  },
  {
    name: "DevOps & Tools",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Kubernetes",
      "AWS",
      "Azure",
      "Google Cloud",
      "Linux",
      "CI/CD",
      "Jenkins",
      "Nginx",
    ],
  },
  {
    name: "Mobile",
    skills: [
      "React Native",
      "Flutter",
      "Swift",
      "Kotlin",
      "Ionic",
    ],
  },
  {
    name: "Other",
    skills: [
      "REST API",
      "GraphQL",
      "WebSockets",
      "Jest",
      "Cypress",
      "Figma",
      "Agile/Scrum",
    ],
  },
];

export default function SkillsForm() {
  const { portfolio, addSkill, removeSkill } = usePortfolio();

  const isSkillSelected = (skillName) => {
    return portfolio.skills.some((s) => s.name === skillName);
  };

  const toggleSkill = (skillName, categoryName) => {
    if (isSkillSelected(skillName)) {
      const skill = portfolio.skills.find((s) => s.name === skillName);
      if (skill) {
        removeSkill(skill.id);
      }
    } else {
      addSkill({ name: skillName, level: 85, category: categoryName });
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Skills</h2>
      <p className="text-gray-600">
        Select the technologies and tools you work with. Click to select or
        deselect skills.
      </p>

      <div className="text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-lg">
        Selected: {portfolio.skills.length} skill{portfolio.skills.length !== 1 ? "s" : ""}
      </div>

      {/* Skill Categories */}
      <div className="space-y-6">
        {skillCategories.map((category) => (
          <div key={category.name}>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill, category.name)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    isSkillSelected(skill)
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {isSkillSelected(skill) && (
                    <span className="mr-2">✓</span>
                  )}
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Skills Summary */}
      {portfolio.skills.length > 0 && (
        <div className="mt-8 pt-6 border-t">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Your Selected Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {portfolio.skills.map((skill) => (
              <span
                key={skill.id}
                className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                {skill.name}
                <button
                  onClick={() => removeSkill(skill.id)}
                  className="hover:text-red-600"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
