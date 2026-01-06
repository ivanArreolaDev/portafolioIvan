import { useEffect, useState } from "react"

const STORAGE_KEY = "theme" // "light" | "dark"

export function useTheme() {
  const [theme, setTheme] = useState("light")

  // Al cargar
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved === "light" || saved === "dark") {
      setTheme(saved)
      document.documentElement.classList.toggle("dark", saved === "dark")
      return
    }

    // Preferencia del sistema
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setTheme(prefersDark ? "dark" : "light")
    document.documentElement.classList.toggle("dark", prefersDark)
  }, [])

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    localStorage.setItem(STORAGE_KEY, next)
    document.documentElement.classList.toggle("dark", next === "dark")
  }

  return { theme, toggleTheme }
}
