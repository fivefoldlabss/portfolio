import { cn } from "@/lib/utils"
import React from "react"

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string
    description?: string
}

export default function BentoCard({
    title,
    description,
    className,
    children,
    ...props
}: BentoCardProps) {
    return (
        <div
            className={cn(
                "rounded-lg p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden",
                "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700",
                className
            )}
            {...props}
        >
            {children || (
                <div className="flex flex-col h-full justify-between">
                    <div>
                        {title && (
                            <h3 className="text-lg sm:text-xl font-bold font-istok mb-2 tracking-tight text-neutral-900 dark:text-neutral-100">
                                {title}
                            </h3>
                        )}
                        {description && (
                            <p className="text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-lg">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
