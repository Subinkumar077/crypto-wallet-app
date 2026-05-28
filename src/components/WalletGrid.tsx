"use client";

import WalletCard from "@/components/WalletCard";
import AddWalletButton from "@/components/AddWalletButton";
import { useWalletStore } from "@/hooks/useWalletStore";
import type { Chain } from "@/types/wallet";

const chainLabels: Record<Chain, string> = {
    solana: "SOLANA",
    ethereum: "ETHEREUM",
};

export default function WalletGrid() {
    const { wallets, activeChain, setActiveChain } = useWalletStore();
    const solanaCount = wallets.filter((wallet) => wallet.chain === "solana").length;
    const ethereumCount = wallets.filter((wallet) => wallet.chain === "ethereum").length;

    const activeWallets = wallets.filter((wallet) => wallet.chain === activeChain);

    return (
        <section className="flex flex-col gap-4">
            <div
                className="flex h-11 items-center gap-8 border-b border-[var(--border-subtle)]"
                role="tablist"
            >
                {(["solana", "ethereum"] as Chain[]).map((chain) => {
                    const count = chain === "solana" ? solanaCount : ethereumCount;
                    const isActive = chain === activeChain;
                    const underlineColor =
                        chain === "solana" ? "var(--accent-sol)" : "var(--accent-eth)";

                    return (
                        <button
                            key={chain}
                            className={`font-display relative pb-3 text-[13px] font-medium tracking-[0.08em] ${isActive ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"
                                }`}
                            onClick={() => setActiveChain(chain)}
                            role="tab"
                            aria-selected={isActive}
                        >
                            <span className="hidden md:inline">{chainLabels[chain]}</span>
                            <span className="md:hidden">
                                {chain === "solana" ? "SOL" : "ETH"}
                            </span>
                            <span className="ml-2 rounded-[5px] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                                {count}
                            </span>
                            {isActive ? (
                                <span
                                    className="absolute left-0 top-[calc(100%-2px)] h-[2px] w-full"
                                    style={{ background: underlineColor }}
                                />
                            ) : null}
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-col gap-2" role="tabpanel">
                {activeWallets.length === 0 ? (
                    <div className="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-6 text-[13px] text-[var(--text-muted)]">
                        No {activeChain === "solana" ? "Solana" : "Ethereum"} wallets yet.
                    </div>
                ) : (
                    activeWallets.map((wallet) => (
                        <WalletCard key={wallet.id} wallet={wallet} />
                    ))
                )}
            </div>

            <AddWalletButton chain={activeChain} />
        </section>
    );
}
