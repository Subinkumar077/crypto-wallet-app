# WebWallet

Non-custodial, local-only crypto wallet that generates a BIP-39 mnemonic and derives Solana + Ethereum wallets with live testnet balances.

## Features

- Generate a 12-word BIP-39 seed phrase in-browser
- Derive multiple Solana and Ethereum wallets from one mnemonic
- Live balances (Solana Devnet, Ethereum Sepolia)
- Local persistence with AES-encrypted storage

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Solana: @solana/web3.js + ed25519-hd-key + tweetnacl
- Ethereum: ethers v6

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run linting

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SOL_RPC=https://api.devnet.solana.com
NEXT_PUBLIC_ETH_RPC=https://ethereum-sepolia-rpc.publicnode.com
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, click **New Project** and import the repository.
3. Set the environment variables from `.env.local` in the Vercel project settings.
4. Deploy. Vercel detects Next.js automatically.

Default settings are:
- Framework Preset: Next.js
- Build Command: `npm run build`
- Output Directory: `.next`

## Notes

- Private keys are derived on the fly and never stored.
- This project uses testnet endpoints only (Devnet/Sepolia).
