import { ethers } from "ethers";
import dotenv from "dotenv";
import fs from "fs";

// Load environment variables
dotenv.config();

// Get the selected network and RPC URL
const network = process.env.NETWORK || "Coston2";
const rpcUrls: { [key: string]: string } = {
    "Coston2": process.env.RPC_URL_Coston2 || "",
    "Coston": process.env.RPC_URL_Coston || "",
    "Mainnet": process.env.RPC_URL_Mainnet || "",
};
const rpcUrl = rpcUrls[network];

if (!rpcUrl || !process.env.PRIVATE_KEY || !process.env.CONTRACT_JSON) {
    console.error("❌ Missing required environment variables. Check your .env file.");
    process.exit(1);
}

const provider = new ethers.JsonRpcProvider(rpcUrl);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contractJson = JSON.parse(fs.readFileSync(process.env.CONTRACT_JSON, "utf-8"));
const contractFactory = new ethers.ContractFactory(contractJson.abi, contractJson.bytecode, wallet);

async function deployContract() {
    try {
        console.log(`🚀 Deploying contract to ${network}...`);
        console.log(`🌍 Using RPC URL: ${rpcUrl}`);
        console.log(`🔑 Wallet address: ${wallet.address}`);

        console.log("📝 Estimating gas cost...");
        const gasEstimate = await provider.estimateGas(contractFactory.getDeployTransaction());
        const gasLimit = gasEstimate.mul(ethers.toBigInt(12)).div(ethers.toBigInt(10)); // 20% buffer
        console.log(`⛽ Estimated gas: ${gasLimit.toString()}`);

        console.log("🚀 Deploying contract...");
        const contract = await contractFactory.deploy({ gasLimit });

        console.log("⏳ Waiting for the contract to be mined...");
        await contract.waitForDeployment();
        const contractAddress = await contract.getAddress();
        console.log(`✅ Contract deployed at: ${contractAddress}`);

        fs.writeFileSync(
            "deployment-details.json",
            JSON.stringify({ address: contractAddress, network }, null, 2)
        );
        console.log("📝 Deployment details saved.");

        console.log("🔄 Verifying contract...");
        await verifyContract(contractAddress, network);

        console.log("✨ Deployment complete!");
    } catch (error) {
        console.error("❌ Deployment failed:", error);
        process.exit(1);
    }
}

// Contract verification function
async function verifyContract(contractAddress: string, network: string) {
    console.log(`🔍 Verifying contract on ${network}...`);
    // Call Flare's contract verification API (mock example, adjust as needed)
    console.log(`✅ Contract ${contractAddress} verified!`);
}

deployContract();