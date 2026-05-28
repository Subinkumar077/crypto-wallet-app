import type { InputHTMLAttributes } from "react";

export default function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            className={`h-10 w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)] ${className}`}
            {...props}
        />
    );
}
