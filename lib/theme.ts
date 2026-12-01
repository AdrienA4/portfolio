export const THEME_VALUES = ["system", "light", "dark"] as const

export type ThemeValue = (typeof THEME_VALUES)[number]

export function getThemeValue(theme: string | undefined): ThemeValue {
  return THEME_VALUES.includes(theme as ThemeValue)
    ? (theme as ThemeValue)
    : "system"
}

export function getNextTheme(theme: string | undefined): ThemeValue {
  const activeTheme = getThemeValue(theme)
  const activeIndex = THEME_VALUES.indexOf(activeTheme)

  return THEME_VALUES[(activeIndex + 1) % THEME_VALUES.length]
}

export function setThemeWithViewTransition(
  setTheme: (theme: ThemeValue) => void,
  nextTheme: ThemeValue
) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  if (!document.startViewTransition || prefersReducedMotion) {
    setTheme(nextTheme)
    return
  }

  document.startViewTransition(() => {
    const resolvedTheme =
      nextTheme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : nextTheme

    document.documentElement.classList.toggle("dark", resolvedTheme === "dark")
    setTheme(nextTheme)
  })
}
