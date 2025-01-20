pragma solidity ^0.8.0;

contract Recovery {
    struct Record {
        string encryptedData;
        uint256 timestamp;
    }

    address private owner;
    mapping(address => Record) private recoveryRecords;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only the owner can perform this action.");
        _;
    }

    function storeRecoveryData(address user, string memory encryptedData) public onlyOwner {
        recoveryRecords[user] = Record({
            encryptedData: encryptedData,
            timestamp: block.timestamp
        });
    }

    function retrieveRecoveryData(address user) public view onlyOwner returns (string memory, uint256) {
        Record memory record = recoveryRecords[user];
        return (record.encryptedData, record.timestamp);
    }

    function deleteRecoveryData(address user) public onlyOwner {
        delete recoveryRecords[user];
    }
          }
