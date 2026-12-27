import * as React from "react"

import { cn } from "@/lib/utils"

import { logoPaths } from "./logo-paths"

const { width, height, d } = logoPaths.frise
const mask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path d="${d}"/></svg>`
)}")`

/**
 * Frise verticale, ton sur ton, raccordée à l'infini.
 * Une seule par support, le long d'un bord. Jamais en papier peint.
 * Le parent doit être positionné (Surface l'est déjà).
 */
function Frieze({
  side = "right",
  size = 96,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { side?: "left" | "right"; size?: number }) {
  return (
    <div
      data-slot="frieze"
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-y-0 bg-fil",
        side === "right" ? "right-0" : "left-0",
        className
      )}
      style={{
        width: size,
        maskImage: mask,
        maskRepeat: "repeat-y",
        maskSize: `${size}px auto`,
        ...style,
      }}
      {...props}
    />
  )
}

/** Monogramme recadré très grand, ton sur ton. Le parent doit masquer le débordement. */
function MonogramBackdrop({ className, ...props }: React.ComponentProps<"svg">) {
  const k = logoPaths.monogramme
  return (
    <svg
      data-slot="monogram-backdrop"
      aria-hidden
      viewBox={`0 0 ${k.width} ${k.height}`}
      className={cn(
        "pointer-events-none absolute top-[9%] right-[-42vw] h-[88%] fill-fil md:top-[-9%] md:right-[-3vw] md:h-[128%]",
        className
      )}
      {...props}
    >
      <path d={k.d} />
    </svg>
  )
}

export { Frieze, MonogramBackdrop }
