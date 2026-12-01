import Image from "next/image"
import { SiNextdotjs, SiTypescript } from "react-icons/si"
import { TechLink } from "@/components/ui/tech-link"
import { WeatherTooltip } from "@/components/weather-tooltip"

export function Bio() {
  return (
    <div className="flex flex-col gap-2 text-sm leading-relaxed text-foreground/80">
      <p>
        hey i&apos;m t, a 15 year old currently in{" "}
        <WeatherTooltip>
          <Image
            src="https://flagcdn.com/64x48/ae.png"
            alt=""
            aria-hidden
            width={50}
            height={50}
            unoptimized
            draggable={false}
            className="mr-2 inline-block h-[1em] w-auto translate-x-0.5 rounded-[1px] align-[-0.15em] select-none"
          />
          Ras Al Khaimah
        </WeatherTooltip>
        {", mostly tinkering around with "}
        <TechLink
          name="TypeScript"
          href="https://www.typescriptlang.org"
          icon={SiTypescript}
          color="#3178c6"
          iconClassName="rounded-[3px]"
        />
        {" and "}
        <TechLink
          name="Next.js"
          href="https://nextjs.org"
          icon={SiNextdotjs}
          iconClassName="text-foreground"
        />
      </p>
    </div>
  )
}
