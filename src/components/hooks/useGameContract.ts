'use client';

import { useAccount, useWriteContract, useReadContract } from 'wagmi';
import { parseEther } from 'viem';
import { GAME_CONTRACT_ADDRESS, GAME_CONTRACT_ABI } from '../../lib/monad';

const ZERO_ADDR = '0x0000000000000000000000000000000000000000';

export function useGameContract() {
  const { address, isConnected } = useAccount();
  const { writeContractAsync } = useWriteContract();
  const contractReady = isConnected && GAME_CONTRACT_ADDRESS !== ZERO_ADDR;

  // ============ Write: Buy Card Pack ============
  const buyCardPack = async () => {
    if (!contractReady) return null;
    try {
      const hash = await writeContractAsync({
        address: GAME_CONTRACT_ADDRESS,
        abi: GAME_CONTRACT_ABI,
        functionName: 'buyCardPack',
        value: parseEther('0.01'),
      });
      return hash;
    } catch (err) {
      console.error('Failed to buy card pack:', err);
      return null;
    }
  };

  // ============ Write: Record Match ============
  const recordMatch = async (level: number, won: boolean, vsAi: boolean, aiModel: string) => {
    if (!contractReady) return null;
    try {
      const hash = await writeContractAsync({
        address: GAME_CONTRACT_ADDRESS,
        abi: GAME_CONTRACT_ABI,
        functionName: 'recordMatch',
        args: [level, won, vsAi, aiModel],
      });
      return hash;
    } catch (err) {
      console.error('Failed to record match:', err);
      return null;
    }
  };

  // ============ Read: Player Stats ============
  const { data: playerStats, refetch: refetchStats } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_CONTRACT_ABI,
    functionName: 'getPlayerStats',
    args: address ? [address] : undefined,
    query: { enabled: contractReady && !!address },
  });

  // ============ Read: Has Starter Pack ============
  const { data: hasStarterPack, refetch: refetchStarterPack } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_CONTRACT_ABI,
    functionName: 'hasStarterPack',
    args: address ? [address] : undefined,
    query: { enabled: contractReady && !!address },
  });

  // ============ Read: Owned Cards ============
  const { data: ownedCards } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_CONTRACT_ABI,
    functionName: 'getPlayerOwnedCards',
    args: address ? [address] : undefined,
    query: { enabled: contractReady && !!address },
  });

  // ============ Read: Leaderboard ============
  const { data: leaderboard } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_CONTRACT_ABI,
    functionName: 'getLeaderboard',
    args: [BigInt(10)],
    query: { enabled: contractReady },
  });

  return {
    isConnected,
    contractReady,
    address,
    buyCardPack,
    recordMatch,
    playerStats,
    hasStarterPack: hasStarterPack as boolean | undefined,
    ownedCards: ownedCards as bigint[] | undefined,
    leaderboard,
    refetchStats,
    refetchStarterPack,
  };
}
