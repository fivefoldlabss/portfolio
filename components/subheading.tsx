import { cn } from "@/lib/utils"
import React from "react"

export default function Subheading({
    children,
    className,
    ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p
            className={cn(
                "text-base sm:text-mmd text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed font-sans",
                className
            )}
            {...props}
        >
            {children}
        </p>
    )
}
