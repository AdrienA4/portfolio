import { Skeleton } from "@/components/ui/skeleton"
import { badges } from "@/lib/badges"

export function ProfileSkeleton() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <div className="flex items-center gap-4">
        <Skeleton className="size-14 shrink-0 rounded-full" />

        <div className="flex flex-col gap-0.5">
          <div className="flex h-5 items-center">
            <Skeleton className="h-4 w-20" />
          </div>

          <div className="flex h-8 items-center gap-1.5">
            <Skeleton className="h-3.5 w-10" />
            <div className="flex items-center gap-1">
              {Object.keys(badges).map((name) => (
                <Skeleton key={name} className="size-8 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>

      {[0, 1].map((index) => (
        <div
          key={index}
          className="flex flex-col gap-4 border-t border-border pt-5"
        >
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}

      <div className="flex items-center justify-between border-t border-border pt-5">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  )
}
