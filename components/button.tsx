import { cn } from '@/lib/utils'
import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary"
}

export default function Button({
    children,
    className,
    variant = "primary",
    ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "px-2 py-1 rounded-md text-xs transition-colors cursor-pointer",
        variant === "primary" && "bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-all duration-300",
        variant === "secondary" && "text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
