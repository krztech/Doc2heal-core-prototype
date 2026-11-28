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

## Not changed yet (next batches)

DH-004 allergy entry field, DH-007 lab units and ranges, DH-008 per-clinic stock, DH-009 partial dispense and substitutes, DH-011 admin tiles, DH-012 duplicate list and merge, DH-013 consent register, DH-014 and DH-015 platform confirmations and logs, DH-018 role-based route guard, DH-019 onwards, and all RT-I items.

## Checks run

Opened the edited copy in Chrome: no script errors; allergy conflict asks for a reason and records it; `isCash` accepts "cash" and "Cash"; readiness no longer lists stage 1. Not run: the full RT and E2E scenario set.
