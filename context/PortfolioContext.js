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
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from JSON file on mount
  useEffect(() => {
    fetch("/api/portfolio")
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setPortfolio(data);
        }
      })
      .catch((e) => {
        console.error("Failed to load portfolio from file");
      })
      .finally(() => {
        setIsLoaded(true);
      });
  }, []);

  // Save to JSON file on change (only after initial load)
  useEffect(() => {
    if (isLoaded) {
      fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(portfolio),
      }).catch((e) => {
        console.error("Failed to save portfolio to file");
      });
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

  const resetPortfolio = () => {
    setPortfolio(defaultPortfolio);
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
