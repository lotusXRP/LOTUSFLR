const Web3 = require('web3');
const web3 = new Web3('https://ropsten.infura.io/v3/YOUR_INFURA_PROJECT_ID');
const contract = new web3.eth.Contract(abi, contractAddress);
contract.methods.setName('LotusXRP').send({ from: userAddress });