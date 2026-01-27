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
};

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("portfolio");
    if (saved) {
      try {
        setPortfolio(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load portfolio from storage");
      }
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("portfolio", JSON.stringify(portfolio));
  }, [portfolio]);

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

  const updateContact = (data) => {
    setPortfolio((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...data },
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
        updatePersonal,
        addSkill,
        removeSkill,
        addProject,
        removeProject,
        updateContact,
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
