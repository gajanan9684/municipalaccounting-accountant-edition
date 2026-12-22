# Changelog

## 1.3.5 — Accounting control hardening

- Added receipt-head validation: receipt vouchers may credit only Revenue receipt or Capital receipt heads.
- Added grant-nature validation: Capital grants require Capital receipt heads; Revenue grants require Revenue receipt heads.
- Added budget-overrun control for expense and capital-expenditure postings when an allocation exists for the same head, fund, and financial year.
- Added closed-period/backdated validation to grant and dated budget edits.
- Clarified the whole-rupee amount policy and corrected the validation message so amounts are not silently rounded.

All posted journal lines remain immutable; corrections continue to use reversal and a new voucher, preserving the audit trail.

