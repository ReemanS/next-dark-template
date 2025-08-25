"use client";

import { useContext } from "react";
import { ThemeContext } from "@/contexts/ThemeContext";

/**
 * A custom hook to access the theme context.
 * @example
 * const { theme, toggleTheme } = useTheme();
 * ...
 * return (
 *   <div>
 *     Current theme: {theme}
 *     <button onClick={toggleTheme}>Toggle Theme</button>
 *   </div>
 * );
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
