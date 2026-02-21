import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variant === "default" && "border-transparent bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-sm shadow-blue-500/25",
        variant === "secondary" && "border border-gray-200 bg-gray-100 text-gray-600",
        variant === "outline" && "border-gray-200 text-gray-700 bg-white",
        className
      )}
      {...props}
    />
  )
}

export { Badge }

