import { createCn } from "cn/config"

/**
 * `cn` configuré pour l'échelle KRÉYOL. Sans cela, `text-titre` ou `text-plat`
 * seraient pris pour des couleurs et supprimés à la fusion des classes.
 */
export const cn = createCn({
  extend: {
    theme: { spacing: ["e1", "e2", "e3", "e4", "e5"] },
    classGroups: {
      "font-size": [
        { text: ["plat", "intertitre", "chapeau", "titre", "affiche"] },
      ],
    },
  },
})
