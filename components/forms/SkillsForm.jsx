"use client";

import { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SkillsForm() {
  const { portfolio, addSkill, removeSkill } = usePortfolio();
  const [newSkill, setNewSkill] = useState({ name: "", level: 80 });

  const handleAddSkill = () => {
    if (newSkill.name.trim()) {
      addSkill(newSkill);
      setNewSkill({ name: "", level: 80 });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Skills</h2>
      <p className="text-gray-600">
        Add your technical skills and proficiency levels. These will be
        displayed with progress bars in your portfolio.
      </p>

      {/* Add new skill */}
      <div className="flex gap-4 items-end">
        <div className="flex-1">
          <Input
            label="Skill Name"
            value={newSkill.name}
            onChange={(e) =>
              setNewSkill((prev) => ({ ...prev, name: e.target.value }))
            }
            onKeyPress={handleKeyPress}
            placeholder="e.g., JavaScript, React, Python"
          />
        </div>
        <div className="w-32">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Level: {newSkill.level}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={newSkill.level}
            onChange={(e) =>
              setNewSkill((prev) => ({
                ...prev,
                level: parseInt(e.target.value),
              }))
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <Button onClick={handleAddSkill} disabled={!newSkill.name.trim()}>
          Add
        </Button>
      </div>

      {/* Skills list */}
      <div className="space-y-3">
        {portfolio.skills.length === 0 ? (
          <p className="text-gray-500 text-center py-8 bg-gray-50 rounded-lg">
            No skills added yet. Add your first skill above.
          </p>
        ) : (
          portfolio.skills.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-gray-700">{skill.name}</span>
                  <span className="text-sm text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
              <button
                onClick={() => removeSkill(skill.id)}
                className="text-red-500 hover:text-red-700 p-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
