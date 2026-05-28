"use client";

import Button from "@/components/ui/Button";
import { useWalletStore } from "@/hooks/useWalletStore";
import type { Chain } from "@/types/wallet";

export default function AddWalletButton({ chain }: { chain: Chain }) {
    const { addWallet } = useWalletStore();
    const label = chain === "solana" ? "Add Solana Wallet" : "Add ETH Wallet";

    return (
        <Button variant="dashed" onClick={() => addWallet(chain)}>
            + {label}
        </Button>
    );
}
