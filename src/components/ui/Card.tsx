"use client";

import { forwardRef, ReactNode } from "react";
import { classNames } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, hover = false, padding = "md", ...props }, ref) => {
    const paddings = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={classNames(
          "bg-white rounded-xl border border-gray-100 shadow-sm",
          "transition-all duration-300",
          hover && "hover:shadow-lg hover:-translate-y-1 hover:border-[#C9A227]/30",
          paddings[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, { className?: string; children: ReactNode }>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={classNames("mb-4", className)} {...props}>{children}</div>
  )
);

CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef<HTMLHeadingElement, { className?: string; children: ReactNode }>(
  ({ className, children, ...props }, ref) => (
    <h3 ref={ref} className={classNames("text-xl font-semibold text-[#2A1518]", className)} {...props}>
      {children}
    </h3>
  )
);

CardTitle.displayName = "CardTitle";

export const CardContent = forwardRef<HTMLDivElement, { className?: string; children: ReactNode }>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={classNames(className)} {...props}>{children}</div>
  )
);

CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<HTMLDivElement, { className?: string; children: ReactNode }>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={classNames("mt-4 pt-4 border-t border-gray-100", className)} {...props}>
      {children}
    </div>
  )
);

CardFooter.displayName = "CardFooter";