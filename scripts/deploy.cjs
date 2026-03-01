const fs = require('fs');
require('dotenv').config();
const { createPublicClient, createWalletClient, http, defineChain } = require('viem');
const { privateKeyToAccount } = require('viem/accounts');

const monadTestnet = defineChain({
  id: 10143,
  name: 'Monad Testnet',
  nativeCurrency: { name: 'MON', symbol: 'MON', decimals: 18 },
  rpcUrls: { default: { http: ['https://testnet-rpc.monad.xyz'] } },
});

async function main() {
  const artifact = JSON.parse(fs.readFileSync('artifacts/contracts/DuelGoXAI.sol/DuelGoXAI.json', 'utf8'));
  const account = privateKeyToAccount(process.env.PRIVATE_KEY);

  console.log('Deploying with:', account.address);

  const publicClient = createPublicClient({ chain: monadTestnet, transport: http() });
  const walletClient = createWalletClient({ account, chain: monadTestnet, transport: http() });

  const balance = await publicClient.getBalance({ address: account.address });
  console.log('Balance:', (Number(balance) / 1e18).toFixed(4), 'MON');

  console.log('Deploying DuelGoXAI...');
  const hash = await walletClient.deployContract({
    abi: artifact.abi,
    bytecode: artifact.bytecode,
  });

  console.log('Tx hash:', hash);
  console.log('Waiting for confirmation...');

  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  console.log('Contract deployed to:', receipt.contractAddress);
  console.log('\nAdd to .env:');
  console.log('NEXT_PUBLIC_GAME_REGISTRY_ADDRESS=' + receipt.contractAddress);
}

main().catch(console.error);
