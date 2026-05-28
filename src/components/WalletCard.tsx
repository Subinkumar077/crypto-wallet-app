"use client";

import { useMemo, useState } from "react";
import { useSolanaBalance } from "@/hooks/useSolanaBalance";
import { useEthBalance } from "@/hooks/useEthBalance";
import type { DerivedWallet } from "@/types/wallet";

function truncateAddress(address: string) {
    if (address.length <= 16) return address;
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
}

export default function WalletCard({ wallet }: { wallet: DerivedWallet }) {
    const [copied, setCopied] = useState(false);
    const isSolana = wallet.chain === "solana";
    const solBalance = useSolanaBalance(isSolana ? wallet.publicKey : "");
    const ethBalance = useEthBalance(!isSolana ? wallet.publicKey : "");

    const balance = isSolana ? solBalance.balance : ethBalance.balance;
    const loading = isSolana ? solBalance.loading : ethBalance.loading;

    const displayBalance = useMemo(() => {
        if (balance === null || balance === undefined) return "---";
        if (typeof balance === "number") return balance.toFixed(4);
        const parsed = Number(balance);
        return Number.isNaN(parsed) ? "---" : parsed.toFixed(4);
    }, [balance]);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(wallet.publicKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
    };

    return (
        <div className="wallet-row-hover flex min-h-[64px] flex-col gap-3 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:flex-row md:items-center md:justify-between md:gap-0">
            <div className="flex items-center gap-4">
                <div
                    className={`font-display border-l-2 pl-3 text-[11px] text-[var(--text-muted)] ${isSolana
                            ? "border-[var(--accent-sol)]"
                            : "border-[var(--accent-eth)]"
                        }`}
                >
                    #{wallet.index}
                </div>
                <span
                    className="font-code text-[12px] text-[var(--text-code)]"
                    title={wallet.publicKey}
                >
                    {truncateAddress(wallet.publicKey)}
                </span>
            </div>

            <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end">
                <div className="flex flex-col items-end">
                    <span className="font-display text-[15px] text-[var(--accent-green)]">
                        {loading ? "..." : displayBalance}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                        {isSolana ? "SOL" : "ETH"}
                    </span>
                </div>
                <button
                    className="text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    onClick={handleCopy}
                    aria-label="Copy address"
                >
                    {copied ? "Copied" : "Copy"}
                </button>
            </div>
        </div>
    );
}
