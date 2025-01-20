async function main() {
    const Oracle = await ethers.getContractFactory("OracleVulnerable");
    const oracle = await Oracle.deploy();
    await oracle.deployed();
    console.log("OracleVulnerable deployed to:", oracle.address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
