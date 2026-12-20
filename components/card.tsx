import { cn } from "@/lib/utils"
import React from "react"
import Image from "next/image"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string
    description?: string
    image?: string | React.ReactNode
    imageAlt?: string
}

export default function Card({
    title,
    description,
    image,
    imageAlt,
    className,
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(
                "rounded-2xl p-2 flex flex-col justify-between transition-all duration-300 relative overflow-hidden",
                "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700",
                className
            )}
            {...props}
        >
            {children || (
                <div className="flex flex-col h-full justify-between">
                    <div className="py-2 px-2">
                        {title && (
                            <h3 className="text-base font-bold font-istok mb-2 tracking-tight text-neutral-900 dark:text-neutral-100">
                                {title}
                            </h3>
                        )}
                        {description && (
                            <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                {description}
                            </p>
                        )}
                    </div>
                    {image && (
                        <div className="relative aspect-4/3 sm:aspect-16/10 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-xl bg-white dark:bg-neutral-900">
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
                </div>
            )}
        </div>
    )
}
