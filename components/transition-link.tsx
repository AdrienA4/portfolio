"use client"

import Link, { LinkProps } from "next/link"
import { useRouter } from "next/navigation"
import { ReactNode, MouseEvent } from "react"

interface TransitionLinkProps extends LinkProps {
  children: ReactNode
  className?: string
  id?: string
}

export function TransitionLink({
  href,
  children,
  className,
  id,
  ...props
}: TransitionLinkProps) {
  const router = useRouter()

  const handleTransition = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    const main = document.querySelector("main") || document.body

    // Start exit animation — fade + blur
    main.style.transition = "opacity 0.25s ease, filter 0.25s ease"
    main.style.opacity = "0"
    main.style.filter = "blur(8px)"

    await new Promise((resolve) => setTimeout(resolve, 250))
    router.push(href.toString())
    setTimeout(() => {
      main.style.transition = "none"
      main.style.opacity = "1"
      main.style.filter = "blur(0px)"
    }, 600)
  }

  const handlePrefetch = () => {
    router.prefetch(href.toString())
  }

  return (
    <Link
      href={href}
      onClick={handleTransition}
      onMouseEnter={handlePrefetch}
      className={className}
      id={id}
      {...props}
    >
      {children}
    </Link>
  )
}
