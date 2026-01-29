"use client";

import ParticlesComponent from "./Particles";
import { PortfolioProvider } from "@/context/PortfolioContext";

export default function ClientLayout({ children }) {
  return (
    <PortfolioProvider>
      <ParticlesComponent />
      {children}
    </PortfolioProvider>
  );
}
