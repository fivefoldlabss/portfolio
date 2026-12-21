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
    icon = <Workflow className="size-4" strokeWidth={1.5} />,
    subtitle = "Five Folds · Process",
    className,
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(
                "rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-2 flex flex-col transition-all duration-300 hover:shadow-xl",
                className
            )}
            {...props}
        >
            {children || (
                <div className="flex flex-1 flex-col">
                    {image && (
                        <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-white dark:bg-neutral-900">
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
                        </div>
                    )}

                    <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
                        <div className="flex items-start gap-3">
                            <span className="mt-0.5 shrink-0 text-neutral-500 dark:text-neutral-400">
                                {icon}
                            </span>
                            <div className="min-w-0">
                                {title && (
                                    <h3 className="font-istok text-lg font-bold leading-tight tracking-tight text-neutral-900 dark:text-neutral-100">
                                        {title}
                                    </h3>
                                )}
                            </div>
                        </div>

                        {description && (
                            <p className="mt-3 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
