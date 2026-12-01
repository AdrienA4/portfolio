import { ToggleTheme } from "@/components/ui/toggle-theme"

export default function ThemeToggle() {
  return (
    <div className="relative flex min-h-svh w-full items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in oklab, var(--foreground) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      />
      <ToggleTheme />
    </div>
  )
}
