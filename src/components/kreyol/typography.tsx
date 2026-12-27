import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

type TextProps<T extends React.ElementType> = React.ComponentProps<T> & {
  /** Rend l'enfant à la place de la balise par défaut, pour garder un plan de titres juste. */
  asChild?: boolean
}

/** Titre d'ouverture, un seul par page. */
function Display({ asChild, className, ...props }: TextProps<"h1">) {
  const Comp = asChild ? Slot.Root : "h1"
  return (
    <Comp
      data-slot="display"
      className={cn(
        "max-w-[11em] font-heading text-affiche font-medium tracking-[-0.01em] text-heading",
        className
      )}
      {...props}
    />
  )
}

function Heading({ asChild, className, ...props }: TextProps<"h2">) {
  const Comp = asChild ? Slot.Root : "h2"
  return (
    <Comp
      data-slot="heading"
      className={cn(
        "max-w-[20em] font-heading text-titre font-medium text-balance text-heading",
        className
      )}
      {...props}
    />
  )
}

function Subheading({ asChild, className, ...props }: TextProps<"h3">) {
  const Comp = asChild ? Slot.Root : "h3"
  return (
    <Comp
      data-slot="subheading"
      className={cn(
        "font-heading text-intertitre font-semibold text-heading",
        className
      )}
      {...props}
    />
  )
}

/** Chapeau : une ou deux phrases en Cormorant. */
function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="lead"
      className={cn(
        "max-w-[24em] font-heading text-chapeau font-medium text-heading",
        className
      )}
      {...props}
    />
  )
}

function Text({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="text"
      className={cn("max-w-[65ch] text-base text-pretty", className)}
      {...props}
    />
  )
}

/** Rubrique de menu en capitales espacées. Réservée à la carte. */
function Rubrique({ asChild, className, ...props }: TextProps<"h3">) {
  const Comp = asChild ? Slot.Root : "h3"
  return (
    <Comp
      data-slot="rubrique"
      className={cn(
        "text-xs font-semibold tracking-rubrique text-rubrique uppercase",
        className
      )}
      {...props}
    />
  )
}

function Quote({
  author,
  className,
  children,
  ...props
}: React.ComponentProps<"figure"> & { author?: React.ReactNode }) {
  return (
    <figure data-slot="quote" className={cn("flex flex-col gap-e3", className)} {...props}>
      <blockquote className="max-w-[18em] font-heading text-titre leading-[1.2] font-medium text-heading italic">
        {children}
      </blockquote>
      {author && <figcaption className="text-base">{author}</figcaption>}
    </figure>
  )
}

export { Display, Heading, Subheading, Lead, Text, Rubrique, Quote }
