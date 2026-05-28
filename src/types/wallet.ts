export type Chain = "solana" | "ethereum";

export interface DerivedWallet {
    id: string;
    chain: Chain;
    index: number;
    publicKey: string;
}

export interface WalletStore {
    mnemonic: string;
    wallets: DerivedWallet[];
    activeChain: Chain;
}
