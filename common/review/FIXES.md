# Fix log: review findings applied to the prototype

Branch: `v2-review-fixes`. Findings come from `ISSUES.md` (DH-001 to DH-068) and `ISSUES_RT.md` (RT-I01 to RT-I53).
Status: **Fixed** = changed and exercised in a real browser. **Partly** = the main risk is closed, a named piece is left. **Open** = not changed.

## Fixed

| ID | What changed |
|---|---|
| DH-001, RT-I28 | Allergy check matches by drug class (penicillin, sulfa, NSAID and others); a written override reason is needed. A dose check against weight (child) or adult limits stops the prescription unless a reason is written. Both can be switched off in Setup stage 11. |
| DH-002 | Setup home (stage 1) is no longer a task, so a finished setup can request go-live. |
| DH-003 | Vitals are range-checked before saving. |
| DH-004, RT-I17 | Registration has an allergy field; the consultation screen lets staff change it (who and when kept). A new patient shows "Not recorded" and cannot be signed until it is recorded. |
| DH-005, 029, 033 | Mobile 6 to 9, age 0 to 120, date of birth limits, name pattern, gender must be chosen, age computed from the full date, date of birth stored. |
| DH-006 | Registration fee must be above 0 and at most Rs 50,000. |
| DH-007, RT-I33 | Lab results reject impossible values, show unit and reference range with a High or Low flag, and can be amended with a reason. Reference ranges exist for 5 tests only. |
| DH-008, RT-I06 | Stock is per clinic. Dispensing deducts the earliest-expiry unexpired batch; receiving a purchase order adds stock. |
| DH-009 | A shortage can be dispensed in part (in-stock quantity goes out, the rest is marked not available, the doctor is told, the bill follows). There is no substitute picker. |
| DH-010, RT-I30, RT-I38 | One case-insensitive cash test everywhere; owner "Collections by mode" uses real payments; the invented waiting-time chart was removed. |
| DH-011 | Admin home tiles Completed and Checked in open lists with the same count. |
| DH-012 | Duplicates screen finds real pairs; merge moves visits, combines allergies and is audited. |
| DH-013 | Withdrawing consent updates the patient and open visits; declining needs a reason; who, when and why are shown. |
| DH-014, 015 | Freeze, restore, flag pause and disable, and rollback ask for a reason and are logged; a frozen clinic shows a notice. |
| DH-016, 017 | Over-limit discounts go to the approvals queue; refunds are capped, posted to the bill, and cannot be self-approved; Front desk and Billing have a Requests screen to raise refunds. |
| DH-018 | An unknown role shows Not allowed. See Partly. |
| DH-019 | Front desk and billing no longer see clinical text on queue cards or diagnoses on the patient file. |
| DH-020 | Phone bookings have a date (not in the past), block the same mobile twice on a day, ask which slot to move to, and confirm a cancel. |
| DH-021 | Emergency cart: status per item (OK, missing, expired, low) with a note; exceptions can be signed and are reported. |
| DH-022 | Diagnosis is a search box with 32 common ICD-10 codes and a free-text route that needs a reason. |
| DH-023, 038 | Dose above zero and duration 1 to 365 days required; formulary grown from 5 to 14 medicines; route and more frequencies; repeating a medicine asks for a reason. |
| DH-024 | Messages survive the page re-draw. |
| DH-025 | Typing in plain text fields no longer re-draws the form, so focus and typed text stay. |
| DH-026 | Stage 4 needs Commit all switches. |
| DH-027 | Phone bottom bar has a More menu that reaches every item. |
| DH-028 | Revoke asks first, keeps the person as Inactive, and refuses to remove the only owner. |
| DH-030 | Same name plus date of birth is also flagged as a duplicate. |
| DH-032 | Guardian name and phone are required for a patient under 18. |
| DH-034, RT-I16 | The reason for visit becomes the Subjective note; the doctor sees every recorded vital. |
| DH-037, RT-I07 | Handover needs all four parts, records who sent and who acknowledged, and blocks self-acknowledgement. |
| DH-039, RT-I01, RT-I02 | PIN hint removed, three tries then locked, and an Add addendum action after signing. |
| DH-040, RT-I18 | Checkout needs a zero balance or credit; the follow-up date is validated, stored, and becomes a booking. |
| DH-041, RT-I13 | A booking check-in links to an existing patient by mobile; otherwise it opens a flagged incomplete record. |
| DH-042 | The start form validates each field; a hospital goes to a waitlist with no trial clinic. |
| DH-043, 044, 046, RT-I46, RT-I53 | Setup stage rules: phone (mobile or landline), emergency numbers 102, 108, 112, pincode, city, name length, GSTIN pattern, "today or later", catalogue prices, doctor with a council number, and signer name. Stage 13 now checks what is inside the stages, not only the Done flags. |
| DH-045 | The next stage after a Done stage is the next real stage. |
| DH-047 | A role with no duties says so and links to Roles and access. |
| DH-048 | Fees, Observation and Emergency cart menu items follow their own switches. |
| DH-049 | Verifying a payment needs the bank reference and a confirmation; the verifier is logged. |
| DH-050 | Duplicate leave requests are refused. |
| DH-051 | Standards status text says Partial where only a shortlist exists. |
| DH-052, 053, 056, 065 | UTF-8 declared (no more broken characters), doctype and viewport added, a title per screen, a favicon, a skip link. |
| DH-057 | Offline banner, readable queue text, Esc closes the dialog. |
| DH-058 | The clinic name prints on every page. |
| DH-059, RT-I05 | Emergency start asks for a reason and creates a review item. |
| DH-061, 062 | Patient search ignores spaces and +91 and finds reversed names; payment modes have proper names. |
| DH-063 | Dates in the audit log use the Indian format; the PIN hint is gone. |
| DH-064 | Completed steps carry a tick; the logo text uses the darker teal. |
| DH-066 | Page-not-found blocks with a back link. |
| DH-067 | Expense amounts have an upper limit. |
| RT-I03 | Closing the day lists unsettled bills and needs a note to close with them open. |
| RT-I21 | Registration and booking check-in are refused while the desk is closed. |
| RT-I27 | The consent wording version is stored with each consent. |
| RT-I29 | Medicine bill quantity is dose x frequency x days. |
| RT-I31 | Weight is required under 12 and shown in the patient banner. |
| RT-I32 | A minor's consent keeps the guardian name and relationship. |
| RT-I39 | Audit entries carry who did it, and optional before and after; the table shows them. |
| RT-I40 | A pre-registration is stored whole, listed for the front desk, and can be verified or rejected with a reason. |
| RT-I41 | Pre-registration errors keep the typed values. |
| RT-I44 | Billing and Front desk have a Requests screen. |
| RT-I45 | Multi-branch has a branch list in Setup stage 3, a branch on staff, patients and visits, and branch checks in readiness. Stock, legal papers and reports are not yet split per branch. |
| RT-I47 | Stage 11 has editable safety rules that the app enforces (allergy stop, dose stop, weight rule, critical lab list text) and needs all four sign-off items plus the physician. |
| RT-I49 | Stage 12 needs the typed signer name, not only the tick boxes. |


## Added in the last batches

| ID | What changed |
|---|---|
| DH-031 | Consent given at registration is shown as given; the button says Confirm and continue. |
| DH-035, 036 | Respiratory rate, height, BMI and an Escalate-now tick at triage; observation checks diastolic against systolic and uses the clinic's own limits. |
| DH-060 | Up and Down buttons reorder setup stages without a mouse. |
| RT-I09 | A payment taken in the wrong mode can be reversed with a reason; the original entry is kept. |
| RT-I11 | A released result shows its time; a critical result needs a recorded call with read-back. |
| RT-I12 | Only the doctor role can sign a prescription. |
| RT-I14, I15, I42 | Duplicate check ignores vowels and spacing and compares age and an alternate phone, with a clear register-anyway tick; a patient with no phone gives a contact person. |
| RT-I19, I20 | Booking screens have working Reschedule and Cancel; the lab slip buttons appear only for doctor, nurse and front desk and work. |
| RT-I22 | New Insurance and claims screen: insurer, policy, claim amount, status history, and a paid claim posts a payment. |
| RT-I23 | The patient file lists current medicines from signed prescriptions and keeps referrals with a reply status. |
| RT-I24 | New Complaints screen with owner and outcome, counted in the month-end report. |
| RT-I25 | New Month-end report: billed, collected, GST in bills, stock value, collections by mode, fees by doctor. |
| RT-I26 | New Stock transfers screen; a transfer leaves on send and enters only on receive. |
| RT-I34 | A specimen gets a label code, collector and time at collection. |
| RT-I35 | Invoices have a number and the clinic GSTIN. |
| RT-I36 | The doctor can acknowledge a triage alert; who and when are shown. |
| RT-I43 | Pharmacist menu has Stock (batch, expiry, reorder flag, recall by batch) and Returns. |
| RT-I48 | Setup stage 10 has invoice and prescription footers with variables and a live preview. |
| RT-I50 | A doctor added in stage 2 becomes a staff record, and a council number is required. |
| RT-I52 | Catalogue items carry a unit, pack or sample type and a validity in days. |

## Open (what is left)

- DH-018 real sign-in: one role can still open another role's address (needs a login service).
- DH-054, 055: touch targets and long-text wrapping were improved in the CSS, not measured screen by screen.
- DH-068 Tamil coverage: left out on purpose (the Tamil dictionary was excluded from this review).
- RT-I04: paediatric dose limits exist for 11 medicines only; no full weight and age formulary.
- RT-I08, I10: the handover alert is on the owner home; approval is by role, not by named user.
- RT-I37: touch targets as above.
- RT-I49, I51: stage 12 keeps a typed name, not a downloadable signed agreement; stage 5 file upload is still simulated and PAN and fire NOC are not asked.
- Stock, legal papers and reports are not split per branch for multi-branch clinics.

## Setup path checked end to end

A new clinic was taken through the start form, trial, password, all 13 setup stages with valid data (no shortcut flags), go-live request, platform approval, and then opened as a live clinic (14 role screens, none broken).

## Partly fixed

- **DH-018 role guard.** An unknown role is blocked. One role can still open another role's address, because the prototype has no real sign-in; that needs a login service.
- **DH-054, 055 touch targets and long text.** Larger touch targets and text wrapping were added in the CSS; not measured screen by screen.
- **RT-I09, I10, I12 payment reversal and approver identity.** Self-approval is blocked by role; per-user identity and a payment reversal screen are not built.
- **RT-I48, I50, I51, I52 stages 10, 9, 5, 8.** Validation is stricter, but there is no form template builder, no single staff list, no real file upload and no extra catalogue fields.

## Checks run

The edited prototype was served locally and driven in Chrome after every batch with no script errors. Checks included: a full patient journey (register to checkout, with a follow-up booked), a visit to 97 role screens and 64 admin screens across four sample clinics with none broken, allergy and dose stops with written reasons, stage validators, branch registration, stock deduction and shortage, freeze and restore, consent withdrawal, duplicate merge, and the phone menu. Not run: the full RT-01 to RT-172 and E2E-01 to E2E-16 scenario set, and Tamil printing.

## Full scenario run (RT-01 to RT-172, E2E-01 to E2E-16)

Full results are in SCENARIO_RESULTS.md. Test scripts are in the scenario-tests folder. Result of the latest full run on this branch:

| | PASS | PARTIAL | FAIL | GAP |
|---|---|---|---|---|
| RT-01 to RT-172 | 166 | 2 | 0 | 4 |
| E2E-01 to E2E-16 | 16 | 0 | 0 | 0 |

The first full run gave 39 PASS, 64 PARTIAL and 63 FAIL for the RT set. 143 of the 188 scenarios were played as behaviour in the running app (141 pass fully); the rest confirm that the screen or code is present.

The two partial scenarios are RT-161 (data does not survive a browser refresh, because the prototype keeps data in browser memory only) and RT-172 (checked in Chrome at desktop, tablet and phone widths with no sideways scrolling and every control at least 44 px on tablet and phone; not tested in Microsoft Edge or on a real device). The four gaps are the items the build notes already list as not built: AI scribe, OCR, telemedicine, support access sessions and data import.

Added in the last rounds: consumables that reduce stock, tube label check at the lab, restricted-register count with reasons, strips and loose tablets, scheduled price changes, daily waste checks with a signature, stock held per branch, platform renewals with two-person approval, junior and senior platform levels, password reset trail and account lock with shared-login detection, reminders that name each patient, patient reviews with a public reply, PAN and fire certificate in setup with real file type and size checks, a downloadable signed agreement, a wait-time alert setting, and larger touch targets.

Still not possible in the prototype (needs the real build): a real sign-in so that one role cannot open another role's address (DH-018), data surviving a refresh, real SMS and WhatsApp delivery, and testing on Microsoft Edge and real devices.

## Design system v1.0 and real logo
- Tokens from "Docto Heal Design System" applied: Navy 700 #16215c, Teal 500 #14b8a6 with full text-contrast rules, neutrals, five status tones, Figtree (bundled in `fonts/`), exact type sizes, radii (nav 8, controls 10, cards 12, pill), flat bordered cards, press scale 0.98, 2 px teal focus ring, disabled at 45%.
- Navy 800 sidebar (220 px) whose active item inverts to white; grey table header band; filter tabs fill Navy 800; chart colours from the navy and teal ramps.
- Real `logo.png` and `logo-icon.png` (copied to `assets/`) replace the typed wordmark on the app bar, home page, patient screens and the favicon.
- The design-system page (`#/ds`) now describes these tokens.
- Scenario suite re-run after the restyle: no change (RT/E2E 182 pass, 2 partial, 4 gaps).
