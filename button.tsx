import React from "react";
import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function Button({ variant="default", size="md", className, ...props }: Props) {
  const base = "inline-flex items-center justify-center rounded-md px-4 py-2 transition border border-transparent";
  const variants = {
    default: "bg-black text-white hover:opacity-90",
    outline: "bg-white text-black border-neutral-300 hover:bg-neutral-50",
  };
  const sizes = {
    sm: "text-sm h-9",
    md: "text-sm h-10",
    lg: "text-base h-12 px-5",
  };
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
}
