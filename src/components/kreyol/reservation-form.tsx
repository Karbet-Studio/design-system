"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { fr } from "react-day-picker/locale"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type Reservation = {
  date: Date
  time: string
  guests: number
  name: string
  email: string
  note: string
}
type Errors = Partial<Record<"date" | "time" | "name" | "email", string>>

const formatDate = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
})

function startOfToday() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return today
}

function ReservationForm({
  times,
  maxGuests = 8,
  closedDays = [],
  onReserve,
  className,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  times: string[]
  maxGuests?: number
  /** Jours de fermeture, 0 pour dimanche. */
  closedDays?: number[]
  /** Une erreur levée ici s'affiche sous le bouton, sans effacer la saisie. */
  onReserve: (reservation: Reservation) => void | Promise<void>
}) {
  const id = React.useId()
  const [date, setDate] = React.useState<Date>()
  const [time, setTime] = React.useState("")
  const [guests, setGuests] = React.useState("2")
  const [open, setOpen] = React.useState(false)
  const [errors, setErrors] = React.useState<Errors>({})
  const [failure, setFailure] = React.useState("")
  const [pending, setPending] = React.useState(false)

  const clear = (key: keyof Errors) =>
    setErrors((current) => ({ ...current, [key]: undefined }))

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const next: Errors = {}
    if (!date) next.date = "Choisissez une date."
    if (!time) next.time = "Choisissez une heure."
    if (!name) next.name = "Indiquez le nom de la réservation."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Saisissez une adresse complète, par exemple nom@domaine.fr."
    setErrors(next)
    setFailure("")
    const first = (["date", "time", "name", "email"] as const).find((key) => next[key])
    if (first || !date) {
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    setPending(true)
    try {
      await onReserve({
        date,
        time,
        guests: Number(guests),
        name,
        email,
        note: String(data.get("note") ?? "").trim(),
      })
    } catch (error) {
      setFailure(
        error instanceof Error && error.message
          ? error.message
          : "La réservation n’a pas été enregistrée. Réessayez dans un instant."
      )
    } finally {
      setPending(false)
    }
  }

  const invalid = (key: keyof Errors) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
  })

  return (
    <form
      data-slot="reservation-form"
      noValidate
      onSubmit={handleSubmit}
      className={cn("w-full max-w-xl", className)}
      {...props}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.date}>
          <FieldLabel htmlFor={`${id}-date`}>Date</FieldLabel>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                id={`${id}-date`}
                type="button"
                variant="outline"
                className="w-full justify-between border-input px-3.5 font-normal hover:bg-accent hover:text-accent-foreground"
                {...invalid("date")}
              >
                {date ? formatDate.format(date) : "Choisir une date"}
                <CalendarIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                locale={fr}
                selected={date}
                onSelect={(value) => {
                  setDate(value)
                  clear("date")
                  setOpen(false)
                }}
                disabled={[{ before: startOfToday() }, { dayOfWeek: closedDays }]}
              />
            </PopoverContent>
          </Popover>
          <FieldError id={`${id}-date-error`}>{errors.date}</FieldError>
        </Field>

        <div className="grid gap-7 sm:grid-cols-2">
          <Field data-invalid={!!errors.time}>
            <FieldLabel htmlFor={`${id}-time`}>Heure</FieldLabel>
            <Select
              value={time}
              onValueChange={(value) => {
                setTime(value)
                clear("time")
              }}
            >
              <SelectTrigger id={`${id}-time`} className="w-full" {...invalid("time")}>
                <SelectValue placeholder="Choisir une heure" />
              </SelectTrigger>
              <SelectContent position="popper">
                {times.map((value) => (
                  <SelectItem key={value} value={value}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError id={`${id}-time-error`}>{errors.time}</FieldError>
          </Field>

          <Field>
            <FieldLabel htmlFor={`${id}-guests`}>Couverts</FieldLabel>
            <Select value={guests} onValueChange={setGuests}>
              <SelectTrigger id={`${id}-guests`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {Array.from({ length: maxGuests }, (_, index) => String(index + 1)).map((value) => (
                  <SelectItem key={value} value={value}>
                    {value === "1" ? "1 personne" : `${value} personnes`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={`${id}-name`}>Nom</FieldLabel>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            onChange={() => clear("name")}
            {...invalid("name")}
          />
          <FieldError id={`${id}-name-error`}>{errors.name}</FieldError>
        </Field>

        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={`${id}-email`}>Adresse e-mail</FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            onChange={() => clear("email")}
            {...invalid("email")}
          />
          <FieldError id={`${id}-email-error`}>{errors.email}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor={`${id}-note`}>Allergies ou demandes</FieldLabel>
          <Textarea id={`${id}-note`} name="note" aria-describedby={`${id}-note-help`} />
          <FieldDescription id={`${id}-note-help`}>Facultatif. Transmis à la cuisine.</FieldDescription>
        </Field>

        <div className="flex flex-col items-start gap-3">
          <Button type="submit" size="lg" disabled={pending}>
            {pending && <Spinner />}
            Réserver une table
          </Button>
          <FieldError>{failure}</FieldError>
        </div>
      </FieldGroup>
    </form>
  )
}

export { ReservationForm, type Reservation }
