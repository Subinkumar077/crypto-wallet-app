"use client";

import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "ghost" | "dashed";
    size?: "sm" | "md";
}

export default function Button({
    variant = "primary",
    size = "md",
    className = "",
    ...props
}: ButtonProps) {
    const base =
        "inline-flex items-center justify-center gap-2 whitespace-nowrap text-[13px] font-medium transition";
    const sizes = {
        sm: "h-8 px-3",
        md: "h-10 px-5",
    };
    const variants = {
        primary:
            "rounded-[4px] bg-[var(--text-primary)] text-[var(--bg-base)] hover:brightness-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
        ghost:
            "rounded-[4px] border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
        dashed:
            "h-12 w-full rounded-[6px] border border-dashed border-[var(--border-default)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]",
    };

    return (
        <button
            className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
            {...props}
        />
    );
}
