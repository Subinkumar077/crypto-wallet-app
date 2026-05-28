import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./src/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
    theme: {
        extend: {
            boxShadow: {
                "glow-sol": "0 0 20px rgba(153, 69, 255, 0.15)",
                "glow-eth": "0 0 20px rgba(98, 126, 234, 0.15)",
            },
        },
    },
    plugins: [],
};

export default config;
