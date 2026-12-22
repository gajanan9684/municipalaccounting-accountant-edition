# Municipalaccounting Accountant Edition

Version 1.3.7

A separate, offline Windows accounting application for one accountant in an urban local body. It does not share a database or require the original Municipalaccounting installation. There are no departmental forwarding or officer approval steps.

## Start

Extract the complete Windows ZIP to a writable folder and open **Municipalaccounting-Accountant.exe**. Microsoft Edge is required. The included Node.js runtime starts the application on this computer only at `http://127.0.0.1:41864/`.

On first launch, enter the ULB name, accountant name, username and a password of at least 12 characters. No default user or sample accounts are included. Record the password safely; the initial release does not provide password recovery.

## Initial setup

1. Under **Budget & account heads**, review the imported chart. All 437 source codes, Marathi names and source row references are retained. Classification is derived from digit 4, the first object-code digit: 1 = revenue receipt, 2 = revenue expenditure, 3 = liability, 4 = asset.
2. Use **Add head** to create a new 13-digit head. Function (3), object (4), fund (2) and sub-ledger (4) parts can be entered separately. These parts compose the code; existing codes keep leading zeros. New heads must use 1, 2, 3 or 4 as the first object-code digit; account type and budget category are generated automatically.
3. Add funds, schemes, parties and bank accounts. Each bank account has its own identity and balance even when multiple bank accounts share one account head. Missing bank/cash/equity heads can be added without importing the old application's chart.
4. Enter balanced **Opening** vouchers for assets, liabilities and equity. Bank lines require the individual bank account.
5. Add or revise budget allocations for the financial year. The four budget categories are Revenue receipt, Revenue expenditure, Capital receipt and Capital expenditure. Balance sheet heads can be kept outside those categories. Revisions retain history, including reductions below actual expenditure.

## Everyday entries

- **Grant sanction:** Record the sanction reference, nature, authority, period, amount, fund and scheme under Grants. This is a control record, not a cash receipt.
- **Grant receipt:** Choose Receipt, select the grant, debit the receiving bank/cash and credit the applicable receipt head. The grant fills its fund and scheme. Cumulative receipts may not exceed sanction.
- **Direct payment:** Debit gross expenditure/asset; credit the bank for net payment and separate deduction heads where required. Grant expenditure is based on the gross expense, not only the bank payment.
- **Bill and payment:** Book a Bill by debiting expenditure/asset and crediting payables/deductions. Later use Bill payment and select that bill to debit its outstanding payable head and credit bank. The second entry does not repeat the expenditure. Different payable heads are settled within their own outstanding amounts.
- **Journal:** Enter balanced adjustments, accruals and non-bank entries, including advances, deposits, loans and investments under the appropriate heads. Their balances and activity remain in the general ledger.
- **Contra:** Transfer between bank and cash accounts.
- **Grant return:** Select the grant, debit the applicable return/receipt head and credit bank. The return may not exceed the unutilised grant.
- **Cheques:** Register the bank's six-digit cheque series first. In a paying voucher select Cheque mode, its bank and an available number. A cheque remains used even after reversal, to prevent re-issue by mistake. Use a new valid cheque for a replacement.

Keyboard shortcuts: **Alt+R** receipt, **Alt+P** payment, **Alt+J** journal, **Alt+C** contra.

## Corrections and controls

Open a voucher from the day book. **Reverse / correct** creates the opposite entry and retains the original with a reason. Use **Copy to new voucher** to post the corrected replacement. A paid bill must have its payment reversed before the bill itself. Master edits show revision counts and before/after values under Edit trail. Posted ledger lines cannot be overwritten or deleted.

Use Bank reconciliation to record statement clearing dates. The screen shows book balance, net uncleared entries and expected statement balance. Closing a period prevents entries and reversals dated in that period.

Accounting safeguards in v1.3.7 reject receipt credits to inappropriate heads, require revenue grants to use revenue-receipt heads and capital grants to use liability heads (digit 3), and block expenditure that exceeds an existing budget allocation for the same head, fund and financial year. Monetary values are stored as integer paise, preserving up to two decimal places without silent rounding. The first object-code digit (digit 4 of the 13-digit head) automatically determines classification: 1 revenue receipt, 2 revenue expenditure, 3 liability, and 4 asset.

## Reports and backup

The app includes a day book, general ledger, cash book, individual bank book, trial balance, income and expenditure, balance sheet, receipts/payments, bill/outstanding register, grant register, budget actuals and audit trail. Use Print or Export CSV on the selected screen. Report filters cover dates, fund and scheme. Amounts remain on one line.

Back up regularly under **Backup & settings**. The `.ulbbackup` file contains the complete SQLite database, including the accountant account. Keep it private. Restore verifies the file and saves a safety backup in `data/backups` before replacing the current database. Sign in with the account from the restored backup. To move computers, use the clean app package and restore your backup after initial setup.

## Source and development

With Node.js 24 or later, run `npm start`. There are no npm runtime dependencies or external fonts, scripts or online services. Run `npm test` for accounting and HTTP backup/restore checks. Windows launcher source is in `tools/Launcher.cs`. `tools/package.ps1` creates a clean distributable using an existing official Node.js runtime folder.

The chart is imported from the user-supplied `Budget_Preparation_Budget_wiseBULD.xlsx`, sheet `Budget Wise`, rows 5–441. Workbook amounts were not imported as live opening balances or allocations. The supplied financial-management user guide was used to identify workflows; its original PDF and local extraction are not included in the distribution. See `docs/COVERAGE.md` for the exact implemented scope.

