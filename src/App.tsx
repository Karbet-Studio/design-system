import { useEffect, useState } from "react"

import { Container, Logo, type SurfaceTone } from "@/components/kreyol"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ActionDemos, FormDemos } from "@/docs/components-actions"
import { DisplayDemos, FeedbackDemos } from "@/docs/components-display"
import { NavigationDemos, OverlayDemos } from "@/docs/components-overlays"
import { PageTitle } from "@/docs/demo"
import { Brand, Foundations } from "@/docs/foundations"
import { SitePattern } from "@/docs/patterns"
import { cn } from "@/lib/utils"

const pages = [
  { path: "fondations", label: "Fondations" },
  { path: "marque", label: "Marque" },
  { path: "composants", label: "Composants" },
  { path: "modeles", label: "Modèles" },
]

const groups = [
  { id: "actions", label: "Actions", Demos: ActionDemos },
  { id: "formulaires", label: "Formulaires", Demos: FormDemos },
  { id: "affichage", label: "Affichage", Demos: DisplayDemos },
  { id: "retours", label: "Retours", Demos: FeedbackDemos },
  { id: "navigation", label: "Navigation", Demos: NavigationDemos },
  { id: "fenetres", label: "Fenêtres", Demos: OverlayDemos },
]

const surfaces: SurfaceTone[] = ["papier", "ivoire", "bordeaux", "charbon"]

/** Adresse de la forme #/page?ancre */
function useRoute() {
  const read = () => {
    const [path, anchor] = window.location.hash.replace(/^#\/?/, "").split("?")
    return { path: pages.some((p) => p.path === path) ? path : "fondations", anchor }
  }
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const update = () => setRoute(read())
    window.addEventListener("hashchange", update)
    return () => window.removeEventListener("hashchange", update)
  }, [])
  useEffect(() => {
    // Après le montage : cmdk fait défiler la page vers son premier élément.
    const frame = requestAnimationFrame(() => {
      const target = route.anchor && document.getElementById(route.anchor)
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [route])
  return route
}

function Components() {
  return (
    <div className="grid gap-e4 lg:grid-cols-[11rem_minmax(0,1fr)]">
      <nav aria-label="Familles de composants" className="top-28 flex flex-wrap gap-x-6 gap-y-3 self-start text-sm lg:sticky lg:flex-col">
        {groups.map((group) => (
          <a key={group.id} href={`#/composants?${group.id}`} className="underline-offset-[5px] hover:underline">
            {group.label}
          </a>
        ))}
      </nav>
      <div className="min-w-0">
        <PageTitle intro="Tous les composants shadcn/ui utiles à la maison, réglés sur la marque. Changez de surface en haut de page pour les voir sur ivoire, bordeaux ou charbon.">
          Composants
        </PageTitle>
        {groups.map(({ id, label, Demos }) => (
          <div key={id} id={id} className="scroll-mt-28 pb-e4">
            <h2 className="pb-6 font-heading text-chapeau font-medium text-heading">{label}</h2>
            <Demos />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const { path } = useRoute()
  const [surface, setSurface] = useState<SurfaceTone>("papier")

  // Sur <html>, pour que les fenêtres rendues dans un portail suivent aussi.
  useEffect(() => {
    document.documentElement.dataset.surface = surface
  }, [surface])

  return (
    <TooltipProvider>
      <header className="sticky top-0 z-40 border-b bg-background">
        <Container className="flex flex-wrap items-center gap-x-9 gap-y-3 py-4">
          <a href="#/fondations" className="mr-auto">
            <Logo variant="mot" size={111} />
          </a>
          <nav aria-label="Pages" className="order-last flex w-full justify-between gap-3 overflow-x-auto md:gap-6 text-sm md:order-none md:w-auto">
            {pages.map((page) => (
              <a
                key={page.path}
                href={`#/${page.path}`}
                aria-current={page.path === path ? "page" : undefined}
                className={cn(
                  "border-b border-transparent py-1 hover:border-current",
                  page.path === path && "border-current font-semibold"
                )}
              >
                {page.label}
              </a>
            ))}
          </nav>
          <NativeSelect
            aria-label="Surface"
            className="w-36"
            value={surface}
            onChange={(event) => setSurface(event.target.value as SurfaceTone)}
          >
            {surfaces.map((name) => (
              <NativeSelectOption key={name} value={name}>
                {name[0].toUpperCase() + name.slice(1)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Container>
      </header>
      {path === "modeles" ? (
        <main><SitePattern /></main>
      ) : (
        <Container className="py-18">
          <main>
            {path === "fondations" && <Foundations />}
            {path === "marque" && <Brand />}
            {path === "composants" && <Components />}
          </main>
        </Container>
      )}
      <Toaster />
    </TooltipProvider>
  )
}
