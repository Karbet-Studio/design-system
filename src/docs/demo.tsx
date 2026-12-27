import type { ReactNode } from "react"

import { Subheading, Heading } from "@/components/kreyol"
import { cn } from "@/lib/utils"

export function PageTitle({ children, intro }: { children: ReactNode; intro?: ReactNode }) {
  return (
    <header className="flex flex-col gap-6 pb-e4">
      <Heading asChild>
        <h1>{children}</h1>
      </Heading>
      {intro && <p className="max-w-[60ch] text-base">{intro}</p>}
    </header>
  )
}

export function Block({
  id,
  title,
  note,
  children,
  className,
}: {
  id?: string
  title: string
  note?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-24 gap-x-e4 gap-y-6 border-t py-10 xl:grid-cols-[15rem_minmax(0,1fr)]"
    >
      <div className="flex flex-col gap-2">
        <Subheading>{title}</Subheading>
        {note && <p className="max-w-[45ch] text-sm text-muted-foreground">{note}</p>}
      </div>
      <div className={cn("flex min-w-0 flex-wrap items-start gap-4", className)}>{children}</div>
    </section>
  )
}
