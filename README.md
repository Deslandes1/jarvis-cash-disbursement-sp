# Jarvis Cash Disbursement SP

**Mobile Payment Service Provider (SP) & Disbursement Platform** — built for the **IOM Haiti** call for mobile payment service providers (cash transfer programs to communities).

- **Tender page:** https://haiti.iom.int/procurement
- **Submission deadline:** 21 January 2027
- **Live demo:** https://deslandes1.github.io/jarvis-cash-disbursement-sp/

## What it does

| Module | Purpose |
|---|---|
| Dashboard | KPIs: beneficiaries, HTG disbursed, transactions, success rate, provider breakdown |
| Beneficiary Registry | Register households by phone or ID-free **token/coupon** |
| Bulk Disbursement | Multi-provider disbursement engine + CSV export ledger |
| Haitian Providers | MonCash, Natcash, KESPAM, Le Levier, Western Union, Unitransfer, Cash-in-Envelope |
| Reconciliation | Simulated provider callbacks, failed-payment retry |
| Compliance | IOM tender checklist (legal, financial, regulatory, coverage) |

## Provider integrations (existing Haitian companies)

- **MonCash (Digicel)** — mobile wallet, largest share (~30.79%)
- **Natcash (Natcom)** — mobile wallet
- **KESPAM** — payment / microfinance (~32.00% share)
- **Le Levier** — microfinance OTC
- **Western Union / Unitransfer / MoneyGram** — global fallback
- **Cash-in-Envelope** — field cash for ID-free beneficiaries

## Status

- ✅ Front-end prototype fully functional (demo data, localStorage)
- 🔜 Backend API + real provider integrations (requires SP license or partnership with a licensed PSP)
- 🔜 SMS gateway (FR / HT / EN)

## Deploy to GitHub Pages

1. Create repo `jarvis-cash-disbursement-sp`
2. Upload `index.html`
3. Settings → Pages → Branch `main` → `/root` → Save
4. Live at `https://<username>.github.io/jarvis-cash-disbursement-sp/`

## Author

Gesner Deslandes — Software Developer, Jarvis Global Technology Company
https://deslandes1.github.io/
