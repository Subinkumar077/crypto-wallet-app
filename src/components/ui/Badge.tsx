import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: "default" | "sol" | "eth";
}

export default function Badge({
    tone = "default",
    className = "",
    ...props
}: BadgeProps) {
    const tones = {
        default: "border-[var(--border-subtle)] text-[var(--text-secondary)]",
        sol: "border-[rgba(153,69,255,0.25)] text-[var(--accent-sol)]",
        eth: "border-[rgba(98,126,234,0.25)] text-[var(--accent-eth)]",
    };

    return (
        <span
            className={`inline-flex items-center rounded-[4px] border px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${tones[tone]} ${className}`}
            {...props}
        />
    );
}
