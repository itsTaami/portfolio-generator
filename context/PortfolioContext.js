"use client";

import { createContext, useContext, useState, useEffect } from "react";

const PortfolioContext = createContext();

const defaultPortfolio = {
  personal: {
    name: "",
    title: "",
    bio: "",
    image: null,
  },
  skills: [],
  projects: [],
  contact: {
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    twitter: "",
  },
  theme: "purple",
};

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("portfolio");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPortfolio(parsed);
      } catch (e) {
        console.error("Failed to load portfolio from storage");
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on change (only after initial load)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("portfolio", JSON.stringify(portfolio));
    }
  }, [portfolio, isLoaded]);

  const updatePersonal = (data) => {
    setPortfolio((prev) => ({
      ...prev,
      personal: { ...prev.personal, ...data },
    }));
  };

  const addSkill = (skill) => {
    setPortfolio((prev) => ({
      ...prev,
      skills: [...prev.skills, { id: Date.now(), ...skill }],
    }));
  };

  const removeSkill = (id) => {
    setPortfolio((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const addProject = (project) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: [...prev.projects, { id: Date.now(), ...project }],
    }));
  };

  const removeProject = (id) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const updateProject = (id, data) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, ...data } : p
      ),
    }));
  };

  const updateContact = (data) => {
    setPortfolio((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...data },
    }));
  };

  const updateTheme = (theme) => {
    setPortfolio((prev) => ({
      ...prev,
      theme,
    }));
  };

  const resetPortfolio = () => {
    setPortfolio(defaultPortfolio);
    localStorage.removeItem("portfolio");
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        isLoaded,
        updatePersonal,
        addSkill,
        removeSkill,
        addProject,
        removeProject,
        updateProject,
        updateContact,
        updateTheme,
        resetPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
