import { BoldIcon, CalendarIcon, CheckIcon, ChevronRightIcon, ItalicIcon, MailIcon, MoreHorizontalIcon, PlusIcon, SearchIcon, UnderlineIcon } from "lucide-react"
import { useState } from "react"
import { fr } from "react-day-picker/locale"

import { Surface } from "@/components/kreyol"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { Block } from "./demo"

const tables = ["Salle", "Comptoir", "Terrasse", "Salon privé"]

export function ActionDemos() {
  return (
    <>
      <Block id="button" title="Button" note="Une seule action principale par écran. Le libellé dit ce qui se passe.">
        <div className="flex w-full flex-wrap items-center gap-4">
          <Button>Réserver une table</Button>
          <Button variant="outline">Voir le menu</Button>
          <Button variant="secondary">Modifier</Button>
          <Button variant="ghost">Annuler</Button>
          <Button variant="destructive">Supprimer</Button>
          <Button variant="link">La maison</Button>
        </div>
        <div className="flex w-full flex-wrap items-center gap-4">
          <Button size="lg">Grand</Button>
          <Button>Normal</Button>
          <Button size="sm">Petit</Button>
          <Button size="xs">Très petit</Button>
          <Button size="icon" aria-label="Ajouter"><PlusIcon /></Button>
          <Button disabled>Indisponible</Button>
          <Button disabled><Spinner /> Envoi</Button>
        </div>
        <Surface tone="bordeaux" className="flex w-full flex-wrap items-center gap-4 p-8">
          <Button variant="champagne">Réserver une table</Button>
          <Button>Voir le menu</Button>
          <Button variant="outline">La maison</Button>
          <p className="text-sm text-muted-foreground">La variante champagne est réservée aux surfaces bordeaux et charbon.</p>
        </Surface>
      </Block>

      <Block id="button-group" title="Button Group">
        <ButtonGroup>
          <Button variant="outline">Jour</Button>
          <Button variant="outline">Semaine</Button>
          <Button variant="outline">Mois</Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button>Confirmer</Button>
          <Button size="icon" aria-label="Autres actions"><MoreHorizontalIcon /></Button>
        </ButtonGroup>
      </Block>

      <Block id="toggle" title="Toggle, Toggle Group">
        <Toggle variant="outline" aria-label="Italique"><ItalicIcon /></Toggle>
        <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Gras"><BoldIcon /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italique"><ItalicIcon /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Souligné"><UnderlineIcon /></ToggleGroupItem>
        </ToggleGroup>
      </Block>

      <Block id="kbd" title="Kbd">
        <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
        <span className="text-sm text-muted-foreground">Ouvrir la recherche</span>
      </Block>
    </>
  )
}

export function FormDemos() {
  const [date, setDate] = useState<Date | undefined>(() => new Date())
  const [guests, setGuests] = useState([4])
  return (
    <>
      <Block id="field" title="Field, Input, Textarea" note="Le libellé reste visible. L’erreur dit comment corriger." className="block">
        <FieldGroup className="max-w-lg">
          <Field>
            <FieldLabel htmlFor="d-name">Nom</FieldLabel>
            <Input id="d-name" autoComplete="off" />
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="d-mail">Adresse e-mail</FieldLabel>
            <Input id="d-mail" defaultValue="nom@" aria-invalid aria-describedby="d-mail-e" />
            <FieldError id="d-mail-e">Saisissez une adresse complète, par exemple nom@domaine.fr.</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="d-note">Allergies ou demandes</FieldLabel>
            <Textarea id="d-note" placeholder="Fruits à coque, chaise haute…" />
            <FieldDescription>Facultatif. Transmis à la cuisine.</FieldDescription>
          </Field>
          <Field data-disabled>
            <FieldLabel htmlFor="d-off">Numéro de table</FieldLabel>
            <Input id="d-off" disabled defaultValue="Attribué à l’arrivée" />
          </Field>
        </FieldGroup>
      </Block>

      <Block id="input-group" title="Input Group">
        <InputGroup className="max-w-sm">
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput placeholder="Rechercher une réservation" aria-label="Rechercher une réservation" />
        </InputGroup>
        <InputGroup className="max-w-sm">
          <InputGroupAddon><MailIcon /></InputGroupAddon>
          <InputGroupInput placeholder="nom@domaine.fr" aria-label="Adresse e-mail" />
          <InputGroupAddon align="inline-end"><CheckIcon /></InputGroupAddon>
        </InputGroup>
      </Block>

      <Block id="select" title="Select, Native Select, Combobox">
        <div className="flex flex-col gap-2">
          <Label htmlFor="d-select">Service</Label>
          <Select defaultValue="diner">
            <SelectTrigger id="d-select" className="w-56"><SelectValue /></SelectTrigger>
            <SelectContent position="popper">
              <SelectGroup>
                <SelectLabel>Service</SelectLabel>
                <SelectItem value="dejeuner">Déjeuner</SelectItem>
                <SelectItem value="diner">Dîner</SelectItem>
                <SelectItem value="brunch" disabled>Brunch</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="d-native">Couverts</Label>
          <NativeSelect id="d-native" className="w-56">
            {[1, 2, 3, 4].map((n) => <NativeSelectOption key={n} value={n}>{n}</NativeSelectOption>)}
          </NativeSelect>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="d-combo">Emplacement</Label>
          <Combobox items={tables}>
            <ComboboxInput id="d-combo" className="w-56" placeholder="Rechercher" />
            <ComboboxContent>
              <ComboboxEmpty>Aucun emplacement.</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      </Block>

      <Block id="choices" title="Checkbox, Radio Group, Switch" className="grid gap-10 md:grid-cols-3">
        <FieldSet>
          <FieldLegend variant="label">Régime</FieldLegend>
          {["Végétarien", "Sans gluten"].map((name, i) => (
            <Field key={name} orientation="horizontal">
              <Checkbox id={`d-c${i}`} defaultChecked={i === 0} />
              <FieldLabel htmlFor={`d-c${i}`} className="font-normal">{name}</FieldLabel>
            </Field>
          ))}
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">Service</FieldLegend>
          <RadioGroup defaultValue="Dîner">
            {["Déjeuner", "Dîner"].map((name) => (
              <Field key={name} orientation="horizontal">
                <RadioGroupItem id={`d-r${name}`} value={name} />
                <FieldLabel htmlFor={`d-r${name}`} className="font-normal">{name}</FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>
        <div className="flex flex-col gap-6">
          <Field orientation="horizontal">
            <Switch id="d-s1" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="d-s1">Rappel la veille</FieldLabel>
              <FieldDescription>Par e-mail.</FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <Switch id="d-s2" size="sm" />
            <FieldLabel htmlFor="d-s2" className="font-normal">Lettre de la maison</FieldLabel>
          </Field>
        </div>
      </Block>

      <Block id="slider" title="Slider">
        <div className="flex w-full max-w-sm flex-col gap-5">
          <div className="flex justify-between text-sm">
            <span className="font-semibold">Couverts</span>
            <output>{guests[0]}</output>
          </div>
          <Slider aria-label="Couverts" value={guests} onValueChange={setGuests} min={1} max={12} />
        </div>
      </Block>

      <Block id="calendar" title="Calendar" note="En français, lundi en premier, avec la locale fr de react-day-picker.">
        <Calendar mode="single" locale={fr} selected={date} onSelect={setDate} className="border" />
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarIcon className="size-4" />
          {date ? date.toLocaleDateString("fr-FR", { dateStyle: "full" }) : "Aucune date"}
          <ChevronRightIcon className="size-4" />
        </p>
      </Block>

      <Block id="input-otp" title="Input OTP">
        <InputOTP maxLength={6} aria-label="Code de confirmation">
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}
          </InputOTPGroup>
        </InputOTP>
      </Block>
    </>
  )
}
