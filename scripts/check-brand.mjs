// Vérifie que le système respecte la DA : contrastes WCAG des jetons sur chaque
// surface, puis interdits visuels dans le code (ombres, dégradés, arrondis, dark:).
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const css = readFileSync(join(root, "src/styles/tokens.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
const blocks = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].map(([, sel, body]) => ({
  sel: sel.split(",").map((s) => s.trim()),
  vars: Object.fromEntries([...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()])),
}))
const surfaceVars = (name) =>
  Object.assign({}, ...blocks.filter((b) => b.sel.includes(":root") || b.sel.includes(`[data-surface="${name}"]`)).map((b) => b.vars))
const resolve = (vars, key) => {
  let v = vars[key]
  while (v?.startsWith("var(")) v = vars[v.slice(4, -1)]
  if (!/^#[0-9a-f]{6}$/i.test(v ?? "")) throw new Error(`Jeton ${key} illisible : ${v}`)
  return v
}
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const TEXT = 4.5
const UI = 3
const pairs = [
  ...["background", "card", "popover", "muted"].flatMap((bg) => [
    ["foreground", bg, TEXT],
    ["muted-foreground", bg, TEXT],
    ["heading", bg, TEXT],
  ]),
  ...["background", "card"].flatMap((bg) =>
    ["rubrique", "destructive", "success", "warning", "info"].map((fg) => [fg, bg, TEXT])
  ),
  ["primary-foreground", "primary", TEXT],
  ["primary-foreground", "primary-hover", TEXT],
  ["secondary-foreground", "secondary", TEXT],
  ["accent-foreground", "accent", TEXT],
  ["destructive-foreground", "destructive", TEXT],
  ["sidebar-foreground", "sidebar", TEXT],
  ["sidebar-accent-foreground", "sidebar-accent", TEXT],
  ["primary", "background", UI],
  ["input", "background", UI],
  ["input", "card", UI],
  ["ring", "background", UI],
  ["logo-accent", "background", UI],
]

let failures = 0
for (const surface of ["papier", "ivoire", "charbon", "bordeaux"]) {
  const vars = surfaceVars(surface)
  let worst = Infinity
  for (const [fg, bg, min] of pairs) {
    const ratio = contrast(resolve(vars, `--${fg}`), resolve(vars, `--${bg}`))
    if (min === TEXT) worst = Math.min(worst, ratio)
    if (ratio < min) {
      failures++
      console.error(`✗ ${surface} : ${fg} sur ${bg} = ${ratio.toFixed(2)} (min. ${min})`)
    }
  }
  console.log(`${surface} : ${pairs.length} paires, texte le plus faible ${worst.toFixed(2)} : 1`)
}

const forbidden = [
  [/(?<![\w-])dark:(?=\S)/, "variante dark: (utiliser les jetons)"],
  [/\bbg-(gradient|linear|radial|conic)-|linear-gradient|radial-gradient/, "dégradé"],
  [/\bbackdrop-blur/, "flou"],
  [/(?<![\w-])rounded-(\[(?!inherit)|full)/, "arrondi"],
]
const allowed = { "radio-group.tsx": ["arrondi"] } // le rond distingue le choix unique
for (const dir of ["src/components/ui", "src/components/kreyol", "src/docs"]) {
  for (const file of readdirSync(join(root, dir)).filter((f) => f.endsWith(".tsx"))) {
    readFileSync(join(root, dir, file), "utf8").split("\n").forEach((line, i) => {
      for (const [re, label] of forbidden) {
        if (re.test(line) && !allowed[file]?.includes(label)) {
          failures++
          console.error(`✗ ${dir}/${file}:${i + 1} : ${label}`)
        }
      }
    })
  }
}
if (failures) {
  console.error(`\n${failures} écart(s) à la DA.`)
  process.exit(1)
}
console.log("DA respectée.")
