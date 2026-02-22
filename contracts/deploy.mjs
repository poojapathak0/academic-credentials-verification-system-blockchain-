const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Deploying AcademicCredential contract...\n");

  // Deploy the contract
  const AcademicCredential = await hre.ethers.getContractFactory("AcademicCredential");
  const academicCredential = await AcademicCredential.deploy();

  await academicCredential.waitForDeployment();

  const contractAddress = await academicCredential.getAddress();
  
  console.log("✅ AcademicCredential deployed to:", contractAddress);
  console.log("📝 Network:", hre.network.name);
  console.log("⛓️  Chain ID:", hre.network.config.chainId);

  // Register a sample university for testing
  if (hre.network.name === "localhost" || hre.network.name === "hardhat") {
    console.log("\n🏛️  Registering sample university...");
    
    const [deployer, university] = await hre.ethers.getSigners();
    
    const tx = await academicCredential.registerUniversity(
      university.address,
      "Sample University",
      "https://ipfs.io/ipfs/QmSampleLogo"
    );
    await tx.wait();
    
    console.log("✅ Sample university registered:", university.address);
  }

  // Save contract address to file
  const deploymentInfo = {
    contractAddress: contractAddress,
    network: hre.network.name,
    chainId: hre.network.config.chainId,
    deployedAt: new Date().toISOString(),
    deployer: (await hre.ethers.getSigners())[0].address
  };

  const deploymentsDir = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const deploymentFile = path.join(deploymentsDir, `${hre.network.name}.json`);
  fs.writeFileSync(deploymentFile, JSON.stringify(deploymentInfo, null, 2));

  console.log("\n📄 Deployment info saved to:", deploymentFile);

  // Copy ABI to web app
  const artifactPath = path.join(__dirname, "../artifacts/contracts/AcademicCredential.sol/AcademicCredential.json");
  const webAbiDir = path.join(__dirname, "../../apps/web/src/contracts");
  
  if (fs.existsSync(artifactPath)) {
    if (!fs.existsSync(webAbiDir)) {
      fs.mkdirSync(webAbiDir, { recursive: true });
    }
    
    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
    const abiFile = {
      contractName: "AcademicCredential",
      abi: artifact.abi,
      address: contractAddress,
      network: hre.network.name
    };
    
    fs.writeFileSync(
      path.join(webAbiDir, "AcademicCredential.json"),
      JSON.stringify(abiFile, null, 2)
    );
    
    console.log("📋 ABI copied to web app");
  }

  console.log("\n✨ Deployment completed successfully!\n");

  if (hre.network.name === "mumbai") {
    console.log("🔍 Verify contract on PolygonScan:");
    console.log(`npx hardhat verify --network mumbai ${contractAddress}`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
