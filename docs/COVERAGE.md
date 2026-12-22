# Workflow coverage — Accountant Edition 1.3.7

Aligned with the Maharashtra ULB Financial Management (Account) Module reference guide (`financial-managment-system draft.pdf`) and the prescribed **Form No. 64 / नमुना क्रमांक ६४** (*Payment Voucher for Works and Supplies*, Rules 147–156, 181, 208, 270, 467, 475) from the earlier Municipalaccounting edition, adapted for **single-accountant, completely offline** desktop operation with **no multi-user forwarding or approval queues**.

| Reference PDF section | This edition (v1.3.3) |
| --- | --- |
| Prescribed Form No. 64 (EN & MR) | Full Parts A, B & C, Qty/Rate/Unit/13-digit Account Code items, Deductions & Recoveries, Deduction Master presets, optional net-to-rupee rounding, English & Marathi amount-in-words, live Budget Provision / Prior Bills / Balance, Measurement & Stock Book refs, statutory certificates, physical signature blocks (HOD, Internal Auditor, Accounts, Chief Officer, Books of Accounts JV cert, Head of Cash, Receiver + Stamp box), blank EN/MR printable forms, and atomic Bill / Direct Payment posting |
| §4 Accessibility (font size) | `A- / A / A+` text-size toggle in header |
| §5.1–5.5 Function / Object / Fund / Sub-ledger masters | Exact 437 Excel 13-digit heads (leading zeros & Marathi names preserved), automatic segment badges (`Fn / Obj / Fd / SL`), type filter, add/edit new heads, Funds & Schemes |
| §5.6–5.7 Bank account & cheque book masters | Separate bank identities, ledger mapping, cheque series, stop payment & replacement cheque reservation |
| §5.9–5.11 Advance / Deduction / Deposit masters | Dedicated master tabs linked to exact 13-digit Excel codes with Percentage / Fixed rate basis |
| §5.13–5.14 Backdated entry & bill payment days | Configurable in Backup & Settings; enforces max backdated entry days and computes bill due dates |
| §5.15 Vendor master | Vendors / parties with address, contact, email, PAN/GST, bank/IFSC |
| §5.16 Voucher templates | Reusable debit/credit templates with one-click load into voucher entry |
| §6.A Budget (Estimation, Approval ref, Revised, Supplementary, Re-appropriation) | Single-accountant tabs for Allocations (`Budget A`, Previous Actual auto-computed, stage & resolution ref), Supplementary, and atomic Re-appropriation |
| §6.B Collection & receipt reversal | Receipt entry, receipt reversal (retained opposite entry), and Receipt Reversal Report |
| §6.C Vouchers (Bill, Bill payment, Direct payment, Stop payment, Replacement, TDS ack, Journal) | Full balanced double-entry posting, deductions, cheque controls, Stop Payment / Replacement, TDS Deposit Acknowledgement |
| §6.D Deposit slips, Cheque dishonour, Bank reconciliation | Cash / Contra / Petty Cash / Cheque-DD deposit slips, Cheque Dishonour entry (with optional receipt auto-reversal), and Bank Reconciliation |
| §6.H–6.M & §7 Registers (Grants, Investments, Loans, Deposits & Forfeiture, Advances) | Dedicated registers for all five modules; Deposit Forfeiture optionally posts a balanced Journal voucher |
| §9 Reports | **27 reports** (including Form No. 64 Register) + Bank Reconciliation report with filters, Print, and CSV export |
| Backups & period controls | Local `.ulbbackup` full backup/restore (with pre-restore safety copy), closing period, immutable edit trail, single accountant login |

Intentionally excluded / not in offline single-user edition:
- Online citizen portal, online payment gateway, multi-user employee/HOD/CO forwarding queues
- External cloud sync / legacy MahaULB server porting

## Terminology used in the screens

- **Fund / accounting source**: the ledger and cash/bank source, such as General Fund.
- **Scheme / programme (yojana)**: the programme under which work or a receipt is planned.
- **Grant name**: the sanction/receipt record for approved or received grant money.

The three are deliberately separate. A grant and its related vouchers carry both
the fund and scheme so expenditure cannot be assigned to another scheme by
accident. The PDF manual's online approval, multi-user forwarding, and portal
workflows are not part of this offline single-accountant edition; the accounting
masters, journals, registers, reports, and Form 64 workflow are implemented.
- File attachment upload binaries and statutory PDF TDS Form 16A certificate e-filing layout
- Automatic depreciation/interest accrual calculation engine and Marathi translation of English UI chrome (all 437 Marathi head descriptions are preserved and print cleanly).

