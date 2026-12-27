import * as React from "react"

import { cn } from "@/lib/utils"

import { logoPaths } from "./logo-paths"

type LogoVariant =
  | "verticale"
  | "horizontale"
  | "horizontale-simple"
  | "compacte"
  | "mot"
  | "monogramme"

type LogoProps = Omit<React.ComponentProps<"svg">, "width" | "height"> & {
  variant?: LogoVariant
  /** Largeur affichée en pixels. Pour le monogramme, c'est la hauteur. */
  size?: number
  /** `accent` donne le champagne sur bordeaux et charbon, le bordeaux sur fond clair. */
  tone?: "auto" | "accent" | "texte"
  /** Ajoute la marge de protection : la largeur du fût du K, sur les quatre côtés. */
  protection?: boolean
  /** Masque le logo aux lecteurs d'écran quand le nom est déjà écrit à côté. */
  decorative?: boolean
}

const defaultSize: Record<LogoVariant, number> = {
  verticale: 200,
  horizontale: 280,
  "horizontale-simple": 280,
  compacte: 160,
  mot: 120,
  monogramme: 96,
}

/** Applique les tailles minimales du guide (page 8) en changeant de dessin. */
function resolveArtwork(
  variant: LogoVariant,
  size: number
): keyof typeof logoPaths {
  switch (variant) {
    case "verticale":
      if (size >= 160) return "verticale"
      return size >= 80 ? "compacte-petite" : "monogramme-petit"
    case "compacte":
      // Sous 123 px de large, le K de la compacte passe sous ses 64 px de haut.
      if (size >= 123) return "compacte"
      return size >= 80 ? "compacte-petite" : "monogramme-petit"
    case "horizontale":
    case "horizontale-simple":
      return size >= 240 ? variant : "mot"
    case "monogramme":
      return size >= 64 ? "monogramme" : "monogramme-petit"
    case "mot":
      return "mot"
  }
}

const FUT = 213
const tones = {
  auto: "text-heading",
  accent: "text-logo-accent",
  texte: "text-foreground",
}

function Logo({
  variant = "verticale",
  size = defaultSize[variant],
  tone = "auto",
  protection = false,
  decorative = false,
  className,
  ...props
}: LogoProps) {
  const artwork = resolveArtwork(variant, size)
  const { width, height, d } = logoPaths[artwork]
  const scale = variant === "monogramme" ? size / height : size / width
  const margin = protection ? FUT : 0

  return (
    <svg
      data-slot="logo"
      data-artwork={artwork}
      viewBox={`${-margin} ${-margin} ${width + margin * 2} ${height + margin * 2}`}
      width={(width + margin * 2) * scale}
      height={(height + margin * 2) * scale}
      fill="currentColor"
      className={cn("shrink-0", tones[tone], className)}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "KRÉYOL" })}
      {...props}
    >
      <path d={d} />
    </svg>
  )
}

export { Logo, type LogoProps, type LogoVariant }
