# DATA PROTECTION & PRIVACY POLICY

**Entity:** Jarvis Global Technology Company
**Platform:** Jarvis Cash Disbursement SP
**Version:** 1.0 · Effective date: [insert date]
**Data Protection Officer:** Gesner Deslandes, Software Developer

---

## 1. Purpose

This policy explains how Jarvis Global Technology Company collects, uses,
stores, and protects personal data of beneficiaries and IOM operators in the
Jarvis Cash Disbursement SP platform.

---

## 2. Legal Basis

Data processing is based on:
- **Humanitarian assistance** (legitimate interest of IOM and beneficiaries);
- **Consent** of the beneficiary (obtained at registration, in FR/HT/EN);
- **Compliance** with Haitian data protection law and IOM data protection
  principles.

---

## 3. Data Collected

### 3.1 Beneficiary data
- Full name
- Phone number
- Department / location
- Provider chosen (MonCash, Natcash, etc.)
- Default amount (HTG)
- ID-free flag and token/coupon code
- Payment status (PENDING / PAID / FAILED)

### 3.2 Operator data
- Name, email, role
- Login timestamps
- Actions performed (audit log)

### 3.3 Technical data
- IP address (rate limiting)
- Device type (dashboard analytics)

---

## 4. Purpose of Processing

- Disburse cash assistance to beneficiaries;
- Notify beneficiaries via SMS (FR/HT/EN);
- Reconcile transactions with providers;
- Produce reports for IOM;
- Comply with AML/CFT and audit requirements.

---

## 5. Data Sharing

Data is shared only with:
- **IOM Haiti** (program owner) — beneficiary lists, transaction reports;
- **Mobile payment providers** (MonCash, Natcash, KESPAM, Le Levier, WU,
  Unitransfer, MoneyGram) — only the minimum data needed to execute a
  payment (phone number, amount, reference);
- **SMS gateway** — phone number and message content;
- **Authorities** — only when legally required (UCRF, BRH).

No data is sold or shared for marketing purposes.

---

## 6. Data Security

### 6.1 Technical measures
- HTTPS/TLS for all data in transit;
- Encrypted storage (PostgreSQL at rest);
- JWT authentication for operator access;
- Role-based access control (RBAC);
- Rate limiting and Helmet security headers;
- Full audit logging (who, what, when).

### 6.2 Organizational measures
- Staff confidentiality agreements;
- Access limited to authorized personnel;
- Regular security reviews;
- Incident response procedure (see Section 9).

---

## 7. Data Retention

| Data type | Retention period |
|---|---|
| Beneficiary records | 7 years after last disbursement |
| Transaction logs | 7 years |
| Audit logs | 7 years |
| SMS notification logs | 2 years |
| Technical logs (IP, device) | 90 days |

After retention, data is securely deleted or anonymized.

---

## 8. Beneficiary Rights

Beneficiaries have the right to:
- **Access** their data;
- **Correct** inaccurate data;
- **Request deletion** (subject to AML/CFT retention obligations);
- **Object** to processing;
- **Lodge a complaint** with the data protection authority.

Requests are handled within **30 days** via:
📱 (509)-47385663 · ✉️ deslandes78@gmail.com

---

## 9. Incident Response

In case of a data breach:
1. **Detect** — monitoring alerts or report;
2. **Contain** — isolate affected systems;
3. **Assess** — determine scope and affected beneficiaries;
4. **Notify** — inform IOM within **24 hours**; notify beneficiaries if
   high risk;
5. **Remediate** — fix root cause, document lessons learned.

---

## 10. Cross-Border Transfers

Data is stored on servers located in [insert country/region]. If data is
transferred outside Haiti, Jarvis Global Technology Company ensures:
- contractual safeguards with the hosting provider;
- compliance with IOM data protection requirements.

---

## 11. Consent

At registration, beneficiaries receive a clear notice in **French, Haitian
Creole, and English** explaining:
- what data is collected;
- why it is collected;
- who it is shared with;
- their rights.

Consent is recorded in the platform (timestamp + language + channel).

---

## 12. Cookies & Tracking

The dashboard uses only **essential cookies** (JWT session). No advertising
or third-party tracking cookies are used.

---

## 13. Review

This policy is reviewed **annually** or when regulations change.

---

## 14. Contact

**Data Protection Officer**
Gesner Deslandes — Software Developer, Jarvis Global Technology Company
📱 (509)-47385663 · ✉️ deslandes78@gmail.com
🌐 https://deslandes1.github.io/
