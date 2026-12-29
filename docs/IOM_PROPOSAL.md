# TECHNICAL & FINANCIAL PROPOSAL
## Mobile Payment Service Provider for IOM Haiti Cash Transfer Programs

**Submitted by:** Jarvis Global Technology Company
**Contact:** Gesner Deslandes — Software Developer
**Email:** deslandes78@gmail.com
**Phone / MonCash:** (509)-47385663
**Website:** https://deslandes1.github.io/
**Date:** [Insert submission date]
**Tender reference:** IOM Haiti — Mobile Payment Service Providers (Deadline: 21 January 2027)

---

## 1. Executive Summary

Jarvis Global Technology Company proposes a multi-provider mobile payment
service platform ("Jarvis Cash Disbursement SP") enabling IOM Haiti to
disburse cash assistance to communities through existing Haitian providers:
MonCash (Digicel), Natcash (Natcom), KESPAM, Le Levier, Western Union,
Unitransfer, MoneyGram, and Cash-in-Envelope field operations.

The platform addresses the core gaps identified in the tender:
- nationwide multi-channel coverage,
- ID-free beneficiary verification (token/coupon),
- real-time monitoring, SMS notifications, and daily reconciliation,
- AML/CFT audit trail.

---

## 2. Company Profile

- **Legal name:** Jarvis Global Technology Company
- **Founder & Software Developer:** Gesner Deslandes
- **Registered in:** Haiti — [insert registration number, NIF]
- **Core competence:** Software development, AI agent systems, payment
  platform integration, mobile money disbursement orchestration.
- **Relevant experience:** Jarvis Humanoid Robot Studio, Open Agentic AI,
  J.A.R.V.I.S Live Studio, Nexora Games, GlobalInternet.py services.

---

## 3. Technical Solution

### 3.1 Platform architecture
- Web dashboard (IOM operators): beneficiary registry, bulk disbursement,
  reconciliation, compliance reports.
- Backend API (Node.js/Express + PostgreSQL) with JWT authentication,
  rate limiting, and audit logging.
- Provider adapters for MonCash, Natcash, KESPAM, Le Levier, Western Union,
  Unitransfer, MoneyGram, and Cash-in-Envelope.
- Python reconciliation worker (scheduled).

### 3.2 Beneficiary management
- Registration by phone or **ID-free token/coupon** (for beneficiaries
  without identification documents).
- Deduplication on phone + name + department.
- Consent and data-protection notice (FR / HT / EN).

### 3.3 Disbursement engine
- Bulk upload (CSV) or dashboard entry.
- Per-cycle amount and label.
- Automatic routing to the beneficiary's chosen provider.
- Real-time status: PENDING → SUCCESS / FAILED.
- Retry of failed transactions.

### 3.4 Notifications
- SMS confirmation in French, Haitian Creole, and English via SMS gateway.
- Optional IVR callback for beneficiaries without smartphones.

### 3.5 Reconciliation & reporting
- Daily provider callback reconciliation.
- Exportable CSV ledger per cycle.
- Dashboard KPIs: beneficiaries, HTG disbursed, success rate, provider
  breakdown.

### 3.6 Security & compliance
- JWT auth, HTTPS only, rate limiting, Helmet headers.
- Full audit trail (who, what, when).
- AML/CFT policy aligned with BRH requirements.
- Data protection: encryption at rest (PostgreSQL) and in transit (TLS).

---

## 4. Provider Coverage

| Provider | Type | Coverage | Role |
|---|---|---|---|
| MonCash (Digicel) | Mobile wallet | Nationwide | Primary wallet channel |
| Natcash (Natcom) | Mobile wallet | Nationwide | Alternative wallet |
| KESPAM | Payment / MFI | Nationwide | OTC & agent cash-out |
| Le Levier | Microfinance | National MFI | OTC & branch payout |
| Western Union | Global transfer | Global | Remote beneficiary fallback |
| Unitransfer / MoneyGram | Transfer | Global | Cross-border fallback |
| Cash-in-Envelope | Field cash | Field ops | Zero-ID / zero-phone beneficiaries |

---

## 5. Implementation Plan

| Phase | Duration | Deliverables |
|---|---|---|
| 1. Kick-off & compliance | Week 1–2 | Signed LTA, BRH documentation, data-protection policy |
| 2. Provider onboarding | Week 2–4 | MonCash & Natcash API credentials, KESPAM/Le Levier agent agreements |
| 3. Pilot | Week 4–6 | 1 department, 100 households, full reconciliation |
| 4. Scale-up | Week 6–10 | Nationwide rollout, SMS notifications, helpdesk |
| 5. Handover & training | Week 10–12 | IOM operator training, documentation, SLA |

---

## 6. Financial Proposal

| Item | Unit cost (USD) | Notes |
|---|---|---|
| Platform setup & integration | $X,XXX | One-time |
| Per-transaction fee (mobile wallet) | $X.XX | MonCash / Natcash |
| Per-transaction fee (OTC / CIE) | $X.XX | KESPAM / Le Levier / field |
| Monthly platform hosting & support | $XXX | Includes SLA |
| SMS notification | $X.XX / SMS | FR / HT / EN |

*(Insert your actual pricing — IOM evaluates cost-effectiveness.)*

---

## 7. Why Jarvis Global Technology Company

- **Local presence + global engineering:** Haitian-founded, software
  developed for Haiti's real connectivity conditions.
- **Multi-provider neutrality:** we integrate all major Haitian wallets and
  transfer rails rather than locking IOM into a single platform.
- **ID-free inclusion:** token/coupon verification built in from day one.
- **Transparency:** real-time dashboard, exportable ledgers, full audit trail.

---

## 8. Attachments

1. Business registration certificate (NIF, patente)
2. Audited financial statements (last 2–3 years)
3. Bank guarantee / proof of liquidity
4. Tax compliance certificate
5. BRH PSP license **or** partnership letter with a licensed PSP
6. Provider partnership letters (MonCash / Natcash / KESPAM / Le Levier)
7. Platform demo link: https://deslandes1.github.io/jarvis-cash-disbursement-sp/
8. Technical architecture diagram
9. AML/CFT policy
10. Data protection policy

---

## 9. Contact

**Gesner Deslandes**
Software Developer — Jarvis Global Technology Company
📱 WhatsApp / MonCash: (509)-47385663
✉️ deslandes78@gmail.com
🌐 https://deslandes1.github.io/
