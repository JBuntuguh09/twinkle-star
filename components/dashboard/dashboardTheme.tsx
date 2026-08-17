"use client";

import { createContext, useContext } from "react";

type DashboardThemeContextType = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

export const DashboardThemeContext =
  createContext<DashboardThemeContextType | null>(null);

export function useDashboardTheme() {
  const context = useContext(DashboardThemeContext);

  if (!context) {
    throw new Error("useDashboardTheme must be used inside DashboardLayout");
  }

  return context;
}