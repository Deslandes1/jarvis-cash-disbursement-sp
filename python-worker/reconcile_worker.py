import os, time, requests
from dotenv import load_dotenv
load_dotenv()

API = os.getenv("SP_API_BASE", "http://localhost:4000")
TOKEN = os.getenv("SP_JWT")

while True:
    r = requests.post(f"{API}/api/reconcile/run",
                      headers={"Authorization": f"Bearer {TOKEN}"})
    print("Reconcile:", r.json())
    time.sleep(300)  # every 5 minutes
