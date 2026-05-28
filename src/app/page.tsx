"use client";

import MnemonicCard from "@/components/MnemonicCard";
import WalletGrid from "@/components/WalletGrid";
import NetworkBadge from "@/components/NetworkBadge";
import Button from "@/components/ui/Button";
import { useWalletStore } from "@/hooks/useWalletStore";

export default function HomePage() {
    const { clearAll, mnemonic, isHydrated } = useWalletStore();

    return (
        <div className="min-h-screen">
            <header className="sticky top-0 z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]">
                <div className="mx-auto flex h-14 w-full max-w-[720px] items-center justify-between px-4 md:px-6">
                    <div className="flex items-center gap-3 font-display text-[13px] uppercase tracking-[0.2em]">
                        <span className="inline-flex h-4 w-4 items-center justify-center border border-[var(--border-strong)] text-[10px]">[]</span>
                        WEBWALLET
                    </div>
                    <div className="flex items-center gap-3">
                        {mnemonic ? <NetworkBadge /> : null}
                        <Button variant="ghost" onClick={clearAll} disabled={!mnemonic}>
                            Clear Wallet
                        </Button>
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-[720px] px-4 pb-16 pt-8 md:px-6">
                {!isHydrated ? null : (
                    <div className="flex flex-col gap-8">
                        <MnemonicCard />
                        {mnemonic ? <WalletGrid /> : null}
                    </div>
                )}
            </main>
        </div>
    );
}
