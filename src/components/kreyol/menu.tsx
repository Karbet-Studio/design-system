import * as React from "react"

import { cn } from "@/lib/utils"

import { Rubrique } from "./typography"

/** Carte ou menu dégustation. Avec les logos, le seul endroit où la marque centre ses textes. */
function Menu({
  title,
  note,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"article">, "title"> & {
  title: React.ReactNode
  note?: React.ReactNode
}) {
  return (
    <article
      data-slot="menu"
      className={cn(
        "mx-auto flex w-full max-w-xl flex-col gap-e4 border bg-card px-6 py-e4 text-center text-card-foreground md:px-e4",
        className
      )}
      {...props}
    >
      <h2 className="font-heading text-titre font-medium text-heading">{title}</h2>
      {children}
      {note && <p className="text-sm text-muted-foreground">{note}</p>}
    </article>
  )
}

function MenuSection({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: React.ReactNode }) {
  return (
    <section data-slot="menu-section" className={cn("flex flex-col gap-5", className)} {...props}>
      <Rubrique>{title}</Rubrique>
      <ul className="flex flex-col gap-6">{children}</ul>
    </section>
  )
}

function Dish({
  name,
  description,
  price,
  allergens,
  className,
  ...props
}: Omit<React.ComponentProps<"li">, "children"> & {
  name: React.ReactNode
  description?: React.ReactNode
  price?: React.ReactNode
  /** Liste affichée en toutes lettres : jamais un pictogramme seul. */
  allergens?: string[]
}) {
  return (
    <li data-slot="dish" className={cn("flex flex-col gap-1", className)} {...props}>
      <span className="font-heading text-plat font-medium">{name}</span>
      {description && <span className="text-sm text-muted-foreground">{description}</span>}
      {price && <span className="text-sm font-medium">{price}</span>}
      {!!allergens?.length && (
        <span className="text-xs text-muted-foreground">
          Allergènes : {allergens.join(", ")}
        </span>
      )}
    </li>
  )
}

export { Menu, MenuSection, Dish }
