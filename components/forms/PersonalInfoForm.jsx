"use client";

import { useState, useEffect } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { fileToBase64 } from "@/lib/utils";
import Input, { TextArea } from "@/components/ui/Input";

const themeOptions = [
  { id: "purple", label: "Purple", color: "#9333ea" },
  { id: "blue", label: "Blue", color: "#2563eb" },
  { id: "green", label: "Green", color: "#16a34a" },
  { id: "orange", label: "Orange", color: "#ea580c" },
  { id: "pink", label: "Pink", color: "#db2777" },
];

export default function PersonalInfoForm() {
  const { portfolio, updatePersonal, updateTheme } = usePortfolio();
  const [formData, setFormData] = useState(portfolio.personal);

  useEffect(() => {
    setFormData(portfolio.personal);
  }, [portfolio.personal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    updatePersonal({ [name]: value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        setFormData((prev) => ({ ...prev, image: base64 }));
        updatePersonal({ image: base64 });
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: null }));
    updatePersonal({ image: null });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Personal Information</h2>
      <p className="text-gray-600">
        Tell us about yourself. This information will appear in the hero section
        of your portfolio.
      </p>

      <div className="space-y-4">
        {/* Profile Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Profile Picture
          </label>
          <div className="flex items-center gap-4">
            {formData.image ? (
              <div className="relative">
                <img
                  src={formData.image}
                  alt="Profile preview"
                  className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                />
                <button
                  onClick={removeImage}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                >
                  &times;
                </button>
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                <svg
                  className="w-10 h-10"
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
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="profile-upload"
              />
              <label
                htmlFor="profile-upload"
                className="inline-flex items-center justify-center px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg font-medium cursor-pointer hover:bg-blue-50 transition-colors"
              >
                Upload Photo
              </label>
            </div>
          </div>
        </div>

        <Input
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
        />

        <Input
          label="Professional Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Full Stack Developer"
        />

        <TextArea
          label="Bio"
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Write a short description about yourself, your experience, and what you're passionate about..."
          rows={5}
        />

        {/* Theme Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Portfolio Theme
          </label>
          <div className="flex flex-wrap gap-3">
            {themeOptions.map((theme) => (
              <button
                key={theme.id}
                onClick={() => updateTheme(theme.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                  portfolio.theme === theme.id
                    ? "border-gray-800 bg-gray-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full"
                  style={{ backgroundColor: theme.color }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {theme.label}
                </span>
                {portfolio.theme === theme.id && (
                  <svg
                    className="w-4 h-4 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
