import { cn } from "@/lib/utils"
import React from "react"

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
}

export default function Heading({
    children,
    className,
    as = "h1",
    ...props
}: HeadingProps) {
    const Component = as
    return (
        <Component
            className={cn(
                "text-3xl sm:text-5xl lg:text-6xl tracking-tight text-neutral-900 dark:text-neutral-100 font-istok font-bold",
                className
            )}
            {...props}
        >
            {children}
        </Component>
    )
}
