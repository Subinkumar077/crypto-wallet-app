"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { useWalletStore } from "@/hooks/useWalletStore";

export default function MnemonicCard() {
    const { mnemonic, generateNewMnemonic } = useWalletStore();
    const [isRevealed, setIsRevealed] = useState(false);
    const [copied, setCopied] = useState(false);

    const words = useMemo(() => mnemonic.split(" ").filter(Boolean), [mnemonic]);

    const handleGenerate = () => {
        generateNewMnemonic();
        setIsRevealed(false);
        setCopied(false);
    };

    const handleCopy = async () => {
        if (!mnemonic) return;
        await navigator.clipboard.writeText(mnemonic);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
    };

    return (
        <section className="rounded-[6px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
            {!mnemonic ? (
                <div className="flex flex-col items-center gap-4 text-center">
                    <Button onClick={handleGenerate}>Generate Seed Phrase</Button>
                    <p className="text-[13px] text-[var(--text-muted)]">
                        Your 12-word phrase controls all wallets.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
                        {words.map((word, index) => (
                            <div
                                key={`${word}-${index}`}
                                className="relative rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2"
                            >
                                <span className="absolute left-2 top-1 text-[10px] text-[var(--text-muted)]">
                                    {index + 1}
                                </span>
                                <span
                                    className={`font-code block pt-3 text-[12px] font-medium text-[var(--text-code)] mnemonic-transition ${isRevealed ? "" : "mnemonic-blur"
                                        }`}
                                    style={{ transitionDelay: `${index * 15}ms` }}
                                >
                                    {isRevealed ? word : "******"}
                                </span>
                            </div>
                        ))}
                    </div>

                    {isRevealed ? (
                        <div className="rounded-[4px] border border-[rgba(245,166,35,0.35)] bg-[rgba(245,166,35,0.08)] px-3 py-2 text-[12px] text-[var(--accent-amber)]">
                            Store this phrase offline. Never share it.
                        </div>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-3">
                        <Button variant="ghost" onClick={() => setIsRevealed((prev) => !prev)}>
                            {isRevealed ? "Hide" : "Reveal"}
                        </Button>
                        <Button variant="ghost" onClick={handleCopy}>
                            {copied ? "Copied" : "Copy Phrase"}
                        </Button>
                        <div className="ml-auto">
                            <Button variant="ghost" onClick={handleGenerate}>
                                Regenerate
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
