# Fix log: review findings applied to the prototype

Branch: `v2-review-fixes`. Source of findings: `ISSUES.md` (DH-xxx) and `ISSUES_RT.md` (RT-Ixx).
Status key: Fixed (changed and smoke-tested), Open (not yet changed).

## Batch 1

| ID | What changed | File | Status |
|---|---|---|---|
| DH-002 | Stage 1 (Setup home) is no longer a stage to complete: new clinics start with it done and the readiness list skips it. Go-live can now be requested. | `js/engine.js` | Fixed |
| DH-001 | Allergy check matches by drug class (penicillin, sulfa, NSAID, cephalosporin, macrolide) as well as by name. A conflict asks for a written reason (min 5 characters); the override and the stop are both written to the audit log and the visit log. | `js/engine.js`, `js/daily.js` | Fixed |
| DH-003 | Vitals are range-checked before saving (pulse 20-250, temperature 85-110 F, SpO2 30-100, BP like 120/80 with systolic above diastolic). Bad values are not saved and the patient does not move on. | `js/daily.js` | Fixed |
| DH-005 | Mobile must start 6-9. Age must be a whole number 0-120. Date of birth cannot be more than 120 years ago. | `js/daily.js` | Fixed |
| DH-006 | Registration fee must be above 0 and at most Rs 50,000. | `js/daily.js` | Fixed |
| DH-010 | One cash test (`isCash`, case-insensitive) used by Billing, End of day and Admin home. Admin home "Collections by mode" now sums real payments. The invented waiting-time chart was removed. | `js/engine.js`, `js/daily.js`, `js/setup.js` | Fixed |
| DH-016 | An over-limit discount now creates an item in the approvals queue (who, amount, reason) and is applied to the bill when approved. A discount larger than the bill is refused. | `js/daily.js`, `js/extras.js` | Fixed |
| DH-017 | Refunds are capped at paid minus earlier refunds. An approved refund is posted to the bill as a negative payment. The person who raised a request cannot approve it (except the owner role). Front desk and Billing still have no Refund menu. | `js/extras.js` | Partly fixed |
| Payments | Payment amounts accept at most 2 decimal places. | `js/daily.js` | Fixed |


## Batch 2

| ID | What changed | File | Status |
|---|---|---|---|
| DH-004 | Registration has a Known allergies field; the consultation screen has an editable Allergies box with who and when, written to the audit log. | js/daily.js | Fixed |
| DH-018 | An unknown role in the address shows Not allowed instead of opening the owner screens. Blocking one role from another role's screens needs real sign-in, which the prototype does not have. | js/ui.js | Partly fixed |
| DH-023 | Dose must be above zero; duration must be 1 to 365 days. Both are required. | js/daily.js | Fixed |
| DH-024 | A message is shown again after the page re-draws, so it is no longer erased. | js/ui.js | Fixed |
| DH-026 | Stage 4 can only be marked done after Commit all switches. | js/setup.js | Fixed |
| DH-028 | Revoke asks first, keeps the person as Inactive, and refuses to remove the only owner. | js/setup.js | Fixed |
| DH-007 | Lab results reject negative or impossible values, show unit, reference range and High/Low flag, and can be amended with a recorded reason. Reference ranges are a short list for 5 tests only. | js/daily.js | Fixed |

## Batch 3

| ID | What changed | File | Status |
|---|---|---|---|
| DH-008 | Each clinic has its own stock. Dispensing deducts from the earliest-expiry unexpired batch; if stock is short, dispensing is blocked with the item and the shortfall. Receiving a purchase order adds stock. | js/daily.js, js/extras.js | Fixed |
| DH-011 | Admin home tiles Completed and Checked in open lists with the same count. | js/daily.js, js/setup.js | Fixed |
| DH-012 | Duplicates screen finds real pairs (same name or same mobile). Merge moves the visits, combines allergies, removes the duplicate record and is audited. Not the same person is remembered. | js/extras.js | Fixed |
| DH-013 | Withdrawing consent marks the patient and blocks open visits. Declining asks for a reason. Each request shows who handled it, when and why. A separate consent register screen is not built. | js/extras.js | Partly fixed |
| DH-014 | Freeze asks for a reason, is enforced (the clinic shows a frozen notice), and freeze and restore are logged with who, when and why. | js/extras3.js, js/ui.js | Fixed |
| DH-015 | Pause, Disable and Roll back ask for a reason and are logged. | js/extras3.js | Fixed |

## Still open

DH-009 partial dispense and substitutes (only a stock block was added), DH-019 clinical text hidden from front desk, DH-020 booking dates and reschedule, DH-021 crash cart status per item, DH-022 diagnosis search, DH-025 form focus loss, DH-027 phone menu, DH-029 onwards (Medium and Low), and all RT-I items (RT-I01 to RT-I53), including the setup-stage items such as multi-branch (RT-I45).

## Checks run

The edited prototype was served locally and driven in Chrome after each batch: no script errors. Checked: allergy stop with reason, dose and duration rules, registration and vitals rules, stage 1 readiness, role Not allowed, toast kept after redraw, revoke of the only owner refused, stock deduction and shortage block, frozen clinic notice and log, tile counts against lists, duplicate merge, consent withdrawal. Not run: the full RT and E2E scenario set.
