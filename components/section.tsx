export function Section({
  title,
  aside,
  children,
}: {
  title: string
  aside?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4 border-t border-border pt-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-inter text-sm leading-none font-medium tracking-tight">
          {title}
        </h2>
        {aside && (
          <span className="font-mono text-xs text-muted-foreground">
            {aside}
          </span>
        )}
      </div>
      {children}
    </section>
  )
}
