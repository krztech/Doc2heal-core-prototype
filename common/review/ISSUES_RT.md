# DoctoHeal real-time scenarios: issues found (batch 1, partly done)

Run on 28 Nov 2026 in Chrome 158, driven by script, at `http://localhost:5056/clinic-app/index.html`. Addresses are the part after `#`.
**Status: only the first batch is done.** It covers the mistake-capture points of RT-01 to RT-29 that could be settled with a few live tests and a read of the code. RT-30 to RT-172 and E2E-01 to E2E-16 are not run yet (see the end).
Each issue is **Tested** (I did it in the browser) or **Read only** (settled from the code, not clicked). Nothing in `prototype/`, `flows/` or `Documents/` was changed.
These issues are new. Items already in `ISSUES.md` (allergy warning, vitals ranges, fee amounts, dispense not changing stock, refund and discount approvals, break-in by URL) are not repeated here.

The common cause behind most of these: the clinic keeps **one audit list** (`cfg.audit`) that records stage moves and a few setup events. It has no old value, new value, reason or approver. Many "must capture" rows in section 0 therefore cannot be met.

---

## HIGH

### RT-I01 · High · Tested (scenario RT-08)
- **Where:** Annai (group), Doctor, Consultation, `/clinic/c101/doctor/ws/v103`.
- **Steps:** Click **Sign and lock** with PIN 1111 five times in a row. Then check the clinic audit list and the visit log.
- **What happened:** Each try showed "PIN does not match. Demo PIN is 4821." There was no lockout after three tries and no record of any failed try. The message also prints the correct PIN on screen.
- **What should happen:** Lock signing after three wrong PINs, and record each failed try with who and when. Never show the PIN.
- **Fix:** Count failed tries per user, lock for a set time, write each to the audit list, and drop the PIN from the message.

### RT-I02 · High · Tested (RT-08)
- **Where:** Doctor, Consultation after signing, `/clinic/c101/doctor/ws/v103`.
- **Steps:** Add diagnosis "Viral fever (B34.9)", PIN 4821, **Sign and lock**. Then look for any way to correct the diagnosis or note.
- **What happened:** The note locks (good), but nothing offers an addendum, a correction or an unlock-with-reason. A wrong diagnosis cannot be corrected at all.
- **What should happen:** An addendum or unlock-with-reason that keeps the original text and shows both versions with time and doctor.
- **Fix:** Add an "Add correction" action on signed notes that stores the new text beside the original with reason, doctor and time.

### RT-I03 · High · Tested (RT-18)
- **Where:** Annai, Billing, home, `/clinic/c101/billing/home` (Day close box).
- **Steps:** With 2 visits still at the Billing stage, enter counted cash 0 and a note, click **Close day**.
- **What happened:** The day closed, with the 2 open bills untouched. There is no reopen control and no warning about unsettled bills.
- **What should happen:** Open bills block the close or are listed for a decision. Reopening needs approval.
- **Fix:** Before `dayClose`, list visits not yet settled and require a choice, and add a reopen action that needs a second person.

### RT-I04 · High · Read only (RT-05, RT-58, E2E-02)
- **Where:** Front desk, Register patient, `/clinic/c101/front/register`; Doctor and Pharmacy dosing.
- **What happened:** Guardian consent is only demanded when the Setup switch "Guardian consent layer for a minor" is on. The guardian name field ("Attendant or guardian name") is optional, there is no relationship field, and nothing checks that the consenting person is that guardian. There is no weight in triage, no weight-based dose and no age-specific vitals or dose range.
- **What should happen:** Under 18 needs guardian name, relationship and consent from that person; doses are checked against weight and age.
- **Fix:** Make guardian name and relationship required under 18, store who consented, add weight to triage and a paediatric dose check.

### RT-I05 · High · Read only (RT-19, RT-20, E2E-05)
- **Where:** Any clinic, Emergency path and record access.
- **What happened:** No break-glass access exists (no reason screen, no repeated-access alert, no admin review list). The emergency button writes one audit line and no review task is created for the front desk or admin.
- **What should happen:** Emergency or restricted access needs a reason and creates a review item. Every shortcut is later reviewed.
- **Fix:** Add a reason dialog for emergency and cross-branch access, and push a "to review" task to admin.

### RT-I06 · High · Read only (RT-13, RT-14, RT-103, RT-104)
- **Where:** Pharmacy, `/clinic/c101/pharmacy/ws/<visit>`.
- **What happened:** **Dispense** marks every medicine done in one click. There is no quantity box, so "10 instead of 15" cannot happen or be caught. No expiry check blocks an expired batch, and there is no recall, quarantine or near-expiry list.
- **What should happen:** Dispense per line with quantity and batch; expired batches blocked; a recall finds who received a batch.
- **Fix:** Make dispense a per-line form with batch, quantity and expiry validation, and store batch on each dispensed line.

## MEDIUM

### RT-I07 · Medium · Tested (RT-10)
- **Where:** Nurse, Handover, `/clinic/c101/nurse/handover`.
- **Steps:** Fill only Situation ("Pt stable") and Assessment ("ok"), leave Background and Recommendation empty, click save.
- **What happened:** The handover saved and shows "Acknowledge as incoming". Only Assessment is required.
- **What should happen:** The Recommendation (and Background) must be filled, since the next nurse acts on it.
- **Fix:** Add the other three fields to the `hoSave` check.

### RT-I08 · Medium · Read only (RT-10)
- **Where:** Admin home.
- **What happened:** An unacknowledged handover creates no alert for the admin and no overdue state.
- **Fix:** Show handovers older than one shift without acknowledgement on the admin home.

### RT-I09 · Medium · Read only (RT-15, RT-120, RT-122)
- **Where:** Billing, `/clinic/c101/billing/ws/<visit>`.
- **What happened:** A payment cannot be corrected (wrong mode), reversed or amended. The only change is adding more payments. A price change after payment is not possible, but there is also no amendment route.
- **Fix:** Add "Correct mode" and "Reverse payment" with a required reason and original kept.

### RT-I10 · Medium · Read only (RT-16, RT-131)
- **Where:** Approvals (discount, refund, write-off).
- **What happened:** The approve action does not compare the requester with the approver. In this prototype the role comes from the address, so one person can raise and approve.
- **Fix:** Store the requester's user id and block the same id from approving.

### RT-I11 · Medium · Read only (RT-11, RT-12, RT-94, E2E-08)
- **Where:** Doctor, Results.
- **What happened:** No unread abnormal-result clock, no overdue alert after a set time, no escalation to the admin, and no critical-value phone log with read-back.
- **Fix:** Time-stamp each result when released, flag it overdue after a limit, and add a "critical value called" entry with read-back.

### RT-I12 · Medium · Read only (RT-08, RT-82)
- **Where:** Doctor, sign.
- **What happened:** The sign check compares only the PIN. There is no doctor identity, so "sign for another doctor" cannot be blocked and a locum cannot be shown as a second named doctor.
- **Fix:** Tie the PIN to a named doctor and check that doctor is assigned to the visit.

---

# PART 3: whole-application journeys (E2E), played as the cast

I ran **E2E-02 (Ravi, acute visit)** live in one continuous browser session at Annai (`c101`): phone booking by Priya, check-in, consent, fee, token, triage by Raju, consultation and signing by Dr Suresh, nurse, pharmacy by Selvi, billing by Arun, check-out and close. The in-house lab is off at Annai (tests go out as a slip), so the specimen, result and amendment steps (13 to 15) were **not** run. The other 15 journeys were **not run live**; for them I only searched the code for the screens they need and list what I could not find, marked **Read only**. Hand-off times were not measured; clicks are noted where counted.

Each issue has: Journey and step, Type (FAULT or MISSING ITEM).

## HIGH

### RT-I13 · High · Tested · FAULT · E2E-02 steps 3 to 4 (Priya, check-in from a booking)
- **Where:** Annai, Front desk, Bookings then the visit screen, `/clinic/c101/front/bookings` and `/clinic/c101/front/ws/<visit>`.
- **Steps:** Book "Ravi", mobile 9841122334, reason "Fever 3 days" by phone (Phone bookings). Open Bookings, click **Check in** on Ravi (3 clicks in all). Then tick consent, **Save and verify**, **Collect** the fee, **Check in and issue token**.
- **What happened:** The new chart has age 30, sex "?", **no mobile**, ID "(pending)". The booked mobile and reason were not carried over. The visit then went through consent, fee, check-in, triage and the doctor with these made-up details. No screen lets Priya complete the identity, and no duplicate search ran.
- **What should happen:** The booking's name, phone, doctor and reason carry over. Age and sex are asked before the visit continues. A search for an existing chart runs first.
- **Fix:** In `bkIn`, copy the booking's mobile and reason, open the registration form for the missing fields, and run the duplicate check.

### RT-I14 · High · Tested · FAULT · E2E-02 step 4 (Mohan, Priya)
- **Where:** Front desk, Register patient, `/clinic/c101/front/register`.
- **Steps:** Register "Ravi Test" age 41 and leave Gender untouched.
- **What happened:** Saved as **F** (female). The Gender list starts at F, so a man registered in a hurry is silently female, and sex-based checks and printouts follow.
- **What should happen:** Gender must be chosen; no default.
- **Fix:** Add an empty first option and make Gender required.

### RT-I15 · High · Read only · FAULT · E2E-02 steps 4 and 21 (Mohan, "Ravikumar")
- **Where:** Front desk, Register patient.
- **What happened:** The duplicate check runs only when the **mobile number is identical** (code: `p.mobile===m`, then name or age). "Ravikumar" with a new phone number shows no warning and creates a second chart. With the same phone the warning does appear (seen live with "Ravi Kumar").
- **What should happen:** Compare name (spelling-tolerant), age and locality as well as phone, and warn on a close match.
- **Fix:** Add a fuzzy name plus age match (and alternate phone) to the duplicate check.

### RT-I16 · High · Tested · FAULT · E2E-02 steps 9 to 11 (Raju to Dr Suresh)
- **Where:** Nurse triage then Doctor consultation, `/clinic/c101/nurse/ws/<visit>`, `/clinic/c101/doctor/ws/<visit>`.
- **Steps:** Nurse enters BP 118/76, pulse 88, temperature 38.5 (a Celsius value typed in the °F box), SpO2 98, chief complaint "Fever". **Save triage and hand off**. Open the doctor's screen.
- **What happened:** (a) 38.5 was accepted with no unit challenge. (b) The doctor's Objective line shows only "BP 118/76, SpO2 98". **Pulse, temperature and the chief complaint are not shown to the doctor** (code prints only `bp` and `spo2`). A fever patient's temperature never reaches the doctor.
- **What should happen:** All vitals and the complaint show to the doctor; implausible values are challenged.
- **Fix:** Print every vital and the complaint in the doctor's header and fill the Subjective box from the complaint.

### RT-I17 · High · Tested · FAULT · E2E-02 step 9 and E2E-07 step 1 (Raju skips allergy)
- **Where:** Doctor header, `/clinic/c101/doctor/ws/<visit>`.
- **What happened:** The triage screen never asks about allergy, yet the doctor's header says "Allergy: None" for every new patient. "None" reads as a checked answer.
- **What should happen:** Show "Not asked" until someone records it, and block signing until it is recorded.
- **Fix:** Default allergy to "Not recorded" and add a required allergy question to triage.

### RT-I18 · High · Tested · FAULT · E2E-02 step 19 and E2E-03 month 3 (Priya, Dr Suresh)
- **Where:** Front desk, Check-out, `/clinic/c101/front/ws/<visit>`.
- **Steps:** At check-out leave or change the follow-up date field (it shows 2026-12-03), click **Hand out, set follow-up and close**.
- **What happened:** The date is **never saved** (the field is not read anywhere in the code). No booking is made, no reminder, and the handout always says "Follow-up in 7 days". The doctor's follow-up list cannot show it.
- **What should happen:** The chosen date becomes a follow-up booking with a reminder visible to the doctor and the front desk.
- **Fix:** Read `#fu` in the close action, store it on the visit and create a booking and reminder.

## MEDIUM

### RT-I19 · Medium · Tested · FAULT · E2E-02 step 1 and RT-04 (Priya)
- **Where:** Front desk, Bookings, `/clinic/c101/front/bookings`.
- **What happened:** The button **Reschedule or cancel** on every booking only shows "Prototype: this action … comes in a later build step". (Phone bookings has working Reschedule and Cancel.) Booking rows also have no reminder status, so "did the reminder go?" cannot be answered.
- **Fix:** Point the button to the Phone bookings reschedule and cancel actions, and store reminder status on each booking.

### RT-I20 · Medium · Tested · FAULT · E2E-02 steps 8, 17, 18 (Dr Suresh, Selvi, Arun)
- **Where:** Nurse, Pharmacy, Billing and Check-out screens.
- **What happened:** Every one of these shows **Print slip or PDF** and **Send to partner lab by WhatsApp**, which only give the "later build step" message. A partner-lab WhatsApp button on a bill or at check-out is out of place.
- **Fix:** Show each button only on the screen where it applies and when it works.

### RT-I21 · Medium · Tested · FAULT · E2E-02 step 4 (Priya, desk closed)
- **Where:** Front desk, Register patient after Day close.
- **What happened:** With the desk closed, **Register** still created the chart and a visit; the visit page then says "Blocked: The desk is closed for the day". The patient exists with nowhere to go.
- **Fix:** Check the desk state before saving the registration.

### RT-I22 · Medium · Read only · MISSING ITEM · E2E-03, E2E-06 (Meena, Mr. Gopal)
- **Where:** Registration, Billing, Reports.
- **What happened:** I found no screen or field for insurer, policy, eligibility check, pre-authorisation, claim status, short settlement, employer or corporate contract rates, or a monthly corporate invoice. The Fees screen only covers the clinic's own fee policy. E2E-03 months 1 and 6 and all of E2E-06 cannot be played.
- **Fix:** Add insurer and policy fields at check-in, a claim record with status history, and a corporate invoice.

### RT-I23 · Medium · Read only · MISSING ITEM · E2E-03 months 2 to 5 (Dr Imran)
- **What happened:** I found no active-medication list across visits, no result trend across visits, and no referral letter with a tracked reply (the word "referral" appears once in the code). A second doctor cannot see what Meena is on or how her values moved.
- **Fix:** Add a "current medicines" list built from the latest signed prescriptions, a results trend, and a referral record with status.

### RT-I24 · Medium · Read only · MISSING ITEM · E2E-16 (Mrs. Fathima)
- **What happened:** No complaint register (no owner, due date, outcome) and no report line for it. A refund can be requested, but the complaint, the wait time and the substitution cannot be linked to it.
- **Fix:** Add a complaint log linked to the visit, with owner and outcome, shown in the admin report.

### RT-I25 · Medium · Read only · MISSING ITEM · E2E-11 (Arun, Dr Anitha)
- **What happened:** I found no doctor-share calculation, no GST summary report, no supplier invoice matching and no month-end close. Month-end reconciliation cannot be done in the app.
- **Fix:** Add a month-end report set (sales by mode, GST, doctor share, stock value) from the day records.

### RT-I26 · Medium · Read only · MISSING ITEM · E2E-14 (group clinic)
- **What happened:** I found no stock transfer between branches (the word "transfer" appears only for "bank transfer"). A medicine moved between branches cannot be recorded or shown as in transit.
- **Fix:** Add transfer out and transfer in entries that must match.

### RT-I27 · Medium · Read only · FAULT · E2E-09 (consent versions)
- **What happened:** The consent text says "wording version 1", fixed in the code. Changing the wording gives no version 2, no stored version per visit and no re-consent prompt.
- **Fix:** Keep a version number in Setup and store it with each consent.

## Journey summary

| Journey | Run | Steps completed | Steps blocked | Faults found | Missing items found | Longest hand-off |
|---|---|---|---|---|---|---|
| E2E-01 Clinic lifecycle | Not run in this batch (earlier setup test: DH-002) | n/a | go-live blocked by DH-002 | see ISSUES.md | 0 | not measured |
| E2E-02 Patient lifecycle | **Run live** | about 13 of 21 | lab steps 13 to 15, return visit | 8 (RT-I13 to I21) | 1 (RT-I19) | booking to check-in 3 clicks; time not measured |
| E2E-03 Chronic patient | Read only | 0 | all | 0 | 2 (RT-I22, I23) | n/a |
| E2E-04 Full clinic day | Not run | 0 | all | 0 | 0 | n/a |
| E2E-05 Emergency to transfer | Not run (see RT-I05) | 0 | all | 0 | 1 (RT-I05) | n/a |
| E2E-06 Claim lifecycle | Read only | 0 | all | 0 | 1 (RT-I22) | n/a |
| E2E-07 Medication safety | Partly | 1 | steps 2 to 7 | 1 (RT-I17) | 0 | n/a |
| E2E-08 Result follow-up | Read only | 0 | all | 0 | 1 (RT-I11) | n/a |
| E2E-09 Data rights, consent | Read only | 0 | all | 1 (RT-I27) | 0 | n/a |
| E2E-10 Staff lifecycle | Not run | 0 | all | 0 | 0 | n/a |
| E2E-11 Month-end | Read only | 0 | all | 0 | 1 (RT-I25) | n/a |
| E2E-12 Clinic grows | Not run | 0 | all | 0 | 0 | n/a |
| E2E-13 Platform incident | Not run | 0 | all | 0 | 0 | n/a |
| E2E-14 Two branches | Read only | 0 | all | 0 | 1 (RT-I26) | n/a |
| E2E-15 Poor connectivity | Not run | 0 | all | 0 | 0 | n/a |
| E2E-16 Unhappy patient | Read only | 0 | all | 0 | 1 (RT-I24) | n/a |

## Not tested (and why)
E2E-01, 04, 05, 10, 12, 13 and 15 were not run. The E2E-02 lab steps (specimen label, result, amendment, expired batch, wrong-patient tube) were not run because Annai has no in-house lab; they need Vellore Care Network (`c134`). Platform steps (Vijay, Neha) were not played.
Two injected faults were done: a wrong PIN (no lockout, RT-I01) and **Record payment** pressed twice, which was **handled correctly**: the second press was refused because the balance was already 0.
Not built per the brief: T75, T76, T25 screen, T27 screen, T81, T83, AI Scribe, OCR.


---

# JOURNEY P-01: Aarav (6 years, guardian Mr. Babu) at Vellore Care Network, with in-house lab

Run live in one browser session at Vellore Care Network (`c134`, in-house lab on): Mohan registers, Kavitha and Raju triage, Dr Latha and Dr Suresh prescribe and sign, Divya runs the lab, Selvi dispenses, Arun bills, Priya checks out, Dr Anitha checks the figures. Part C stress tests were run at the end. The visit went from registration to closed.
I ran it twice: the first run was lost when I pressed F5 in billing (see "Not tested"). Clicks counted from the second run, not timed (every hand-off in this prototype is a role switch plus a screen change, about 2 clicks).

New issue IDs continue from RT-I27. Type is FAULT or MISSING ITEM.

## HIGH

### RT-I28 · High · Tested · FAULT · P-01 doctor, pharmacist (Dr Suresh, Selvi)
- **Where:** Vellore, Doctor consultation `/clinic/c134/doctor/ws/<visit>`, then Pharmacist `/clinic/c134/pharm/ws/<visit>`.
- **Steps:** Aarav, 6 years, weight 20 kg recorded at triage. Doctor adds Paracetamol 650 mg tab, dose "10 tab", Three times a day, "3 days". Add, then Sign (PIN 4821). Pharmacist clicks **Pack, call patient and dispense**.
- **What happened:** No warning at adding, signing or dispensing. 10 x 650 mg three times a day is 19.5 g a day for a 20 kg child (the safe limit is about 300 mg a dose, 1.2 g a day). The pharmacist's screen says "Safety check: … dose range" but does no such check. The dose box is free text: "abc" and "-2 days" were also accepted as input values.
- **What should happen:** A weight-based dose check that blocks or demands a reason, shown to the doctor and the pharmacist, and a structured dose field.
- **Fix:** Store a mg per kg range per drug, compare with the recorded weight at Add and at Dispense, and make dose and days numeric.

### RT-I29 · High · Tested · FAULT · P-01 billing (Arun)
- **Where:** Vellore, Billing, `/clinic/c134/billing/ws/<visit>`; code `engine.js` line 177.
- **What happened:** The medicine line is always quantity 1. "10 tab, three times a day, 3 days" (90 tablets) was billed as **Rs 9**, the same as 3 tablets. Every prescription under-bills whenever the dose is more than one a day.
- **What should happen:** The bill quantity equals the dispensed quantity.
- **Fix:** Compute quantity from dose x frequency x days (or the dispensed quantity) and use it for both the bill and the stock.

### RT-I30 · High · Tested · FAULT · P-01 end check (Dr Anitha, Arun)
- **Where:** Vellore, Admin home `/clinic/c134/admin/home`, Billing home `/clinic/c134/billing/home`, Front desk home.
- **What happened:** After the journey: total payments Rs 1077. Admin home shows **Cash 1077** and **UPI, card 646** (together Rs 1723, more than the Rs 1077 revenue it shows). Front desk and Billing show **Cash 418** and **UPI, card 659**. Aarav paid Rs 50 cash and Rs 609 UPI; Front desk counted all of his Rs 659 as UPI/card, so Billing's "Cash expected" (Rs 418) leaves out his Rs 50 and the day close would be Rs 50 out.
- **What should happen:** Every screen gives the same split that adds up to the revenue.
- **Fix:** Store the payment mode in one fixed form (the root is "cash" typed by the app against "Cash" in the sample data) and compute every total from one function.

### RT-I31 · High · Tested · FAULT · P-01 triage (Raju, Kavitha)
- **Where:** Vellore, Nurse triage, `/clinic/c134/nurse/ws/<visit>`.
- **Steps:** Aarav, 6 years. Enter BP, pulse, temperature, SpO2, and leave **Weight** and **Height** empty. Click **Save triage and hand off**.
- **What happened:** Saved. Weight and height are optional even though the setup lists them. When weight was entered (20 kg) the doctor's screen and the pharmacist's screen still never show it (the doctor sees "BP 100/64, SpO2 98" only).
- **What should happen:** Weight is required under 12 (or any prescribing) and shown wherever a dose is chosen.
- **Fix:** Require weight for children and print it in the patient banner on the doctor, nurse and pharmacist screens.

## MEDIUM

### RT-I32 · Medium · Tested · MISSING ITEM · P-01 front desk (Mohan)
- **Where:** Vellore, Front desk, Verification and consent, `/clinic/c134/front/ws/<visit>`.
- **What happened:** The minor's consent needs the tick "Guardian signed for the minor" (good: ticking only the first boxes kept the visit at Verification). But the consent record holds only "Consent recorded with wording version 1". It does not store who consented, the relationship, or an ID, and the guardian name typed at registration ("Mr. Babu", an optional field) is not tied to it. Dr Imran, a locum, cannot tell who gave consent.
- **Fix:** Add guardian name, relationship and ID check to the consent record and show it on the visit.

### RT-I33 · Medium · Tested · MISSING ITEM · P-01 lab (Divya)
- **Where:** Vellore, Lab bench `/clinic/c134/lab/lab`.
- **Steps:** Accept the specimen. Enter "11.2" for Complete blood count, click **Enter result**. Then look for a way to correct it.
- **What happened:** The whole panel is one number box with no unit (the stored unit is empty) and the doctor sees "Result entered 11.2". Once entered, the input disappears: there is no amend button, so a typo cannot be corrected and no history of a change can exist.
- **What should happen:** Per-analyte entry with units and ranges, and an amendment that keeps the old value, new value, reason, user and time.
- **Fix:** Add result lines per test with unit, and an Amend action that stores versions.

### RT-I34 · Medium · Tested · MISSING ITEM · P-01 nurse and lab (Kavitha, Divya)
- **Where:** Vellore, Nurse, `/clinic/c134/nurse/ws/<visit>`.
- **What happened:** Specimen collection is one button, "Collect and send specimen (two identifiers)". No label is printed (patient name and ID, test, time, collector), and no collector name or time is recorded. The lab can only reject with "Label mismatch" later.
- **Fix:** Print a label at collection and store collector and time.

### RT-I35 · Medium · Tested · MISSING ITEM · P-01 billing and handout (Arun, guardian)
- **Where:** Vellore, Billing and Check-out, same visit.
- **What happened:** The invoice shows items and "Net payable (tax inclusive)" and the clinic line "Reg. no. on file". There is no invoice number, no GSTIN, no HSN or SAC code and no tax split, so it is not a GST invoice. The handout lists the medicine as "10 tab Three times a day 3 days" with no plain advice, warning signs or return advice for the guardian.
- **Fix:** Number each invoice, print GSTIN and tax lines, and add a plain-language advice section to the handout.

## LOW

### RT-I36 · Low · Tested · FAULT · P-01 nurse and later roles
- **What happened:** The alert "Needs action: Temperature 101.3 °F above 100.4" stays on the pharmacy, billing and nurse screens for the rest of the visit with no acknowledge button. Meanwhile Raju's Celsius entry (38.5 in the °F box) raised no alert at all, so the same patient is flagged only when the unit is right.
- **Fix:** Let the doctor acknowledge an alert, and challenge a temperature below 90 °F or above 110 °F.

### RT-I37 · Low · Tested · FAULT · P-01 mobile (Dr Anitha)
- **Where:** Admin home and visit page at 390 x 844.
- **What happened:** No clipped tables and no sideways scroll, but 7 buttons on Admin home and 10 on the visit page are under 40 px tall, and there is no menu button (already in ISSUES.md as the missing menu at small widths).
- **Fix:** Raise button height to about 44 px on small screens.

## What worked (not issues)
Registering Aarav twice with the same phone was stopped with a duplicate warning; pressing Back and Forward did not create a second visit; consent without the guardian tick kept the visit at Verification; signing without a diagnosis was blocked; a repeated medicine gave a soft warning; payment above the balance and a discount without a reason were refused; a Vellore visit id opened under Annai (and the reverse) shows "Visit not found".

## First-person notes
- **Mohan (front):** I was glad the app warned me about the second "Aarav S" and that Back did not break anything. I was uneasy that the guardian is just a tick box: nobody will know later who signed.
- **Kavitha (nurse):** I had weight and height boxes, but nothing made me fill them and there is nowhere to ask about allergy; the doctor's header says "Allergy: None" anyway. That felt unsafe for a 6-year-old.
- **Raju (nurse):** I typed 38.5 in a box labelled °F and it just went through. When I did it right (101.3) it flagged. I would never know I had made the first error.
- **Dr Latha and Dr Suresh (doctors):** I got through in about 5 clicks, which I liked. I was alarmed that I could prescribe ten 650 mg tablets three times a day to a 20 kg child and sign, with no warning and no weight on my screen.
- **Divya (lab):** Accepting the specimen was easy. I felt trapped by one number box for a whole blood count with no unit, and no way to fix a typo.
- **Selvi (pharmacy):** The page told me it checks dose range, so I trusted it and pressed Dispense. It had checked nothing and did not show me the weight.
- **Arun (billing):** The over-balance and no-reason discount blocks helped me. I could not trust the totals: my screen and the owner's screen gave different cash figures, and a 90-tablet prescription cost Rs 9.
- **Priya (check-out):** One click to close, but the follow-up date I could set was ignored and the handout always said 7 days.
- **Dr Anitha (owner):** My home screen said Cash 1077 and UPI 646 for revenue of 1077. I would not use this to count the drawer.
- **Mr. Babu (guardian):** I had no clear written instruction for my son and no way to see what the dose was meant to be.

## Part C results
1. **Tenant and role security:** A visit id from the other clinic shows "Visit not found" (good). Role is still taken from the address with no sign-in (already DH issue).
2. **Clinical guardrail:** Failed, RT-I28 (and no allergy record to test an allergy match for Aarav, DH-004).
3. **Refresh:** F5 in billing reset the whole prototype, including the open visit (reload resets data, so this is not reported as a bug).
4. **Mobile (390 x 844):** RT-I37.
5. **DPDP and audit:** A consent record with a wording version exists but without consenter (RT-I32). No GST invoice fields (RT-I35). I found no log of who viewed or edited a chart, and no Schedule H register beyond the restricted-drug entry (the restricted register entry exists, Read only).

## Journey summary table (updated)

| Journey | Run | Steps completed | Steps blocked | Faults | Missing items | Clicks and time |
|---|---|---|---|---|---|---|
| P-01 Aarav, paediatric visit, in-house lab (Vellore) | **Run live, start to close** | all (register to close) | none | 6 (RT-I28 to I31, I36, I37) | 4 (RT-I32 to I35) | about 22 clicks front to close; time not measured |


---

# SESSION A-01: autonomous audit (map, setup tracking, live operations)

Done in one live session against the four sample clinics plus a new clinic made through "Start as a new client" (`c164`, Kaveri Test Clinic). I crawled every menu of every role at Vellore Care Network (`c134`) and every admin group, then tested the new-client path, the setup switches against live behaviour, the patient-facing screens, and the owner's figures. Issues already in `ISSUES.md` or earlier in this file are not repeated.
As in earlier runs, `c164` could only be made live with a test shortcut (setting its status to live in the script), because stage 1 can never be completed (DH-002). Everything below about `c164` behaviour after go-live used that shortcut.

## 1. Discovered application map

| Area | Screens found | Status |
|---|---|---|
| Start and join | Start page, "Start as a new client" request, trial, invite, set password | Working (the end of it, go-live, is blocked by DH-002) |
| Platform (Doctoheal staff) | Home, Leads, Clinics, Go-live approvals, Finance, Releases, DevOps, Security | Working as screens; actions covered in ISSUES.md |
| Admin: Core patient and clinical | Patient profiles, Possible duplicates, Consent and data requests, Registration settings, Master calendar, Forms, Clinical settings, Workflow routing | Partially working (duplicates shows a fixed pair, merge does nothing, DH issues) |
| Admin: Financial | Catalogue, Billing settings, Approvals queue, Overdue balances, End-of-day, Expenses, Refunds | Partially working; End-of-day and dashboards wrong (RT-I38); Insurance and claims: **Later release (Missing)** |
| Admin: Operational | Staff, Roles and access, Rota, Licences, Team plan, Restricted drug register, Suppliers and POs, Waste log, Leave | Partially working (receiving a PO does not change stock, DH) |
| Admin: System | Analytics, Clinic profile, Notifications, Change request, Subscription, Legal vault, Terms register, Audit log, Setup map | Analytics and Audit log **Partially working / misleading** (RT-I38, I39) |
| Admin: Setup (13 stages) | Stages 1 to 13 | Partially working (stage 1 cannot complete, DH-002; forms lose focus, DH) |
| Front desk | Home, Register, Bookings, Online bookings, Queue board, Fees, Check-out, Phone bookings, Patient files, Handover | Partially working (RT-I13, I14, I18, I19) |
| Nurse | Home, Triage, Orders, Observation, Emergency cart, Handover | Partially working (RT-I16, I31) |
| Doctor | Home, Consultations, Results, Patient files, Handover | Partially working (RT-I02, I12, I16) |
| Pharmacist | Home, Pharmacy, Handover only | Partially working; **no stock, returns or batch screen (RT-I43)** |
| Billing | Home, Fees, Billing, Handover only | Partially working; **no refund or approval status screen (RT-I44)** |
| Lab | Lab bench (in-house clinics only) | Partially working (RT-I33, I34) |
| Patient screens | Book online, WhatsApp, Pre-registration, Kiosk, Pay, Messages | Pre-registration and Kiosk **Cosmetic** (RT-I40); Book online today-only |
| Waiting display | Token display | Working |
| Missing expected modules | Insurance and claims, corporate billing, complaints, referrals, active-medication list, doctor revenue share, GST reports, stock transfer between branches, per-user audit | **Missing** (RT-I22 to I26, I39) |

## HIGH

### RT-I38 · High · Tested · FAULT · Dr Anitha, owner figures (all clinics)
- **Where:** Admin home `/clinic/c134/admin/home`, Analytics `/clinic/c134/admin/g4/an`, End-of-day `/clinic/c134/admin/g2/eod`.
- **What happened:** Several owner figures are made up by the page, not read from the visits. In the code: **Collections by mode** shows Cash = the whole revenue and UPI/card = 60 percent of the revenue (after Aarav's visit: Cash 1077 and UPI 646 on revenue of Rs 1077). **Waiting time by hour** is the fixed list 8, 12, 18, 14, 11, 9. The small trend lines on each tile are fixed numbers. **Analytics** is described as "Revenue, waits, no-shows" but shows only patients by stage. **End-of-day** shows "Digital Rs 0" although Rs 609 was paid by UPI.
- **What should happen:** Every owner figure comes from the recorded payments and visit times.
- **Fix:** Compute collections by mode and waiting times from visit records, build the real analytics, and remove the fixed numbers. This also explains the cash and UPI mismatch in RT-I30.

### RT-I39 · High · Tested · FAULT · Dr Anitha, audit log (all clinics)
- **Where:** Admin, System and oversight, Audit log, `/clinic/c134/admin/g4/audit`.
- **What happened:** The card says "Who did what, with before and after". The table has three columns only: When, What, Detail. No user name or role, and no old or new value is stored (code: each entry is just time, text and detail). Corrections, discounts, refunds, lab results and sign-offs therefore cannot be attributed to anyone. The time also has no year and is the browser's clock.
- **What should happen:** Every entry shows the signed-in user, the patient or record, the old and new value, and the reason.
- **Fix:** Add user, role, record id, before, after and reason to `audit()`, and show them in the table.

### RT-I40 · High · Tested · FAULT · Lakshmi, pre-registration on the patient screen
- **Where:** `/patient/c134/prereg` (and Kiosk), then front desk `/clinic/c134/front/online`.
- **Steps:** Fill name "Lakshmi Ammal", mobile 9840077777, age 78, allergy "Penicillin rash", tick the privacy consent, submit.
- **What happened:** The patient is told "Received. The front desk sees it as Pending verification". The only thing saved is the line "Pre-registration received: Lakshmi Ammal". Age, mobile, allergy, consent and guardian are discarded. The front desk's Online bookings screen shows only the sample rows, and no patient or booking was created.
- **What should happen:** The submission becomes a pending record, with all its fields, in a list the front desk can open, verify and turn into a registration.
- **Fix:** Store the whole form as a pending registration and list it on the Online bookings screen with a Verify action.

## MEDIUM

### RT-I41 · Medium · Tested · FAULT · patient or guardian, pre-registration
- **Where:** `/patient/c134/prereg`.
- **What happened:** If one required field is missing (the mobile number), the form reloads with **every field and the consent tick cleared**. An elderly patient or a parent must type everything again.
- **Fix:** Keep the typed values when showing errors.

### RT-I42 · Medium · Tested · MISSING ITEM · Priya and Lakshmi (78, no phone)
- **Where:** Front desk Register `/clinic/c134/front/register` and pre-registration.
- **What happened:** Both insist on a 10-digit mobile number ("Enter a 10-digit mobile number"). A patient with no phone can only be registered by typing a relative's number or an invented one. There is no "no phone" choice, and no contact-person name and relationship tied to that number. The duplicate check then compares charts by that borrowed number.
- **Fix:** Allow "no phone" with a required contact person and relationship, and key the duplicate check on name, age and contact together.

### RT-I43 · Medium · Tested · MISSING ITEM · Selvi (pharmacy)
- **Where:** Pharmacist menu: Home, Pharmacy, Handover.
- **What happened:** There is no stock list, batch and expiry list, low-stock or near-expiry view, substitution record or return screen for the pharmacist. Stock and purchase orders exist only in the owner's console. Selvi cannot see what is left before she dispenses.
- **Fix:** Add a Stock screen (batch, expiry, quantity, reorder level) and Returns to the pharmacist menu.

### RT-I44 · Medium · Tested · MISSING ITEM · Arun (billing)
- **Where:** Billing menu: Home, Fees, Billing, Handover.
- **What happened:** Refund requests, discount approvals and their status live only in the owner's console. Arun cannot see whether his request was approved or rejected, or raise a refund for Mrs. Fathima from his own menu. Day close is a box on Billing home.
- **Fix:** Add a Requests screen to the billing menu showing each request's status, and a Refund action on a paid bill.

## Setup tracking: what I found
- The new-client path (request, trial, invite, set password) works. The new clinic starts with triage, pharmacy and billing **off**, fee policy "none" and ABDM off.
- Switches **do** control live behaviour: turning triage, pharmacy and billing on added the Triage, Pharmacy and Billing screens, and an owner threshold of temperature 99 made a 99.5 reading raise "Temperature 99.5 °F above 99". That part works.
- Not enforced: with the fee policy set to **mandatory**, a fee of Rs 0 was accepted (RT already in ISSUES.md). Weight and height are off by default in a new clinic and nothing asks for them when the patient is a child (RT-I31).
- Stage 1 still cannot be completed, so a new clinic cannot go live without a script shortcut (DH-002).

## Reconciliation (end of session, Vellore Care Network)
| Item | What happened | What the screen said |
|---|---|---|
| Payments | Rs 50 cash + Rs 609 UPI for Aarav; Rs 1077 total over all visits | Admin: Cash 1077, UPI 646 (made up); Front and Billing: Cash 418, UPI 659; End-of-day: Digital Rs 0 |
| Cash expected (Billing) | Includes only sample cash typed "Cash" | Rs 418, missing Aarav's Rs 50 |
| Visits closed | 2 closed | Home "Completed" matched |
| Pharmacy stock | 90 tablets dispensed, billed as 1 line of Rs 9 | No stock screen to check (RT-I43) |
| Audit log | Many actions | No user on any row (RT-I39) |

## First-person field notes
- **As the Front Desk (Priya and Mohan):** The register screen is quick and the duplicate warning is reassuring. But a patient with no phone is a problem, and a booking check-in drops the phone number (RT-I13).
- **As the Triage Nurse (Kavitha and Raju):** I like that the owner's thresholds really change my alerts. I do not like that nothing makes me record weight or allergy, and that a Celsius value is accepted as Fahrenheit.
- **As the Locum Doctor (Dr Imran):** I found the consultation screen after two wrong clicks. It shows BP and SpO2 only, no weight and no real allergy answer, so I had to ask the nurse.
- **As the Pharmacist (Selvi):** My menu has no stock, so I dispense blind. The page promises a dose check it does not do.
- **As the Lab Technician (Divya):** One number box per test, no unit, no correction. A mistake stays.
- **As Billing (Arun):** My own screens block my typos, which I like. I cannot see my refund and discount requests.
- **As the Clinic Owner (Dr Anitha):** The charts look good on my phone, but the cash and UPI split, the waiting-time chart and the analytics are not real, and the audit log has no names. I could not catch staff errors or theft with this.
- **As the Platform Admin (Vijay):** Creating a trial clinic took four clicks and was clear. I could not approve go-live for a finished clinic because stage 1 never completes.
- **As the Patient (Lakshmi's relative):** I filled in the form on the phone and was told it was received. Nobody at the desk can see it, and a mistake wiped everything.

## Not tested in this session
Insurance and claims (Later release), a second browser tab, rollback and platform finance actions beyond what ISSUES.md covers, and Tamil printing. F5 resets all data in this prototype, so it is not reported.


---

# MASTER 13-STAGE & ROLE-WISE COMPLETENESS AUDIT

Method: I opened every one of the 13 setup stages in the browser on the new clinic `c164` (the stage-1 block, DH-002, was stepped past by marking earlier stages done from the test script), listed every field and button, read the code behind each stage (`setup.js`, `engine.js`), and tried to mark each stage done with bad or empty input. The role audit reuses the live tests of this and earlier sessions. Every row is **Tested** (done in the browser) unless it says **Code** (read from the code only).
"Present" means the control exists. "Not enforced" means it exists but I could not find it changing live behaviour.

## Table 1: All 13 setup stages

| Stage | Present fields and controls | Missing fields | Missing warnings and validations | Missing functionality / broken wiring |
|---|---|---|---|---|
| **1 Setup home** | Stage list with status, reorder by drag, "x of 13 complete" | None needed | Stage 1 shows a red cross on stage 13 and has no Mark done (DH-002) | **Stage 1 can never be completed, so stage 13 never turns green and go-live is impossible**. Progress count includes stage 1 |
| **2 Clinic profile** | Name, 3 phones, 2 emails, street, city, district, pincode, landmark, open and close times, shift switch, doctor name, council number, department | Logo and header image, map pin, language choice, state (fixed to Tamil Nadu), website, Clinical Establishment number (asked later in stage 5) | Phone (10 digits), city and pincode (6 digits) **are** checked. An invalid email ("not-an-email") was **not** flagged. Doctor council number is optional here but required in stage 9 | Doctors typed here are a separate list from stage 9 staff, so each doctor is entered twice (readiness checks the staff list). Phones, hours and address could not be seen to feed the printed invoice or letterhead (Code) |
| **3 Template** | Solo, Group or Multi-branch pick; data access rule (open or restricted); lock with RESET to change | Branch names, branch addresses, branch legal numbers for multi-branch | None needed | **Multi-branch is only a label**: there is no branch picker, no branch on staff, stock, bills or patients (the word "branch" appears 4 times in all the code). The text promises "branch calendar and picker, global patient index". The data-access rule was not seen to restrict a doctor (Code) |
| **4 Feature switches** | 9 tabs: arrival, registration, triage (vitals, thresholds), consultation, procedures, investigations, post-consultation, pharmacy, billing; discount limits per role; invoice prefix | Telehealth, external-lab partner choice, insurance and corporate switches, reminder channels, units (°C or °F) | Fee policy "mandatory" accepts ₹0 (DH-006). No conflict check (triage on with no nurse) was seen | **Works**: switches add the Triage, Pharmacy and Billing screens and the legal-document list in stage 5; an owner threshold of 99 °F raised an alert at 99.5. **Not enforced**: weight and height are off by default and nothing asks for them for a child |
| **5 Legal details** | Number, valid-until date, "Pending" and Upload for each document; the list changes with the switches (TN Clinical Establishments, council, malpractice insurance, drug licence, pharmacist registration, GSTIN, BMW, PCB, CEA, ABDM); action at expiry (warn or block) | PAN, fire NOC, shop and establishment, trade licence, per-doctor expiry dates | GSTIN length (15) is checked. Other numbers only need to be non-empty. A valid-until date must be after today. Upload is simulated and accepts anything | No renewal reminder list was seen outside the owner's Licences page; PAN is never asked |
| **6 Team plan** | Patients per day, peak patients, consultation minutes, target per doctor, planned doctors, nurses, front desk, billing, pharmacy | Shift-wise planned headcount, per-branch plan | Accepts all zeros and blanks and can be marked done | Compared with actual staff in the owner's "Team plan vs actual" screen (Code). No block on go-live when staff is below plan |
| **7 Roles and access** | About 85 tick boxes (role by action matrix), add a custom role | Per-branch access, time-limited access | No warning if a role has no way to sign or no billing access | **Not enforced at run time**: the role is taken from the web address, so a front-desk user can open the doctor screen (earlier DH issue). The matrix does change the menus a role is shown |
| **8 Catalogue** | Name, code (HSN or SAC), price, tax % (0, 5, 12, 18) for consult, vitals, procedures, lab, imaging, medicines, registration fee; add and delete rows | New versus follow-up validity days, lab sample type, turnaround, unit and reference range, medicine brand, manufacturer, strength, schedule (H, H1, X), batch, MRP, slot duration | **A price of -300 was accepted and the stage marked done** (Tested). A blank name and price 0 are allowed ("New item", price 0 on add). No duplicate-code check | Medicines have no stock quantity here and no reorder level. Bill quantity ignores dose (RT-I29). Consult GST fixed at 0 |
| **9 Add staff** | Full name, role, council or licence number, shift (morning or evening); revoke | Mobile, email, qualification, licence expiry, signature, branch, photo, work days | Council number is required for doctor, nurse and pharmacist (good). No format check. No duplicate-person check | Invite is a message only: no sign-in is created. Revoking the only owner is allowed (DH). No licence expiry feeds the alert list |
| **10 Forms setup** | Letterpad header line, prescription layout (3), wording for privacy, data-sharing and guardian consent (each versioned text) | Invoice, lab report, certificate and visit summary templates, language, variables ({{allergies}}, {{doctor_reg_no}}, {{gstin}}), logo | Stage can be marked done with an empty header | The page says "Edit header, language and fields in the full build": **no template builder and no live preview**. The consent version number is fixed at 1 (RT-I27) |
| **11 Clinical sign-off** | Four tick boxes, a physician pick, PIN, Sign | Editable safety rules: mandatory allergy check, paediatric weight-dose limits, critical lab value list | PIN is the fixed demo PIN and the message prints it. Signing needs all four ticks | **The thresholds shown are plain text; the real values are set in stage 4**. "Dose-checking source … still to be decided" means no dose limit exists (root of RT-I28). No sign-off history if values change later |
| **12 Compliance** | Three attestation ticks, owner name typed, standards register | Signer ID, retention periods, consent version link, data-protection contact | Typed name only; no identity or time stamp beyond the date | No downloadable executed agreement. DPDP is honestly shown as "Pending confirmation" |
| **13 Readiness** | Checklist of stages 1 to 12, Request go-live | Per-item evidence (expired licence, no doctor, ₹0 fee are not examined) | **Only checks that each stage is marked done**, not what is inside it (empty team plan, price -300, empty forms all pass) | Go-live is impossible because of stage 1. After go-live there is no suspend or rollback button for the clinic owner (platform side covered in ISSUES.md) |

## Table 2: Role-by-role completeness (all 9 role groups)

| Role group | Missing fields | Missing warnings and guardrails | Missing functionality | Broken wiring or lost data |
|---|---|---|---|---|
| **1 Platform admin (Vijay) and finance (Neha)** | Reason box on several decisions (ISSUES.md) | Suspend and security freeze have no confirm (DH) | Platform finance second approval for refunds and payouts is described but is for platform invoices only; no clinic refund view | Release actions have no confirm or log (DH); a go-live request cannot be raised by a clinic (stage 1) |
| **2 Clinic owner (Dr Anitha)** | Doctor revenue share, branch filter, month-end view | Approvals can be approved without opening the detail (no read check); no alert when cash and UPI totals differ | No GST report, no doctor-share report, no per-user audit; Analytics shows only patients by stage | **Collections by mode is made up (cash = revenue, UPI = 60 percent), waiting-time chart is fixed numbers** (RT-I38); audit rows have no user (RT-I39); owner can revoke the last owner (DH). Mobile layout fits but 7 buttons are under 40 px (RT-I37) |
| **3 Front desk (Priya, Mohan)** | Salutation, blood group, emergency contact, "no phone" with contact person (RT-I42), guardian relationship (RT-I04), sex has no blank (RT-I14) | Mobile starting 5, age -5, 300 or 5.5 accepted (DH-005); duplicate check only on identical phone (RT-I15); desk closed still registers (RT-I21) | No salutation or ID-proof scan; no merge that works (DH); reminder status missing (RT-I19); follow-up booking not created (RT-I18) | **Booking check-in drops phone and reason and invents age 30** (RT-I13); **pre-registration is thrown away** (RT-I40) and wipes on error (RT-I41); Bookings "Reschedule or cancel" does nothing (RT-I19) |
| **4 Nurse (Kavitha, Raju)** | **Structured allergy, current medicines, chronic conditions, respiratory rate, pain score, unit (°F or °C) selector; weight optional (RT-I31)** | Impossible vitals saved (DH-003); Celsius value in °F box accepted (RT-I16); no escalation prompt when a threshold is crossed other than a banner | No observation timer or missed-check alert; no specimen label (RT-I34); no emergency escalation for the unconscious beyond the one button (RT-I05) | **Doctor sees only BP and SpO2**: pulse, temperature, weight and the chief complaint do not carry over (RT-I16); the "Allergy: None" shown is a default, not an answer (RT-I17) |
| **5 Doctors (Suresh, Latha, Imran)** | Brand name and generic name pair, strength, route, food instruction, quantity, doctor council number on the visit screen | **No dose-range or paediatric weight warning** (RT-I28); no allergy match beyond 5 letters of the generic (DH-001); dose and days accept "abc" and "-2" | No addendum or correction after sign (RT-I02); no diagnosis search beyond 5 items (DH); no active-medication list or result trend (RT-I23); no PIN lockout (RT-I01) | **Follow-up date never saved** (RT-I18); sign has no doctor identity (RT-I12); locum doctor screen carries no weight, allergy answer or history in one place |
| **6 Pharmacist (Selvi)** | Batch pick per line, dispensed quantity, brand dispensed, substitution reason | No expired or near-expiry block shown, no dose check although the page says it checks (RT-I28); no low-stock warning | **No stock, batch, returns or credit note screen** (RT-I43); no Schedule H/H1/X register beyond one restricted entry; no substitution log | Dispense does not change stock (DH); bill quantity ignores dose (RT-I29); PO receive does not change stock (DH) |
| **7 Lab technician (Divya)** | Specimen type, barcode, collection time and collector, unit, reference range, flag, pathologist sign-off, panel analytes | A result of -5 or text accepted (DH-007); no critical-value warning | **No result amendment and no history** (RT-I33); no label print (RT-I34); no outsourced-lab routing screen (Annai to Vellore) was found; only a "Send to partner lab by WhatsApp" button that does nothing (RT-I20) | Doctor sees "Result entered 11.2" with no unit or range; result review has no abnormal flag |
| **8 Billing cashier (Arun)** | UPI reference ID, split-payment line, GSTIN and invoice number (RT-I35), insurer and corporate fields (RT-I22) | Discount without reason is blocked (good); over-balance payment blocked (good); a fee of 0 or -300 accepted (DH-006); refund can exceed paid (DH) | No refund screen in the cashier menu (RT-I44); no insurance or corporate billing; no doctor share; no credit note | Cash expected leaves out cash typed "cash" (RT-I30); **medicine billed as quantity 1** (RT-I29); End-of-day shows Digital ₹0 despite UPI (RT-I38) |
| **9 Patients and guardians** | Guardian name, relationship, consent signer on the record (RT-I32), "no phone" choice (RT-I42) | Pre-registration clears every field on a single error (RT-I41) | Online booking is "today" only (no date, DH); no handout with plain advice or Tamil (RT-I35); no result or bill access screen beyond Pay and Messages | **Pre-registration is lost** (RT-I40); handout always says "Follow-up in 7 days" (RT-I18); consent text version fixed at 1 (RT-I27) |

## New issues from this audit

### HIGH

#### RT-I45 · High · Tested and Code · MISSING ITEM · Setup stage 3 and all multi-branch use
- **Where:** Stage 3 `/clinic/c164/admin/setup/3`; Vellore Care Network (multi-branch) in live use.
- **What happened:** The "Multi-branch or chain" template promises a "branch calendar and picker, global patient index, legal details per branch". There is no branch picker, no branch field on staff, stock, bills or patients, and no per-branch legal details. In the code the word "branch" appears 4 times in total. Branch stock, billing and transfer scenarios (E2E-14) cannot be done.
- **Fix:** Add a branch to staff, visits, stock and invoices, a branch switcher in the header, and per-branch legal numbers.

#### RT-I46 · High · Tested · FAULT · Setup stages 8 and 13
- **Where:** Stage 8 `/clinic/c164/admin/setup/8`, Stage 13.
- **Steps:** Stage 8, set the General consultation price to -300 and click **Mark stage done and continue**. Also mark stages 4, 6, 7 and 10 done with default or empty values.
- **What happened:** All were accepted; stage 8 was marked done with price -300. Stage 13 (readiness) only tests that each stage is "done", not what is in it, so a clinic can go live with negative prices, an empty team plan and empty forms.
- **Fix:** Validate price (greater than 0, whole rupees), the plan and the forms at "Mark done", and make stage 13 re-check the contents of every stage.

#### RT-I47 · High · Tested and Code · MISSING ITEM · Setup stage 11 (clinical sign-off)
- **Where:** `/clinic/c164/admin/setup/11`.
- **What happened:** The sign-off is four tick boxes and a PIN. The thresholds on the page are plain text (the real values live in stage 4). There is nowhere to set a mandatory allergy check, paediatric weight-dose limits or a critical-lab list, and the page says "Dose-checking source accepted (data source still to be decided)". This is the reason no dose warning exists anywhere (RT-I28). Signing also prints the demo PIN in its error.
- **Fix:** Add editable safety rules (allergy required, dose limits per kg, critical lab values) that the doctor and pharmacist screens enforce, and record what was signed.

### MEDIUM

#### RT-I48 · Medium · Tested · MISSING ITEM · Setup stage 10 (forms)
- **What happened:** Only a letterpad line, three layouts and three consent wordings can be set. The page says "Edit header, language and fields in the full build". No invoice, lab report, certificate or visit summary template, no variables, no Tamil, no logo and no preview.
- **Fix:** Add editable templates with variables and a live preview, at least for the invoice and the prescription.

#### RT-I49 · Medium · Tested · MISSING ITEM · Setup stage 12 (compliance)
- **What happened:** The owner ticks three statements and types a name. No signer identity, time, consent version link or retention rule is stored, and there is no executed agreement to download.
- **Fix:** Store signer, time and version, and offer the signed agreement as a PDF.

#### RT-I50 · Medium · Tested · MISSING ITEM · Setup stage 9 (staff) and stage 2 (doctors)
- **What happened:** A staff record has only name, role, council number and shift: no mobile, email, qualification, licence expiry, signature or branch. Doctors are typed twice (stage 2 and stage 9) and the council number is optional in stage 2 but required in stage 9.
- **Fix:** Use one staff list, add contact, expiry, signature and branch, and make the council number required for doctors everywhere.

#### RT-I51 · Medium · Tested · FAULT · Setup stage 5 (legal)
- **What happened:** Only the GSTIN length (15) is checked; "12345" is accepted as a council, drug licence or clinic registration number. Upload is simulated and accepts anything. PAN, fire NOC and shop establishment are never asked.
- **Fix:** Format-check each number, require a real file, and add the missing documents.

#### RT-I52 · Medium · Tested · MISSING ITEM · Setup stage 8 (catalogue)
- **What happened:** No follow-up validity period, lab sample type, turnaround time, unit or reference range, medicine brand, manufacturer, strength, schedule class or MRP, and no slot duration. A new row is added as "New item" with price 0.
- **Fix:** Add these fields per catalogue type and block saving an item with price 0.

### LOW

#### RT-I53 · Low · Tested · FAULT · Setup stage 2
- **What happened:** The email field accepts "not-an-email". Logo, language and map-pin controls are absent (the logo image itself is excluded from this review).
- **Fix:** Validate email format.

## Pass notes
Stage 2 checks phone, city and pincode. Stage 5 checks GSTIN length and expiry dates and builds its document list from the feature switches. Stage 4 switches really add screens and change alert thresholds. Stage 9 requires a council number for doctors, nurses and pharmacists.

## Not tested here
Insurance and claims (a "Later release" screen), the platform go-live approval and suspend steps after a real go-live (blocked by stage 1), and printing in Tamil. The test shortcut used to step past stage 1 was setting stages to "done" and the clinic status in the browser script.

Counts (whole file): Critical 0, High 22, Medium 28, Low 3.
