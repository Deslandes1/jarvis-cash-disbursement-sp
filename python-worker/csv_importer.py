import csv, os, psycopg2
from dotenv import load_dotenv
load_dotenv()

conn = psycopg2.connect(os.getenv("DATABASE_URL"))
cur = conn.cursor()

with open("beneficiaries.csv", newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    for row in reader:
        token = f"TKN-{row['phone'][-6:]}" if row.get("no_id") == "1" else None
        cur.execute("""
            INSERT INTO beneficiaries (name, phone, department, provider, amount, no_id, token)
            VALUES (%s,%s,%s,%s,%s,%s,%s)
        """, (row["name"], row["phone"], row["department"], row["provider"],
              float(row.get("amount", 10000)), row.get("no_id") == "1", token))

conn.commit()
cur.close(); conn.close()
print("CSV imported.")
