import { CalendarIcon, LayoutGridIcon, UsersIcon } from "lucide-react"
import { useState } from "react"

import { Logo } from "@/components/kreyol"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DirectionProvider } from "@/components/ui/direction"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { Block } from "./demo"

const here = "#/composants"

export function NavigationDemos() {
  return (
    <>
      <Block id="tabs" title="Tabs" note="Variante line pour les pages, variante pleine pour les outils." className="grid gap-10 md:grid-cols-2">
        {(["line", "default"] as const).map((variant) => (
          <Tabs key={variant} defaultValue="a">
            <TabsList variant={variant}>
              <TabsTrigger value="a">Déjeuner</TabsTrigger>
              <TabsTrigger value="b">Dîner</TabsTrigger>
              <TabsTrigger value="c">Privé</TabsTrigger>
            </TabsList>
            <TabsContent value="a">Horaires du déjeuner à compléter.</TabsContent>
            <TabsContent value="b">Horaires du dîner à compléter.</TabsContent>
            <TabsContent value="c">Sur demande.</TabsContent>
          </Tabs>
        ))}
      </Block>

      <Block id="breadcrumb" title="Breadcrumb, Pagination" className="flex-col gap-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href={here}>La maison</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>Le menu</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Pagination className="justify-start">
          <PaginationContent>
            <PaginationItem><PaginationPrevious href={here} /></PaginationItem>
            <PaginationItem><PaginationLink href={here}>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href={here} isActive>2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationEllipsis /></PaginationItem>
            <PaginationItem><PaginationNext href={here} /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </Block>

      <Block id="navigation-menu" title="Navigation Menu, Menubar">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>La maison</NavigationMenuTrigger>
              <NavigationMenuContent className="w-56">
                <NavigationMenuLink href={here}>Le chef</NavigationMenuLink>
                <NavigationMenuLink href={here}>Les producteurs</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <Menubar>
          {["Service", "Salle"].map((name) => (
            <MenubarMenu key={name}>
              <MenubarTrigger>{name}</MenubarTrigger>
              <MenubarContent><MenubarItem>Ouvrir</MenubarItem><MenubarItem>Clôturer</MenubarItem></MenubarContent>
            </MenubarMenu>
          ))}
        </Menubar>
      </Block>

      <Block id="sidebar" title="Sidebar" note="Pour les outils internes : réservations, salle, équipe.">
        <SidebarProvider className="min-h-0 w-full border">
          <Sidebar collapsible="none" className="h-80">
            <SidebarHeader className="p-4"><Logo variant="mot" size={104} /></SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Service</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {[["Réservations", CalendarIcon], ["Plan de salle", LayoutGridIcon], ["Équipe", UsersIcon]].map(([label, Icon], i) => {
                      const ItemIcon = Icon as typeof CalendarIcon
                      return (
                        <SidebarMenuItem key={label as string}>
                          <SidebarMenuButton isActive={i === 0}><ItemIcon />{label as string}</SidebarMenuButton>
                        </SidebarMenuItem>
                      )
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <div className="hidden p-6 text-sm text-muted-foreground sm:block">Contenu de l’outil</div>
        </SidebarProvider>
      </Block>
    </>
  )
}

export function OverlayDemos() {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(true)
  return (
    <>
      <Block id="dialog" title="Dialog, Alert Dialog">
        <Dialog>
          <DialogTrigger asChild><Button variant="outline">Modifier la réservation</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Modifier la réservation</DialogTitle>
              <DialogDescription>Le nom apparaît sur la table à l’arrivée.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2"><Label htmlFor="dlg-name">Nom</Label><Input id="dlg-name" /></div>
            <DialogFooter>
              <DialogClose asChild><Button variant="ghost">Annuler</Button></DialogClose>
              <DialogClose asChild><Button>Enregistrer</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="destructive">Annuler la réservation</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Annuler cette réservation ?</AlertDialogTitle>
              <AlertDialogDescription>La table redevient libre aussitôt.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Garder la table</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Annuler la réservation</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Block>

      <Block id="sheet" title="Sheet, Drawer">
        <Sheet>
          <SheetTrigger asChild><Button variant="outline">Ouvrir le panneau</Button></SheetTrigger>
          <SheetContent>
            <SheetHeader><SheetTitle>Détail de la table</SheetTitle><SheetDescription>Deux couverts, vendredi à 20:00.</SheetDescription></SheetHeader>
          </SheetContent>
        </Sheet>
        <Drawer>
          <DrawerTrigger asChild><Button variant="outline">Ouvrir le tiroir</Button></DrawerTrigger>
          <DrawerContent>
            <DrawerHeader><DrawerTitle>Choisir un service</DrawerTitle><DrawerDescription>Adapté au téléphone.</DrawerDescription></DrawerHeader>
            <DrawerFooter><DrawerClose asChild><Button>Dîner</Button></DrawerClose></DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Block>

      <Block id="menus" title="Dropdown Menu, Context Menu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="outline">Actions</Button></DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuLabel>Réservation</DropdownMenuLabel>
            <DropdownMenuItem>Modifier</DropdownMenuItem>
            <DropdownMenuCheckboxItem checked={shown} onCheckedChange={setShown}>Rappel la veille</DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Annuler la réservation</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <ContextMenu>
          <ContextMenuTrigger className="flex h-24 w-64 items-center justify-center border border-dashed border-input text-sm">Clic droit sur la table 4</ContextMenuTrigger>
          <ContextMenuContent><ContextMenuItem>Attribuer</ContextMenuItem><ContextMenuItem>Libérer</ContextMenuItem></ContextMenuContent>
        </ContextMenu>
      </Block>

      <Block id="popover" title="Popover, Hover Card, Tooltip">
        <Popover>
          <PopoverTrigger asChild><Button variant="outline">Accès</Button></PopoverTrigger>
          <PopoverContent>Adresse et transports à compléter.</PopoverContent>
        </Popover>
        <HoverCard>
          <HoverCardTrigger asChild><Button variant="link">Le chef</Button></HoverCardTrigger>
          <HoverCardContent>Présentation à compléter avec ses propres mots.</HoverCardContent>
        </HoverCard>
        <Tooltip>
          <TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Calendrier"><CalendarIcon /></Button></TooltipTrigger>
          <TooltipContent>Calendrier</TooltipContent>
        </Tooltip>
      </Block>

      <Block id="command" title="Command" note="En ligne ou dans une fenêtre.">
        <Command className="h-auto max-w-md border">
          <CommandInput placeholder="Rechercher" />
          <CommandList>
            <CommandEmpty>Aucun résultat.</CommandEmpty>
            <CommandGroup heading="Aller à"><CommandItem>Réservations</CommandItem><CommandItem>Plan de salle</CommandItem></CommandGroup>
          </CommandList>
        </Command>
        <Button variant="outline" onClick={() => setOpen(true)}>Ouvrir en fenêtre</Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="Rechercher" />
            <CommandList><CommandEmpty>Aucun résultat.</CommandEmpty><CommandGroup heading="Aller à"><CommandItem onSelect={() => setOpen(false)}>Réservations</CommandItem></CommandGroup></CommandList>
          </Command>
        </CommandDialog>
      </Block>

      <Block id="direction" title="Direction" note="Sens de lecture transmis aux composants Radix.">
        <DirectionProvider dir="rtl">
          <Tabs defaultValue="1" dir="rtl"><TabsList><TabsTrigger value="1">1</TabsTrigger><TabsTrigger value="2">2</TabsTrigger></TabsList></Tabs>
        </DirectionProvider>
      </Block>
    </>
  )
}
