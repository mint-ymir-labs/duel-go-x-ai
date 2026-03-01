# Duel Go X AI

A wizard card battle game where players challenge AI opponents powered by real LLM models. Built on Monad testnet with on-chain match recording, player stats, and leaderboard.

## Overview

Duel Go X AI is a strategic card battle game that combines classic card game mechanics with AI-powered opponents. Players build their hand, play cards with various effects, and compete against large language models (GPT, GLM, Kimi) that analyze the board state and make strategic decisions in real-time.

All match results are recorded on-chain via a Solidity smart contract deployed on Monad testnet, enabling transparent leaderboards and verifiable player stats.

## Features

- 8-level campaign mode with progressive difficulty
- VS AI mode: battle against real LLM models (OpenAI GPT, Zhipu GLM, Moonshot Kimi)
- 36 unique cards with 20 effect types and 6 power classes
- On-chain match recording and player statistics
- Points-based leaderboard system
- Card pack purchase system (0.01 MON per pack)
- Wallet integration (MetaMask, Phantom, Backpack)
- Custom API key support for AI providers

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS v4
- **Blockchain**: Solidity, Hardhat, Monad Testnet
- **Wallet**: wagmi v3, RainbowKit, viem
- **AI**: OpenAI-compatible API, Zhipu API, Moonshot API
- **Package Manager**: Bun

## Game Mechanics

### Card System

Each card has a combination of effects:

| Effect Type | Description |
|---|---|
| Damage | Deal damage to opponent (modified by attack/shield stats) |
| Heal | Restore HP (up to max) |
| Buff | Increase your attack or shield |
| Debuff | Decrease opponent's attack or shield |
| Freeze | Skip opponent's next card |
| Double Damage | Next damage card deals 2x |
| Prevent Damage | Block the next incoming damage |
| Resurrect | Revive with partial HP when defeated |

### Damage Formula

```
Final Damage = (Card Damage + Player Attack - Opponent Shield) × Modifiers
```

Modifiers include Double Damage, level-specific rules, and global effects.

### Campaign Mode

8 levels with increasing difficulty. Each level introduces unique rules and stronger opponents. After level 7, players choose a Power class for the final battle. Winning a campaign match earns 10 points.

### VS AI Mode

Challenge real AI models in strategic card battles:

| Provider | Models |
|---|---|
| OpenAI (GPT) | GPT-5.3-Codex, GPT-5.2, GPT-5.2-Codex, GPT-5.3 |
| Zhipu (智谱) | GLM-4.7, GLM-4.7-Flash, GLM-4.7-FlashX, GLM-4.6V, GLM-4.5-Air |
| Moonshot (Kimi) | Kimi K2.5, Kimi K2 |

The AI receives the full game state (HP, attack, shield, effects, hand) and responds with a strategic card choice. Winning a VS AI match earns 20 points.

**Custom API Key**: Players can use their own API keys for any non-OpenAI provider. Keys are never stored on our servers — only used during the active battle session.

## On-Chain System

### Smart Contract (Monad Testnet)

The `DuelGoXAI` contract handles:

**Card Pack Purchase**
- Cost: 0.01 MON per pack
- Each pack contains 4 random cards (from 36 types)
- Purchasing a pack unlocks gameplay access

**Match Recording**
- Every match result is recorded on-chain after wallet confirmation
- Tracks: level, win/loss, VS AI flag, AI model name, points earned, timestamp

**Player Stats**
- Wins, losses, total matches
- Points (Campaign win: 10 pts, VS AI win: 20 pts)
- Highest level reached, cards owned

**Leaderboard**
- Global ranking sorted by points
- Displays address, points, wins, highest level

### Contract Address

Deployed on Monad Testnet (Chain ID: 10143):
```
See NEXT_PUBLIC_GAME_REGISTRY_ADDRESS in .env
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (or Node.js 18+)
- A wallet (MetaMask, Phantom, or Backpack)
- Monad testnet MON tokens

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd duel-go-x-ai

# Install dependencies
bun install

# Copy environment variables
cp .env.example .env
# Edit .env with your keys

# Run development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

See `.env.example` for all required variables:

| Variable | Description |
|---|---|
| `PRIVATE_KEY` | Deployer wallet private key (for contract deployment only) |
| `NEXT_PUBLIC_GAME_REGISTRY_ADDRESS` | Deployed contract address |
| `OPENAI_API_KEY` | OpenAI API key |
| `ZHIPU_API_KEY` | Zhipu (智谱) API key |
| `MOONSHOT_API_KEY` | Moonshot (Kimi) API key |
| `NEXT_PUBLIC_WC_PROJECT_ID` | WalletConnect project ID (optional) |

### Deploy Contract

```bash
npx hardhat run scripts/deploy.ts --network monad
```

## Project Structure

```
duel-go-x-ai/
├── contracts/          # Solidity smart contract
│   └── DuelGoXAI.sol
├── scripts/            # Deployment scripts
├── src/
│   ├── ai/             # AI opponent logic & algorithms
│   ├── app/
│   │   ├── api/ai-move/ # LLM API route (POST for moves, GET for providers)
│   │   ├── game/        # Campaign game page
│   │   ├── vs-ai/       # VS AI selection & game pages
│   │   └── page.tsx     # Home page
│   ├── components/      # React components
│   │   ├── hooks/       # Custom hooks (useGameContract, useAudioPlayer, etc.)
│   │   ├── modals/      # Game modals (gameover, settings, card gallery, etc.)
│   │   ├── utils/       # Utility functions
│   │   ├── VsAiBoard.tsx      # VS AI game board
│   │   ├── WizardDuelBoard.tsx # Campaign game board
│   │   ├── WalletConnect.tsx   # Wallet connection component
│   │   └── Web3Provider.tsx    # wagmi/RainbowKit provider
│   ├── data/            # Card definitions, effects, decks, player data
│   ├── game/            # Game engine (effects, levels, powers, utilities)
│   ├── lib/             # Monad chain config, wagmi config
│   └── store/           # Game state management (React Context)
├── public/images/       # Game assets (cards, avatars, locations)
├── hardhat.config.ts
└── package.json
```

## How It Works

1. **Connect Wallet** — Connect MetaMask, Phantom, or Backpack on Monad testnet
2. **Buy Card Pack** — Purchase a starter pack (0.01 MON) to unlock gameplay
3. **Choose Mode** — Play Campaign (8 levels) or VS AI (choose an LLM opponent)
4. **Battle** — Draw cards, play strategically, reduce opponent HP to 0
5. **Earn Points** — Confirm the transaction in your wallet after winning to record the match on-chain
6. **Climb Leaderboard** — Accumulate points to rank higher

## Hackathon

Built for the **Rebel in Paradise AI Hackathon** — Track 3: Agent-Driven Applications.

This project demonstrates AI agents competing in a game environment with on-chain result verification, combining:
- Real-time AI decision-making via LLM APIs
- Blockchain-based match recording and scoring
- Multi-provider AI support with user-configurable keys

## License

MIT
