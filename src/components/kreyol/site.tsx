import * as React from "react"
import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

import { Logo } from "./logo"
import { Container, Surface, type SurfaceTone } from "./surface"
import { MonogramBackdrop } from "./threads"
import { Display } from "./typography"

type NavLink = { label: string; href: string }

const linkClass =
  "underline-offset-[5px] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"

/** En-tête du site. Le guide limite la navigation à trois entrées. */
function SiteHeader({
  links,
  home = "/",
  className,
  ...props
}: React.ComponentProps<"header"> & {
  links: [NavLink, NavLink?, NavLink?]
  home?: string
}) {
  const entries = links.filter((link) => link !== undefined)
  return (
    <header
      data-slot="site-header"
      className={cn("relative z-10 flex items-center justify-between gap-6", className)}
      {...props}
    >
      <a href={home} className={linkClass}>
        <Logo variant="mot" size={111} />
      </a>
      <nav aria-label="Navigation principale" className="hidden gap-9 text-sm md:flex">
        {entries.map((link) => (
          <a key={link.href} href={link.href} className={linkClass}>
            {link.label}
          </a>
        ))}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Ouvrir la navigation">
            <MenuIcon />
          </Button>
        </SheetTrigger>
        <SheetContent data-surface="bordeaux" aria-describedby={undefined}>
          <SheetHeader>
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Logo variant="mot" size={111} decorative />
          </SheetHeader>
          <nav aria-label="Navigation principale" className="flex flex-col gap-6 p-6">
            {entries.map((link) => (
              <a key={link.href} href={link.href} className={cn(linkClass, "font-heading text-chapeau font-medium")}>
                {link.label}
              </a>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}

/** Écran d'ouverture : une phrase, le monogramme recadré ton sur ton. */
function Hero({
  title,
  header,
  tone = "bordeaux",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  header?: React.ReactNode
  tone?: SurfaceTone
}) {
  return (
    <Surface tone={tone} asChild>
      <section
        data-slot="hero"
        className={cn("h-[min(100svh,900px)] min-h-[560px] overflow-hidden", className)}
        {...props}
      >
        <MonogramBackdrop />
        <Container className="relative flex h-full flex-col justify-between pt-8 pb-14">
          <div>{header}</div>
          <div className="flex flex-col items-start gap-e3">
            <Display>{title}</Display>
            {children}
          </div>
        </Container>
      </section>
    </Surface>
  )
}

function SiteFooter({
  legal,
  tone = "charbon",
  className,
  children,
  ...props
}: React.ComponentProps<"footer"> & { legal?: React.ReactNode; tone?: SurfaceTone }) {
  return (
    <Surface tone={tone} asChild>
      <footer data-slot="site-footer" className={cn("py-e4", className)} {...props}>
        <Container className="flex flex-col gap-e4">
          <div className="flex flex-col justify-between gap-e3 md:flex-row md:items-start">
            <Logo variant="verticale" size={168} tone="accent" />
            {children}
          </div>
          {legal && <div className="border-t pt-6 text-sm text-muted-foreground">{legal}</div>}
        </Container>
      </footer>
    </Surface>
  )
}

/** Horaires, adresse, téléphone : libellé à gauche, valeur à droite, un filet entre deux. */
function PracticalInfo({
  items,
  className,
  ...props
}: React.ComponentProps<"dl"> & {
  items: { label: React.ReactNode; value: React.ReactNode }[]
}) {
  return (
    <dl data-slot="practical-info" className={cn("w-full max-w-md text-sm", className)} {...props}>
      {items.map((item, index) => (
        <div key={index} className="flex justify-between gap-6 border-b py-3.5 first:border-t">
          <dt className="font-semibold">{item.label}</dt>
          <dd className="text-right">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export { SiteHeader, Hero, SiteFooter, PracticalInfo, type NavLink }
