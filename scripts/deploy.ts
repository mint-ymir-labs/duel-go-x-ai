import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  console.log("Balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "MON");

  const DuelGoXAI = await ethers.getContractFactory("DuelGoXAI");
  const contract = await DuelGoXAI.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("DuelGoXAI deployed to:", address);
  console.log("\nAdd to .env:");
  console.log(`NEXT_PUBLIC_GAME_REGISTRY_ADDRESS=${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
