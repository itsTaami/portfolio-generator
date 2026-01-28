"use client";

import { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { fileToBase64 } from "@/lib/utils";
import Input, { TextArea } from "@/components/ui/Input";

export default function ProjectsForm() {
  const { portfolio, addProject, removeProject, updateProject } = usePortfolio();
  const [editingId, setEditingId] = useState(null);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    image: null,
    link: "",
    github: "",
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        setNewProject((prev) => ({ ...prev, image: base64 }));
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    }
  };

  const handleAddTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!newProject.tags.includes(tagInput.trim())) {
        setNewProject((prev) => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()],
        }));
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setNewProject((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleAddProject = () => {
    if (newProject.title.trim() && newProject.description.trim()) {
      if (editingId) {
        updateProject(editingId, newProject);
        setEditingId(null);
      } else {
        addProject(newProject);
      }
      setNewProject({
        title: "",
        description: "",
        image: null,
        link: "",
        github: "",
        tags: [],
      });
    }
  };

  const handleEditProject = (project) => {
    setEditingId(project.id);
    setNewProject({
      title: project.title,
      description: project.description,
      image: project.image || null,
      link: project.link || "",
      github: project.github || "",
      tags: project.tags || [],
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setNewProject({
      title: "",
      description: "",
      image: null,
      link: "",
      github: "",
      tags: [],
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Projects</h2>
      <p className="text-gray-600">
        Showcase your best work. Add projects with descriptions, images, and
        links.
      </p>

      {/* Add/Edit project form */}
      <div className="bg-gray-50 p-6 rounded-lg space-y-4">
        <h3 className="font-semibold text-gray-700">
          {editingId ? "Edit Project" : "Add New Project"}
        </h3>

        <Input
          label="Project Title"
          value={newProject.title}
          onChange={(e) =>
            setNewProject((prev) => ({ ...prev, title: e.target.value }))
          }
          placeholder="My Awesome Project"
        />

        <TextArea
          label="Description"
          value={newProject.description}
          onChange={(e) =>
            setNewProject((prev) => ({ ...prev, description: e.target.value }))
          }
          placeholder="Describe what this project does, technologies used, etc."
          rows={3}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Live Demo URL"
            value={newProject.link}
            onChange={(e) =>
              setNewProject((prev) => ({ ...prev, link: e.target.value }))
            }
            placeholder="https://myproject.com"
          />

          <Input
            label="GitHub URL"
            value={newProject.github}
            onChange={(e) =>
              setNewProject((prev) => ({ ...prev, github: e.target.value }))
            }
            placeholder="https://github.com/user/repo"
          />
        </div>

        {/* Tags Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags (press Enter to add)
          </label>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            placeholder="React, TypeScript, etc."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {newProject.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {newProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="hover:text-red-600"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Project Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Screenshot
          </label>
          <div className="flex items-center gap-4">
            {newProject.image ? (
              <div className="relative">
                <img
                  src={newProject.image}
                  alt="Project preview"
                  className="w-32 h-20 object-cover rounded border"
                />
                <button
                  onClick={() =>
                    setNewProject((prev) => ({ ...prev, image: null }))
                  }
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                >
                  &times;
                </button>
              </div>
            ) : (
              <div className="w-32 h-20 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-sm">
                No image
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="project-upload"
            />
            <label htmlFor="project-upload">
              <span className="cursor-pointer px-3 py-1.5 text-sm border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                Upload Image
              </span>
            </label>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleAddProject}
            disabled={!newProject.title.trim() || !newProject.description.trim()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {editingId ? "Update Project" : "Add Project"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="px-6 py-2 border border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Projects list */}
      <div className="space-y-4">
        {portfolio.projects.length === 0 ? (
          <p className="text-gray-500 text-center py-8 bg-gray-50 rounded-lg">
            No projects added yet. Add your first project above.
          </p>
        ) : (
          portfolio.projects.map((project) => (
            <div
              key={project.id}
              className={`flex gap-4 p-4 bg-white border rounded-lg shadow-sm ${
                editingId === project.id ? "ring-2 ring-blue-500" : ""
              }`}
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-24 h-16 object-cover rounded"
                />
              )}
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{project.title}</h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {project.description}
                </p>
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 mt-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gray-600 hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
              <div className="flex gap-2 self-start">
                <button
                  onClick={() => handleEditProject(project)}
                  className="text-blue-500 hover:text-blue-700 p-2"
                  title="Edit project"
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
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => removeProject(project.id)}
                  className="text-red-500 hover:text-red-700 p-2"
                  title="Delete project"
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
            </div>
          ))
        )}
      </div>
    </div>
  );
}
