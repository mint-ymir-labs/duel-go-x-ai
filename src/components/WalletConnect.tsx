'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useEffect } from 'react';
import { useAccount, useSwitchChain, useBalance } from 'wagmi';
import { formatEther } from 'viem';
import { monadTestnet } from '../lib/monad';

export default function WalletConnect() {
  const { address, chainId } = useAccount();
  const { switchChain } = useSwitchChain();
  const { data: balance } = useBalance({ address });

  useEffect(() => {
    if (chainId && chainId !== monadTestnet.id && switchChain) {
      switchChain({ chainId: monadTestnet.id });
    }
  }, [chainId, switchChain]);

  const formattedBalance = balance
    ? `${parseFloat(formatEther(balance.value)).toFixed(4)} MON`
    : null;

  return (
    <ConnectButton.Custom>
      {({ account, chain, openAccountModal, openConnectModal, mounted }) => {
        const ready = mounted;
        const connected = ready && account && chain;

        return (
          <div
            {...(!ready && {
              'aria-hidden': true,
              style: { opacity: 0, pointerEvents: 'none' as const, userSelect: 'none' as const },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <button
                    onClick={openConnectModal}
                    type="button"
                    className="px-4 py-2 rounded-lg font-bold text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #c9a84c, #8b6914)',
                      color: '#1a1035',
                      boxShadow: '0 0 12px rgba(201,168,76,0.3)',
                    }}
                  >
                    Connect Wallet
                  </button>
                );
              }

              if (chain.unsupported) {
                return (
                  <button
                    onClick={() => switchChain?.({ chainId: monadTestnet.id })}
                    type="button"
                    className="px-4 py-2 rounded-lg font-bold text-sm cursor-pointer animate-pulse"
                    style={{ background: '#ef4444', color: 'white' }}
                  >
                    Switch to Monad
                  </button>
                );
              }

              return (
                <button
                  onClick={openAccountModal}
                  type="button"
                  className="px-3 py-2 rounded-lg text-xs font-semibold transition-all hover:scale-105 cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #c9a84c, #8b6914)',
                    color: '#1a1035',
                  }}
                >
                  {account.displayName}
                  {formattedBalance ? ` (${formattedBalance})` : ''}
                </button>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
