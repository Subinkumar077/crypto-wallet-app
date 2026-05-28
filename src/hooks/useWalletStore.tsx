"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { generateMnemonic } from "bip39";
import { clearStore, loadStore, saveStore } from "@/lib/storage";
import { deriveSOLKeypair } from "@/lib/solana";
import { deriveETHWallet } from "@/lib/ethereum";
import type { Chain, DerivedWallet, WalletStore } from "@/types/wallet";

interface WalletContextValue extends WalletStore {
    isHydrated: boolean;
    generateNewMnemonic: () => void;
    addWallet: (chain: Chain) => void;
    clearAll: () => void;
    setActiveChain: (chain: Chain) => void;
}

const defaultState: WalletStore = {
    mnemonic: "",
    wallets: [],
    activeChain: "solana",
};

const WalletContext = createContext<WalletContextValue | null>(null);

function getNextIndex(wallets: DerivedWallet[], chain: Chain) {
    return wallets.filter((wallet) => wallet.chain === chain).length;
}

function createWallet(mnemonic: string, chain: Chain, index: number): DerivedWallet {
    if (chain === "solana") {
        const keypair = deriveSOLKeypair(mnemonic, index);
        return {
            id: crypto.randomUUID(),
            chain,
            index,
            publicKey: keypair.publicKey.toBase58(),
        };
    }

    const { address } = deriveETHWallet(mnemonic, index);
    return {
        id: crypto.randomUUID(),
        chain,
        index,
        publicKey: address,
    };
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = useState<WalletStore>(defaultState);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        const stored = loadStore<WalletStore>();
        if (stored?.mnemonic) {
            setState({
                mnemonic: stored.mnemonic,
                wallets: stored.wallets || [],
                activeChain: stored.activeChain || "solana",
            });
        }
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (!isHydrated) return;
        if (!state.mnemonic) return;
        saveStore({
            mnemonic: state.mnemonic,
            wallets: state.wallets,
            activeChain: state.activeChain,
        });
    }, [isHydrated, state]);

    const value = useMemo<WalletContextValue>(() => {
        const generateNewMnemonic = () => {
            const mnemonic = generateMnemonic(128);
            setState({ mnemonic, wallets: [], activeChain: "solana" });
        };

        const addWallet = (chain: Chain) => {
            if (!state.mnemonic) return;
            const index = getNextIndex(state.wallets, chain);
            const newWallet = createWallet(state.mnemonic, chain, index);
            setState((prev) => ({
                ...prev,
                wallets: [...prev.wallets, newWallet],
            }));
        };

        const clearAll = () => {
            clearStore();
            setState(defaultState);
        };

        const setActiveChain = (chain: Chain) => {
            setState((prev) => ({ ...prev, activeChain: chain }));
        };

        return {
            ...state,
            isHydrated,
            generateNewMnemonic,
            addWallet,
            clearAll,
            setActiveChain,
        };
    }, [isHydrated, state]);

    return (
        <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
    );
}

export function useWalletStore() {
    const context = useContext(WalletContext);
    if (!context) {
        throw new Error("useWalletStore must be used within WalletProvider");
    }
    return context;
}
