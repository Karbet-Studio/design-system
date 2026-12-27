# KRÉYOL, design system

La direction artistique de `kreyol-brand/`, traduite pour React 19, Tailwind CSS 4 et shadcn/ui (Radix).

## Démarrer

Node 22.12 ou plus récent (`nvm use 24`).

```bash
npm install
npm run dev
```

La vitrine compte quatre pages : Fondations, Marque, Composants, Modèles. Le sélecteur en haut de page montre chaque composant sur les quatre surfaces.

| Commande | Rôle |
|---|---|
| `npm run build` | Types, puis build de la vitrine |
| `npm run lint` | Oxlint |
| `npm run check:brand` | Contrastes WCAG des jetons et interdits de la DA |
| `npm run logos` | Régénère les tracés depuis `kreyol-brand/logo` |

## Organisation

| Dossier | Contenu |
|---|---|
| `src/styles/tokens.css` | Couleurs de marque et jetons sémantiques, par surface |
| `src/styles/theme.css` | Pont vers Tailwind : tailles, espacements, arrondis et ombres à zéro |
| `src/styles/fonts.css` | Cormorant Garamond et Manrope, sous-ensembles WOFF2 |
| `src/components/ui/` | 55 composants shadcn/ui réglés sur la marque |
| `src/components/kreyol/` | Composants propres à la marque |
| `src/lib/utils.ts` | `cn`, configuré pour l'échelle typographique |
| `src/docs/` | La vitrine |

## Utiliser dans un autre projet

Dans un projet Vite et shadcn/ui en Tailwind 4, avec l'alias `@/` :

1. Copier `src/styles`, `src/assets/fonts`, `src/lib/utils.ts`, `src/hooks`, `src/components/ui` et `src/components/kreyol`.
2. Reprendre `src/index.css` à la place des variables générées par shadcn. Si elles restent, elles prennent le dessus sur les jetons KRÉYOL.
3. Installer les `dependencies` de `package.json`.
4. Entourer l'application de `TooltipProvider` et poser un `Toaster`.

```tsx
import { Hero, Logo, Surface } from "@/components/kreyol"
import { Button } from "@/components/ui/button"

<Surface tone="bordeaux" className="p-e4">
  <Logo variant="verticale" tone="accent" />
  <Button variant="champagne">Réserver une table</Button>
</Surface>
```

## Surfaces

`papier` (par défaut), `ivoire`, `bordeaux` et `charbon`. Une surface redéfinit tous les jetons pour son contenu, à n'importe quel niveau d'imbrication. La classe `.dark` équivaut à `charbon`.

Les dialogues, menus et infobulles sont rendus dans un portail, à la racine de la page : ils suivent la surface posée sur `<html>`, pas celle de leur déclencheur. Pour en changer, poser `data-surface` sur leur `Content`.

## Règles

- Champagne uniquement sur bordeaux ou charbon. `text-rubrique` et `tone="accent"` choisissent la bonne couleur ; `variant="champagne"` du bouton reste à placer à la main sur ces surfaces.
- Aucun arrondi (sauf le bouton radio), aucune ombre, aucun dégradé, aucun flou.
- Rien sous 14 px : `text-xs` vaut 14 px, `text-sm` 15 px.
- Une seule frise par support, ou le monogramme recadré, jamais les deux.
- Capitales espacées (`Rubrique`) réservées aux rubriques de la carte.
- Textes alignés à gauche. Seuls la carte et les logos sont centrés.
- Un composant ajouté par `npx shadcn add` arrive avec le style d'origine : retirer ses classes `dark:`, importer `cn` depuis `@/lib/utils`, puis lancer `npm run check:brand`.

## Ce qui prolonge le guide

Le guide ne définit que quatre couleurs. Ont été ajoutés pour l'écran, et restent à valider : les tons intermédiaires (`papier`, `sable`, fils, survols), les couleurs d'état, le brun des rubriques sur fond clair et les cinq couleurs de graphiques.

Coordonnées, horaires, plats, prix, allergènes, photographies et citation sont des emplacements à compléter.
