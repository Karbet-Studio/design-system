import * as React from "react"

import { cn } from "@/lib/utils"

/** Photographie à bords francs. Sans `src`, réserve l'emplacement et dit quoi fournir. */
function Photo({
  src,
  alt,
  brief = "Photographie à fournir",
  ratio = "4 / 5",
  caption,
  className,
  imgProps,
  ...props
}: React.ComponentProps<"figure"> & {
  src?: string
  alt: string
  brief?: string
  ratio?: string
  caption?: React.ReactNode
  imgProps?: Omit<React.ComponentProps<"img">, "src" | "alt">
}) {
  return (
    <figure data-slot="photo" className={cn("flex flex-col gap-3", className)} {...props}>
      {src ? (
        <img
          loading="lazy"
          {...imgProps}
          src={src}
          alt={alt}
          style={{ aspectRatio: ratio, ...imgProps?.style }}
          className={cn("w-full object-cover", imgProps?.className)}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          style={{ aspectRatio: ratio }}
          className="flex w-full items-end bg-secondary p-5 text-sm text-secondary-foreground"
        >
          {brief}
        </div>
      )}
      {caption && <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

export { Photo }
