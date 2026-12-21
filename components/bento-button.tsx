import React from "react";
import { cn } from "@/lib/utils";

type BentoButtonTone = "light" | "dark";

interface BentoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    tone?: BentoButtonTone;
}

export default function BentoButton({
    tone = "light",
    type = "button",
    className,
    children,
    ...props
}: BentoButtonProps) {
    return (
        <button
            type={type}
            className={cn(
                "cursor-pointer transition-colors duration-200",
                tone === "light" &&
                    "bg-white text-neutral-900 hover:bg-neutral-900 hover:text-white dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-white dark:hover:text-neutral-900",
                tone === "dark" &&
                    "bg-neutral-900 text-white hover:bg-white hover:text-neutral-900 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-900 dark:hover:text-white",
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
