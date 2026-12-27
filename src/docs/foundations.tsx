import { Frieze, Logo, MonogramBackdrop, Surface, type LogoVariant } from "@/components/kreyol"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { Block, PageTitle } from "./demo"

const palette = [
  { name: "Bordeaux profond", hex: "#481D25", token: "bordeaux", use: "Couleur principale, aplats", share: 45, className: "bg-bordeaux text-ivoire" },
  { name: "Ivoire naturel", hex: "#E9E0D1", token: "ivoire", use: "Fonds clairs", share: 35, className: "bg-ivoire text-charbon" },
  { name: "Charbon", hex: "#292724", token: "charbon", use: "Texte, thème sombre", share: 15, className: "bg-charbon text-ivoire" },
  { name: "Champagne mat", hex: "#C6A477", token: "champagne", use: "Accent sur bordeaux ou charbon", share: 5, className: "bg-champagne text-charbon" },
]

const semantic = [
  ["background", "Fond de la surface"],
  ["card", "Cartes et panneaux"],
  ["primary", "Action principale"],
  ["secondary", "Action discrète"],
  ["muted", "Zones en retrait"],
  ["fil", "Frise et monogramme ton sur ton"],
  ["border", "Filets de séparation"],
  ["input", "Contour des champs"],
  ["destructive", "Suppression, erreur"],
  ["success", "Confirmation"],
  ["warning", "Attention"],
  ["info", "Information"],
]

const scale = [
  ["text-affiche", "Cormorant 500", "font-heading font-medium text-affiche", "Une seule expression"],
  ["text-titre", "Cormorant 500", "font-heading font-medium text-titre", "Une cuisine personnelle"],
  ["text-chapeau", "Cormorant 500", "font-heading font-medium text-chapeau", "Portée par le goût de la transmission"],
  ["text-intertitre", "Cormorant 600", "font-heading font-semibold text-intertitre", "Les héritages se rencontrent"],
  ["text-plat", "Cormorant 500", "font-heading font-medium text-plat", "Intitulé du plat"],
  ["text-base", "Manrope 400", "text-base", "La cuisine est le lieu où les histoires se rencontrent."],
  ["text-sm", "Manrope 400", "text-sm", "Informations pratiques et libellés."],
  ["text-xs", "Manrope 400", "text-xs", "Plancher à 14 px : rien de plus petit à l’écran."],
]

export function Foundations() {
  return (
    <>
      <PageTitle intro="Quatre couleurs, deux polices, des coupes à plat. Les jetons viennent du dossier de marque, et chaque surface les redéfinit pour que les composants restent lisibles partout.">
        Fondations
      </PageTitle>

      <section className="flex flex-col sm:h-96 sm:flex-row" aria-label="Palette de marque">
        {palette.map((color) => (
          <div
            key={color.token}
            style={{ flexGrow: color.share }}
            className={`flex min-w-0 basis-0 flex-col justify-between gap-10 p-6 sm:min-w-44 ${color.className}`}
          >
            <div>
              <h2 className="font-heading text-intertitre font-semibold">{color.name}</h2>
              <p className="mt-1 text-sm">{color.use}</p>
            </div>
            <p className="text-sm">
              {color.hex}
              <br />
              bg-{color.token}
              <br />
              Environ {color.share} %
            </p>
          </div>
        ))}
      </section>

      <div className="pt-e4">
        <Block title="Jetons sémantiques" note="Mêmes noms que shadcn/ui. Changez de surface en haut de page : les valeurs suivent." className="grid grid-cols-2 gap-6 md:grid-cols-3 2xl:grid-cols-4">
          {semantic.map(([token, use]) => (
            <div key={token} className="flex flex-col gap-2">
              <div className="h-20 border" style={{ background: `var(--${token})` }} />
              <div className="text-sm">
                <p className="font-semibold">{token}</p>
                <p className="text-muted-foreground">{use}</p>
              </div>
            </div>
          ))}
        </Block>

        <Block title="Surfaces" note="Posez data-surface, ou le composant Surface. Le champagne n’apparaît que sur bordeaux et charbon." className="grid gap-0 sm:grid-cols-2">
          {(["papier", "ivoire", "bordeaux", "charbon"] as const).map((tone) => (
            <Surface key={tone} tone={tone} className="flex flex-col gap-6 border p-8">
              <Logo variant="mot" size={120} tone="accent" />
              <p className="font-heading text-chapeau font-medium text-heading">{tone[0].toUpperCase() + tone.slice(1)}</p>
              <p className="text-sm text-muted-foreground">Texte secondaire, 4,5 : 1 au minimum.</p>
            </Surface>
          ))}
        </Block>

        <Block title="Typographie" note="Cormorant Garamond pour les titres, les citations et les plats. Manrope pour tout le reste." className="flex-col gap-0">
          {scale.map(([token, spec, className, sample]) => (
            <div key={token} className="flex w-full flex-col gap-2 border-b py-5 first:pt-0 last:border-0">
              <p className={className}>{sample}</p>
              <p className="text-xs text-muted-foreground">
                {token}, {spec}
              </p>
            </div>
          ))}
        </Block>

        <Block title="Espacements" note="Cinq pas doublés : p-e1 à p-e5, gap-e3, py-e5." className="flex-col gap-3">
          {[8, 16, 32, 64, 128].map((px, index) => (
            <div key={px} className="flex items-center gap-4 text-sm">
              <span className="w-8 font-semibold">e{index + 1}</span>
              <span className="h-6 bg-primary" style={{ width: px }} />
              <span className="text-muted-foreground">{px} px</span>
            </div>
          ))}
        </Block>

        <Block title="Forme" note="La matière avant l’ornement." className="max-w-[65ch] flex-col text-base">
          <p>Aucun arrondi, sauf le bouton radio, dont le rond distingue le choix unique de la case à cocher.</p>
          <p>Aucune ombre, aucun dégradé, aucun flou. Un filet ou un changement de surface suffit à séparer.</p>
          <p>Le focus est un trait plein de 2 px, bordeaux sur fond clair, champagne sur fond sombre.</p>
        </Block>
      </div>
    </>
  )
}

const logos: [LogoVariant, number, string, string][] = [
  ["verticale", 200, "Signature principale", "160 px de large"],
  ["horizontale", 300, "Horizontale, avec signature", "240 px de large"],
  ["horizontale-simple", 260, "Horizontale simple", "240 px de large"],
  ["compacte", 140, "Compacte", "80 px de large"],
  ["monogramme", 112, "Monogramme", "16 px de haut"],
  ["mot", 180, "Mot seul", "Navigation du site"],
]

export function Brand() {
  return (
    <>
      <PageTitle intro="Le composant Logo contient les tracés d’origine. Il choisit seul le dessin adapté à la taille demandée, selon les seuils du guide de marque.">
        Marque
      </PageTitle>

      <Block title="Versions" note="Toutes prennent la couleur de leur surface." className="grid gap-px bg-border p-px sm:grid-cols-2 2xl:grid-cols-3">
        {logos.map(([variant, size, name, min]) => (
          <figure key={variant} className="flex h-96 flex-col items-center justify-between bg-background p-6">
            <div className="flex grow items-center">
              <Logo variant={variant} size={size} />
            </div>
            <figcaption className="w-full text-sm">
              <span className="font-semibold">{name}</span>
              <br />
              <span className="text-muted-foreground">{min}</span>
            </figcaption>
          </figure>
        ))}
      </Block>

      <Block title="Petites tailles" note="Sous 64 px de haut, sept lignes deviennent trois rubans. Le croisement reste." className="items-end gap-e3">
        {[112, 64, 48, 32, 16].map((size) => (
          <div key={size} className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
            <Logo variant="monogramme" size={size} />
            {size} px
          </div>
        ))}
      </Block>

      <Block title="Marge de protection" note="La largeur du fût du K sur les quatre côtés, avec la propriété protection.">
        <Logo variant="verticale" size={220} protection className="bg-secondary" />
      </Block>

      <Block title="Les fils" note="Une frise par support, le long d’un bord, ou le monogramme recadré très grand. Jamais les deux, jamais en semis." className="grid gap-6 md:grid-cols-2">
        <Surface tone="ivoire" className="h-[26rem] overflow-hidden p-8">
          <p className="max-w-40 text-sm">Frieze, le long du bord droit</p>
          <Frieze size={104} className="right-8" />
        </Surface>
        <Surface tone="bordeaux" className="h-[26rem] overflow-hidden p-8">
          <MonogramBackdrop className="top-[-30%] right-[-20%] h-[170%] md:top-[-30%] md:right-[-20%] md:h-[170%]" />
          <p className="relative max-w-40 text-sm">MonogramBackdrop, recadré</p>
        </Surface>
      </Block>

      <Block title="À éviter">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Écart</TableHead>
              <TableHead>Ce qui l’empêche ici</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["Champagne sur ivoire", "tone=\"accent\" repasse en bordeaux sur fond clair"],
              ["Sept lignes trop petites", "Le dessin change sous 64 px"],
              ["Nom recomposé avec une police", "Le mot KRÉYOL est livré en tracés"],
              ["Dorure, dégradé, reflet", "npm run check:brand refuse les dégradés"],
              ["Étirer ou incliner", "Une seule dimension à fournir"],
            ].map(([gap, guard]) => (
              <TableRow key={gap}>
                <TableCell className="font-medium whitespace-normal">{gap}</TableCell>
                <TableCell className="whitespace-normal">{guard}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Block>
    </>
  )
}
