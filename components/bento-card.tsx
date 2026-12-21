import { cn } from "@/lib/utils"
import React from "react"

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string
    description?: string
    variant?: "light" | "dark"
}

export default function BentoCard({
    title,
    description,
    variant = "light",
    className,
    children,
    ...props
}: BentoCardProps) {
    const dark = variant === "dark"

    return (
        <div
            className={cn(
                "rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden border shadow-sm hover:shadow-md",
                dark
                    ? "bg-neutral-900 text-neutral-100 border-neutral-800 hover:border-neutral-700"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700",
                className
            )}
            {...props}
        >
            {children || (
                <div className="flex flex-col h-full justify-between">
                    <div>
                        {title && (
                            <h3 className={cn(
                                "font-istok text-xl sm:text-2xl leading-tight mb-2 tracking-tight",
                                dark ? "text-white" : "text-neutral-900 dark:text-neutral-100"
                            )}>
                                {title}
                            </h3>
                        )}
                        {description && (
                            <p className={cn(
                                "text-xs sm:text-sm leading-relaxed max-w-lg",
                                dark ? "text-neutral-400" : "text-neutral-600 dark:text-neutral-400"
                            )}>
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
