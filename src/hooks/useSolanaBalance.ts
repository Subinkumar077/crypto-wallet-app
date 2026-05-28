"use client";

import { Connection, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import { useEffect, useState } from "react";
import { SOL_RPC } from "@/lib/constants";

export function useSolanaBalance(publicKey: string) {
    const [balance, setBalance] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!publicKey) return;
        let isMounted = true;
        setLoading(true);
        const connection = new Connection(SOL_RPC, "confirmed");

        connection
            .getBalance(new PublicKey(publicKey))
            .then((value) => {
                if (isMounted) {
                    setBalance(value / LAMPORTS_PER_SOL);
                }
            })
            .catch(() => {
                if (isMounted) setBalance(null);
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [publicKey]);

    return { balance, loading };
}
