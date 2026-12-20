import { cn } from '@/lib/utils'
import React from 'react'

type ButtonVariant = "primary" | "secondary"

export function buttonVariants(variant: ButtonVariant = "primary") {
  return cn(
    "inline-flex items-center justify-center px-2 py-1 rounded-md text-xs transition-colors cursor-pointer",
    variant === "primary" && "bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-all duration-300",
    variant === "secondary" && "text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800"
  )
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}

export default function Button({
    children,
    className,
    variant = "primary",
    type = "button",
    ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants(variant), className)}
      {...props}
    >
      {children}
    </button>
  )
}
