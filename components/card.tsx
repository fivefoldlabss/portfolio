import { cn } from "@/lib/utils"
import React from "react"
import Image from "next/image"
import { Workflow } from "lucide-react"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string
    description?: string
    image?: string | React.ReactNode
    imageAlt?: string
    icon?: React.ReactNode
    subtitle?: string
}

export default function Card({
    title,
    description,
    image,
    imageAlt,
    icon = <Workflow className="size-5" strokeWidth={1.5} />,
    subtitle = "Five Folds · Process",
    className,
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(
                "rounded-xl flex flex-col overflow-hidden transition-all duration-300",
                "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700",
                className
            )}
            {...props}
        >
            {children || (
                <div className="flex flex-col h-full">
                    {/* Header: image with window controls + overlaid title */}
                    {image && (
                        <div className="relative aspect-16/10 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                            {typeof image === "string" ? (
                                <Image
                                    src={image}
                                    alt={imageAlt || title || "Card image"}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover"
                                />
                            ) : (
                                image
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                            <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-red-400" />
                                <span className="size-2.5 rounded-full bg-white/70" />
                                <span className="size-2.5 rounded-full bg-white/70" />
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center gap-3 text-white">
                                <span className="size-9 shrink-0 rounded-md border border-white/50 grid place-items-center">
                                    {icon}
                                </span>
                                <div className="min-w-0">
                                    {title && (
                                        <h3 className="font-istok text-xl leading-tight tracking-tight drop-shadow-sm">
                                            {title}
                                        </h3>
                                    )}
                                    <p className="text-[10px] text-white/70">{subtitle}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Body: description + divided detail row */}
                    <div className="flex flex-col flex-1 px-4 py-3">
                        {description && (
                            <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
