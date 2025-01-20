
// scripts/deploy.js
async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const balance = await deployer.getBalance();
  console.log("Account balance:", balance.toString());

  const LotusFLR = await ethers.getContractFactory("LotusFLR");
  const lotusFLR = await LotusFLR.deploy();

  console.log("Contract deployed to address:", lotusFLR.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
