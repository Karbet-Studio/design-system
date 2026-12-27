// Régénère src/components/kreyol/logo-paths.ts depuis les SVG de kreyol-brand/logo.
import { readFileSync, writeFileSync } from "node:fs"

const root = new URL("..", import.meta.url)
const sources = {
  verticale: "logo/master/kreyol-signature-verticale-charbon.svg",
  horizontale: "logo/master/kreyol-signature-horizontale-charbon.svg",
  "horizontale-simple": "logo/master/kreyol-horizontale-sans-signature-charbon.svg",
  compacte: "logo/master/kreyol-compacte-charbon.svg",
  "compacte-petite": "logo/master/kreyol-compacte-petites-tailles-charbon.svg",
  mot: "logo/master/kreyol-wordmark-charbon.svg",
  monogramme: "logo/monogram/kreyol-monogramme-charbon.svg",
  "monogramme-petit": "logo/monogram/kreyol-monogramme-petites-tailles-charbon.svg",
  frise: "logo/motif/kreyol-frise-raccord-bordeaux.svg",
}
const out = Object.entries(sources).map(([name, file]) => {
  const svg = readFileSync(new URL(`kreyol-brand/${file}`, root), "utf8")
  const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(" ")
  const d = [...svg.matchAll(/<path[^>]* d="([^"]+)"/g)].map((m) => m[1]).join("")
  if (!d || !w || !h) throw new Error(`Tracé introuvable : ${file}`)
  return `  ${JSON.stringify(name)}: {\n    width: ${+w},\n    height: ${+h},\n    d: ${JSON.stringify(d)},\n  },`
})
writeFileSync(
  new URL("src/components/kreyol/logo-paths.ts", root),
  `// Fichier généré par scripts/generate-logos.mjs. Ne pas modifier à la main.\nexport const logoPaths = {\n${out.join("\n")}\n} as const\n`
)
