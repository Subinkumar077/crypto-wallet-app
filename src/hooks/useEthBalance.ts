"use client";

import { JsonRpcProvider, formatEther } from "ethers";
import { useEffect, useState } from "react";
import { ETH_RPC } from "@/lib/constants";

export function useEthBalance(address: string) {
    const [balance, setBalance] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!address) return;
        let isMounted = true;
        setLoading(true);
        const provider = new JsonRpcProvider(ETH_RPC);

        provider
            .getBalance(address)
            .then((value) => {
                if (isMounted) {
                    setBalance(formatEther(value));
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
    }, [address]);

    return { balance, loading };
}
