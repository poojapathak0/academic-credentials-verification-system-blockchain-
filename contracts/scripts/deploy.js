// scripts/deploy.js
// Deploys the AcademicCredential contract to the selected network


import hardhat from "hardhat";
const { ethers } = hardhat;

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", balance.toString());

  const AcademicCredential = await ethers.getContractFactory("AcademicCredential");
  const contract = await AcademicCredential.deploy();

  await contract.waitForDeployment();
  console.log("AcademicCredential deployed to:", contract.target);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
