# Data Schema

## Beneficiary
- `name`, `phone`, `dept`, `provider`
- `amount` (default HTG), `noid` (bool), `token` (ID-free coupon), `status`: PENDING | PAID | FAILED

## Transaction
- `ref`, `beneficiary`, `phone`, `provider`, `amount`, `status`: SUCCESS | FAILED, `cycle`, `ts`, `retried`
