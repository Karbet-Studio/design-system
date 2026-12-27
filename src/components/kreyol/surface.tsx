import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

type SurfaceTone = "papier" | "ivoire" | "bordeaux" | "charbon"

/**
 * Pose un fond de marque et redéfinit tous les jetons pour ce qu'il contient.
 * Les fenêtres rendues dans un portail (dialogues, menus) gardent le thème de la page.
 */
function Surface({
  tone = "ivoire",
  asChild = false,
  className,
  ...props
}: React.ComponentProps<"div"> & { tone?: SurfaceTone; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="surface"
      data-surface={tone}
      className={cn("relative", className)}
      {...props}
    />
  )
}

/** Marges latérales de 5 % de la largeur, comme sur le site. */
function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full max-w-[1440px] px-[max(20px,5vw)]", className)}
      {...props}
    />
  )
}

/** Une idée par écran : 128 px de respiration, 72 px sur mobile. */
function Section({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="section"
      className={cn("py-18 md:py-e5", className)}
      {...props}
    />
  )
}

export { Surface, Container, Section, type SurfaceTone }
