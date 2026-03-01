import { defineChain } from 'viem';

export const monadTestnet = defineChain({
  id: 10143,
  name: 'Monad Testnet',
  nativeCurrency: {
    name: 'MON',
    symbol: 'MON',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ['https://testnet-rpc.monad.xyz'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Monad Explorer',
      url: 'https://testnet.monadexplorer.com',
    },
  },
  testnet: true,
});

// Contract address - deploy via Remix and set in .env
export const GAME_CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_GAME_REGISTRY_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`;

export const GAME_CONTRACT_ABI = [
  // ============ Write Functions ============
  {
    type: 'function',
    name: 'buyCardPack',
    inputs: [],
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    name: 'recordMatch',
    inputs: [
      { name: '_level', type: 'uint8' },
      { name: '_won', type: 'bool' },
      { name: '_vsAi', type: 'bool' },
      { name: '_aiModel', type: 'string' },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'withdraw',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  // ============ Read Functions ============
  {
    type: 'function',
    name: 'getPlayerStats',
    inputs: [{ name: '_player', type: 'address' }],
    outputs: [
      {
        type: 'tuple',
        components: [
          { name: 'wins', type: 'uint256' },
          { name: 'losses', type: 'uint256' },
          { name: 'points', type: 'uint256' },
          { name: 'highestLevel', type: 'uint8' },
          { name: 'currentLevel', type: 'uint8' },
          { name: 'totalMatches', type: 'uint256' },
          { name: 'cardPacksBought', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getPlayerOwnedCards',
    inputs: [{ name: '_player', type: 'address' }],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getPlayerMatches',
    inputs: [{ name: '_player', type: 'address' }],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getMatch',
    inputs: [{ name: '_matchId', type: 'uint256' }],
    outputs: [
      {
        type: 'tuple',
        components: [
          { name: 'player', type: 'address' },
          { name: 'level', type: 'uint8' },
          { name: 'won', type: 'bool' },
          { name: 'vsAi', type: 'bool' },
          { name: 'aiModel', type: 'string' },
          { name: 'pointsEarned', type: 'uint256' },
          { name: 'timestamp', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'hasStarterPack',
    inputs: [{ name: '', type: 'address' }],
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getLeaderboard',
    inputs: [{ name: '_limit', type: 'uint256' }],
    outputs: [
      { name: 'addrs', type: 'address[]' },
      { name: 'points', type: 'uint256[]' },
      { name: 'wins', type: 'uint256[]' },
      { name: 'levels', type: 'uint8[]' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getTotalMatches',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getTotalPlayers',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'CARD_PACK_PRICE',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'CARDS_PER_PACK',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'CAMPAIGN_WIN_POINTS',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'VS_AI_WIN_POINTS',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  // ============ Events ============
  {
    type: 'event',
    name: 'CardPackPurchased',
    inputs: [
      { name: 'player', type: 'address', indexed: true },
      { name: 'cardIds', type: 'uint256[]', indexed: false },
      { name: 'price', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'MatchRecorded',
    inputs: [
      { name: 'matchId', type: 'uint256', indexed: true },
      { name: 'player', type: 'address', indexed: true },
      { name: 'level', type: 'uint8', indexed: false },
      { name: 'won', type: 'bool', indexed: false },
      { name: 'vsAi', type: 'bool', indexed: false },
      { name: 'aiModel', type: 'string', indexed: false },
      { name: 'pointsEarned', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'PlayerRegistered',
    inputs: [
      { name: 'player', type: 'address', indexed: true },
    ],
  },
] as const;
