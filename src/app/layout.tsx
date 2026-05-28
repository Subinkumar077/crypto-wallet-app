import type { Metadata } from "next";
import { IBM_Plex_Mono, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { WalletProvider } from "@/hooks/useWalletStore";

const ibmPlexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-ibm-plex-mono",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500"],
    variable: "--font-jetbrains-mono",
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-sans",
});

export const metadata: Metadata = {
    title: "WEBWALLET",
    description: "Non-custodial, local-only crypto wallet",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body
                className={`${ibmPlexMono.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]`}
            >
                <WalletProvider>{children}</WalletProvider>
            </body>
        </html>
    );
}
