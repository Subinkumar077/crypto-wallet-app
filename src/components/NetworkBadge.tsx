"use client";

import { useWalletStore } from "@/hooks/useWalletStore";

export default function NetworkBadge() {
    const { activeChain } = useWalletStore();
    const label = activeChain === "solana" ? "DEVNET" : "SEPOLIA";

    return (
        <span className="inline-flex items-center rounded-[4px] border border-[rgba(0,214,143,0.25)] bg-[rgba(0,214,143,0.1)] px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-[var(--accent-green)]">
            {label}
        </span>
    );
}
