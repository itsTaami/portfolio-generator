"use client";

import { useEffect } from "react";
import ParticlesComponent from "./Particles";
import { PortfolioProvider, usePortfolio } from "@/context/PortfolioContext";

function ThemeWrapper({ children }) {
  const { portfolio } = usePortfolio();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", portfolio.theme || "purple");
  }, [portfolio.theme]);

  return children;
}

export default function ClientLayout({ children }) {
  return (
    <PortfolioProvider>
      <ThemeWrapper>
        <ParticlesComponent />
        {children}
      </ThemeWrapper>
    </PortfolioProvider>
  );
}
