const { ethers } = require("hardhat");

async function stressTest() {
    const provider = new ethers.providers.JsonRpcProvider("http://localhost:8545");
    const wallet = new ethers.Wallet("YOUR_PRIVATE_KEY", provider);

    console.log("Starting stress test...");

    for (let i = 0; i < 1000; i++) {
        try {
            const tx = await wallet.sendTransaction({
                to: wallet.address,
                value: ethers.utils.parseEther("0.0001"), // small value to spam
            });
            console.log(`Transaction ${i} sent: ${tx.hash}`);
        } catch (error) {
            console.error(`Error on transaction ${i}:`, error.message);
        }
    }
}

stressTest();