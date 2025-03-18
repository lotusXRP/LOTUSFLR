const hre = require("hardhat");

async function main() {
    const LotusFLR = await hre.ethers.getContractFactory("LotusFLR_PMW");
    const lotusFLR = await LotusFLR.deploy();
    await lotusFLR.deployed();
    
    console.log("LotusFLR PMW deployed to:", lotusFLR.address);
}

main()
    .then(() => process.exit(0))
    .catch(error => {
        console.error(error);
        process.exit(1);
    });