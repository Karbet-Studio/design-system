import { toast } from "sonner"

import {
  Container,
  Dish,
  Frieze,
  Heading,
  Hero,
  Lead,
  Menu,
  MenuSection,
  Photo,
  PracticalInfo,
  Quote,
  ReservationForm,
  Section,
  SiteFooter,
  SiteHeader,
  Surface,
  Text,
} from "@/components/kreyol"
import { Button } from "@/components/ui/button"

const toSection = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

/** Le site de la maison, assemblé uniquement avec les composants du système. */
export function SitePattern() {
  return (
    <div>
      <Hero
        title="Le lieu où les histoires se rencontrent"
        header={
          <SiteHeader
            home="#/modeles"
            links={[
              { label: "La maison", href: "#/modeles?maison" },
              { label: "Le menu", href: "#/modeles?menu" },
              { label: "Réserver", href: "#/modeles?reserver" },
            ]}
          />
        }
      >
        <Button variant="champagne" size="lg" onClick={toSection("reserver")}>
          Réserver une table
        </Button>
      </Hero>

      <Surface tone="ivoire" asChild>
        <Section id="maison">
          <Container className="grid items-end gap-[7vw] md:grid-cols-[5fr_6fr]">
            <Photo alt="Emplacement de photographie culinaire" brief="Photographie culinaire à fournir" />
            <div className="flex flex-col items-start gap-e3">
              <Lead>
                KRÉYOL est une maison gastronomique où les héritages se rencontrent dans l’assiette. Une cuisine
                personnelle, contemporaine et généreuse, portée par le goût de la transmission et du partage.
              </Lead>
              <Button variant="outline" size="lg" onClick={toSection("menu")}>
                Voir le menu
              </Button>
            </div>
          </Container>
        </Section>
      </Surface>

      <Section id="menu" className="relative overflow-hidden">
        <Frieze size={120} className="hidden lg:block" />
        <Container>
          <Menu title="Menu dégustation" note="Prix et allergènes à compléter.">
            {[
              ["Pour commencer", 2],
              ["La mer", 2],
              ["La terre", 1],
              ["Pour finir", 2],
            ].map(([title, count]) => (
              <MenuSection key={title} title={title}>
                {Array.from({ length: Number(count) }, (_, index) => (
                  <Dish key={index} name="Intitulé du plat" description="produit, garniture, sauce" />
                ))}
              </MenuSection>
            ))}
          </Menu>
        </Container>
      </Section>

      <Surface tone="ivoire" asChild>
        <Section>
          <Container>
            <Quote author="Nom du chef">Citation du chef, à compléter avec ses propres mots.</Quote>
          </Container>
        </Section>
      </Surface>

      <Section id="reserver">
        <Container className="grid gap-e4 lg:grid-cols-2">
          <div className="flex flex-col gap-e3">
            <Heading>Réserver une table</Heading>
            <Text>Pour une table plus grande ou une occasion particulière, appelez la maison.</Text>
            <PracticalInfo
              items={[
                { label: "Déjeuner", value: "Horaires à compléter" },
                { label: "Dîner", value: "Horaires à compléter" },
                { label: "Adresse", value: "À compléter" },
                { label: "Téléphone", value: "À compléter" },
              ]}
            />
          </div>
          <ReservationForm
            times={["19:00", "19:30", "20:00", "20:30", "21:00"]}
            closedDays={[0, 1]}
            onReserve={(reservation) => {
              toast.success("Demande de réservation prête", {
                description: `${reservation.date.toLocaleDateString("fr-FR", { day: "numeric", month: "long" })} à ${reservation.time}. Démonstration : rien n’est envoyé.`,
              })
            }}
          />
        </Container>
      </Section>

      <SiteFooter legal="Mentions légales à compléter.">
        <PracticalInfo
          items={[
            { label: "Adresse", value: "À compléter" },
            { label: "Téléphone", value: "À compléter" },
          ]}
        />
      </SiteFooter>
    </div>
  )
}
