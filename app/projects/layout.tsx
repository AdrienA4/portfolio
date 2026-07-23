import { SmoothScroll } from "@/components/smooth-scroll"

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SmoothScroll>
      <div>{children}</div>
    </SmoothScroll>
  )
}
