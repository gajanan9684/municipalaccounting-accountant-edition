# Changelog

## 1.3.6 — Object-code classification enforcement

- Account-head type and budget category are now derived from digit 4, the first object-code digit.
- New or edited heads are restricted to 1 = revenue receipt, 2 = revenue expenditure, 3 = liability, and 4 = asset.
- The account-head screen now displays the derived classification and no longer permits manual mismatch.

## 1.3.5 — Accounting control hardening

- Added receipt-head validation: receipt vouchers may credit only Revenue receipt or Capital receipt heads.
- Added grant-nature validation: Capital grants require Capital receipt heads; Revenue grants require Revenue receipt heads.
- Added budget-overrun control for expense and capital-expenditure postings when an allocation exists for the same head, fund, and financial year.
- Added closed-period/backdated validation to grant and dated budget edits.
- Clarified that monetary values are stored as integer paise, preserving up to two decimal places without silent rounding.
- Enforced account-head classification from digit 4 (the first object-code digit): 1 revenue receipt, 2 revenue expenditure, 3 liability, 4 asset.

All posted journal lines remain immutable; corrections continue to use reversal and a new voucher, preserving the audit trail.

