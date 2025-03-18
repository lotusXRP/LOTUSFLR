const { expect } = require("chai");

describe("LotusFLR_PMW", function () {
    it("Should deploy successfully", async function () {
        const LotusFLR = await ethers.getContractFactory("LotusFLR_PMW");
        const lotusFLR = await LotusFLR.deploy();
        await lotusFLR.deployed();

        expect(lotusFLR.address).to.not.equal(0);
    });
});