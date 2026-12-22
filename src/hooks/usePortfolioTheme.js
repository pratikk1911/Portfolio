import { useEffect, useState } from "react";

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const theme = savedTheme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    return theme;
  } catch (error) {
    console.error("Could not load the saved portfolio theme.", error);
    document.documentElement.dataset.theme = "dark";
    return "dark";
  }
}

export function usePortfolioTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.error("Could not save the selected portfolio theme.", error);
    }
  }, [theme]);

  const toggleTheme = () => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");

  return { theme, toggleTheme };
}
