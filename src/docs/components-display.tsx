import { CalendarXIcon, CheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon, UtensilsIcon } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { toast } from "sonner"

import { Photo } from "@/components/kreyol"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { Block } from "./demo"

const covers = [
  { day: "Mar.", midi: 18, soir: 32 },
  { day: "Mer.", midi: 22, soir: 36 },
  { day: "Jeu.", midi: 24, soir: 41 },
  { day: "Ven.", midi: 30, soir: 48 },
  { day: "Sam.", midi: 34, soir: 52 },
]

const status = {
  Confirmée: "success",
  "À confirmer": "warning",
  Annulée: "destructive",
} as const

const bookings: [string, string, number, keyof typeof status][] = [
  ["Client A", "19:30", 2, "Confirmée"],
  ["Client B", "20:00", 4, "À confirmer"],
  ["Client C", "20:30", 6, "Annulée"],
]

export function DisplayDemos() {
  return (
    <>
      <Block id="card" title="Card" note="Un filet, pas d’ombre." className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Menu dégustation</CardTitle>
            <CardDescription>Servi pour l’ensemble de la table.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Sept intitulés, de la mer à la terre, à compléter par le chef.</p>
          </CardContent>
          <CardFooter className="gap-3">
            <Button>Réserver</Button>
            <Button variant="ghost">Voir le détail</Button>
          </CardFooter>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle>Ce soir</CardTitle>
            <CardDescription>Format compact</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-titre font-medium text-heading">12 couverts</p>
            <p className="text-muted-foreground">Donnée d’exemple</p>
          </CardContent>
        </Card>
      </Block>

      <Block id="badge" title="Badge">
        <Badge>Nouveau</Badge>
        <Badge variant="secondary">Déjeuner</Badge>
        <Badge variant="outline">Dîner</Badge>
        <Badge variant="success">Confirmée</Badge>
        <Badge variant="warning">À confirmer</Badge>
        <Badge variant="info">Liste d’attente</Badge>
        <Badge variant="destructive">Annulée</Badge>
      </Block>

      <Block id="avatar" title="Avatar" className="items-center">
        <Avatar size="lg"><AvatarFallback>AB</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>CD</AvatarFallback></Avatar>
        <Avatar size="sm"><AvatarFallback>E</AvatarFallback></Avatar>
        <AvatarGroup>
          {["FG", "HI", "JK"].map((x) => <Avatar key={x}><AvatarFallback>{x}</AvatarFallback></Avatar>)}
        </AvatarGroup>
      </Block>

      <Block id="table" title="Table" note="Des filets horizontaux, l’état toujours écrit.">
        <Table>
          <TableCaption>Réservations d’exemple</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Nom</TableHead><TableHead>Heure</TableHead>
              <TableHead className="text-right">Couverts</TableHead><TableHead>État</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map(([name, time, count, state]) => (
              <TableRow key={name}>
                <TableCell className="font-medium">{name}</TableCell>
                <TableCell>{time}</TableCell>
                <TableCell className="text-right tabular-nums">{count}</TableCell>
                <TableCell><Badge variant={status[state]}>{state}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Block>

      <Block id="item" title="Item">
        <ItemGroup className="max-w-xl">
          <Item variant="outline">
            <ItemMedia variant="icon"><UtensilsIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>Table du comptoir</ItemTitle>
              <ItemDescription>Face à la cuisine, deux couverts.</ItemDescription>
            </ItemContent>
            <ItemActions><Button size="sm" variant="outline">Choisir</Button></ItemActions>
          </Item>
        </ItemGroup>
      </Block>

      <Block id="chart" title="Chart" note="Cinq séries, contrôlées pour le daltonisme sur chaque surface. Ordre fixe, jamais recyclé.">
        <ChartContainer
          className="h-72 w-full"
          config={{ midi: { label: "Déjeuner", color: "var(--chart-1)" }, soir: { label: "Dîner", color: "var(--chart-2)" } }}
        >
          <BarChart data={covers} accessibilityLayer barGap={2}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={10} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="midi" fill="var(--color-midi)" maxBarSize={28} isAnimationActive={false} />
            <Bar dataKey="soir" fill="var(--color-soir)" maxBarSize={28} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
        <p className="text-sm text-muted-foreground">Couverts par service, données d’exemple.</p>
      </Block>

      <Block id="accordion" title="Accordion, Collapsible" className="block space-y-8">
        <Accordion type="single" collapsible defaultValue="a">
          <AccordionItem value="a">
            <AccordionTrigger>Accueillez-vous les enfants ?</AccordionTrigger>
            <AccordionContent>Réponse à compléter par la maison.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Puis-je signaler une allergie ?</AccordionTrigger>
            <AccordionContent>Oui, dans le champ prévu lors de la réservation.</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Collapsible>
          <CollapsibleTrigger asChild><Button variant="link">Afficher les conditions d’annulation</Button></CollapsibleTrigger>
          <CollapsibleContent className="pt-3 text-sm">Conditions à compléter.</CollapsibleContent>
        </Collapsible>
      </Block>

      <Block id="carousel" title="Carousel, Aspect Ratio" note="Un sujet par image.">
        <Carousel className="mx-12 w-[calc(100%-6rem)] max-w-md">
          <CarouselContent>
            {["Le produit brut", "Le geste", "La céramique"].map((subject) => (
              <CarouselItem key={subject}>
                <Photo alt={`Emplacement : ${subject}`} brief={subject} ratio="4 / 3" />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious /><CarouselNext />
        </Carousel>
        <div className="w-48">
          <AspectRatio ratio={1} className="flex items-end bg-secondary p-4 text-sm">1 : 1</AspectRatio>
        </div>
      </Block>

      <Block id="layout" title="Separator, Scroll Area, Resizable">
        <div className="flex h-6 items-center gap-4 text-sm">
          <span>Déjeuner</span><Separator orientation="vertical" /><span>Dîner</span>
        </div>
        <ScrollArea className="h-40 w-56 border">
          <ul className="p-4 text-sm">
            {Array.from({ length: 12 }, (_, i) => <li key={i} className="border-b py-2 last:border-0">Table {i + 1}</li>)}
          </ul>
        </ScrollArea>
        <ResizablePanelGroup orientation="horizontal" className="h-40! max-w-md border text-sm">
          <ResizablePanel defaultSize="50%" className="p-4">Salle</ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="50%" className="p-4">Terrasse</ResizablePanel>
        </ResizablePanelGroup>
      </Block>
    </>
  )
}

export function FeedbackDemos() {
  return (
    <>
      <Block id="alert" title="Alert" className="flex-col">
        <Alert variant="success"><CheckIcon /><AlertTitle>Table réservée</AlertTitle><AlertDescription>La confirmation part par e-mail.</AlertDescription></Alert>
        <Alert variant="info"><InfoIcon /><AlertTitle>La maison est fermée lundi</AlertTitle><AlertDescription>Les demandes sont lues dès mardi.</AlertDescription></Alert>
        <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Il reste une table</AlertTitle><AlertDescription>Elle est gardée dix minutes.</AlertDescription></Alert>
        <Alert variant="destructive"><OctagonXIcon /><AlertTitle>Réservation non enregistrée</AlertTitle><AlertDescription>Vérifiez la connexion, puis réessayez.</AlertDescription></Alert>
      </Block>

      <Block id="sonner" title="Sonner">
        <Button variant="outline" onClick={() => toast.success("Table réservée", { description: "Vendredi à 20:00, deux couverts." })}>Confirmer</Button>
        <Button variant="outline" onClick={() => toast.error("Réservation non enregistrée", { description: "Vérifiez la connexion, puis réessayez." })}>Montrer une erreur</Button>
      </Block>

      <Block id="progress" title="Progress, Spinner, Skeleton" className="grid items-center gap-8 md:grid-cols-3">
        <Progress value={60} aria-label="Étape 3 sur 5" />
        <div className="flex items-center gap-3 text-sm"><Spinner /> Recherche des tables libres</div>
        <div className="flex flex-col gap-2"><Skeleton className="h-6 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /></div>
      </Block>

      <Block id="empty" title="Empty">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon"><CalendarXIcon /></EmptyMedia>
            <EmptyTitle>Aucune réservation ce soir</EmptyTitle>
            <EmptyDescription>Les nouvelles demandes apparaîtront ici.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button>Ajouter une réservation</Button></EmptyContent>
        </Empty>
      </Block>
    </>
  )
}
