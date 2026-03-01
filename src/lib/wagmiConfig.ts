'use client';

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { metaMaskWallet, phantomWallet, backpackWallet } from '@rainbow-me/rainbowkit/wallets';
import { monadTestnet } from './monad';

export const wagmiConfig = getDefaultConfig({
  appName: 'Duel Go X AI',
  projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID || 'duel-go-x-ai-hackathon',
  chains: [monadTestnet],
  ssr: true,
  wallets: [
    {
      groupName: 'Supported',
      wallets: [metaMaskWallet, phantomWallet, backpackWallet],
    },
  ],
});
