"use client"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import Image from "next/image"
export function MainContextMenu({ children }: { children: React.ReactNode }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="w-full">{children}</ContextMenuTrigger>
      <ContextMenuContent
        className="w-64 overflow-hidden border-none bg-transparent p-0 shadow-none"
        onContextMenu={(e) => e.preventDefault()}
      >
        <ContextMenuItem
          className="p-0 focus:bg-transparent"
          onSelect={(e) => e.preventDefault()}
        >
          <Image
            src="/rimukl4i.gif"
            alt="gif"
            width={500}
            height={500}
            draggable={false}
            className="h-auto w-full rounded-3xl select-none"
          />
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
