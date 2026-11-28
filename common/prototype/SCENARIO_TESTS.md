# DoctoHeal Prototype: Detailed Scenario Test Script

Purpose: use the prototype exactly like real clinic staff would, check every activity, and list every mistake found.
How to use: paste the PROMPT (section 1) into the reviewer's chat. It tells the reviewer to read this whole file and run every scenario in section 4. Section 2 is the test data, section 3 is the recording format.

---

## 1. The prompt to paste

```
Read prototype/SCENARIO_TESTS.md completely, then run EVERY scenario in it (sections 4A to 4M) in the real prototype, in order. The prototype is at the address I give you (or open prototype/clinic-app/index.html). Use a real browser and click like a person; if you have no browser, say so clearly and mark every result "Read only".

Rules:
- Do NOT change any file in prototype/, flows/ or Documents/. Write only inside review-output/.
- Run all scenarios. Do not skip, sample or merge them. If a step fails or times out, find the cause and try another way; if it still fails, record exactly what you tried and mark it "Not testable" with the reason.
- For every step write what you did, what you expected and what actually happened. For every problem, take a screenshot and give it an ID.
- Test at 1280 px (desktop), 768 px (tablet) and 375 px (phone) where the scenario says so.
- Label each result: PASS, FAIL, PARTIAL or NOT TESTABLE, and each finding Tested or Read only.
- AI Scribe and OCR are on hold. Do not report them as missing.
- Do not report as defects: sample data being fake; data resetting on reload; offline mode being a simulation; Tamil being a label dictionary; the FHIR preview not being validated; the real logo image being absent (already known).
- After finishing, re-verify at least 10 of your own findings and record the result under "Self-audit".

Output files, all in review-output/:
1. 02_scenario_tests.md : for every scenario, the test log (section 3A format).
2. 02_issues.csv and 02_issues.md : every mistake found (section 3B format), sorted Critical, High, Medium, Low, Idea. Continue the DH numbering from review-output/_counter.txt.
3. 02_handover_matrix.md : the results of the role-to-role handover checks (section 3C).
4. screens/ : one screenshot per issue, named with the issue ID.
At the end, give me counts: scenarios run, PASS, FAIL, PARTIAL, NOT TESTABLE, and issues by severity. List every scenario you could not complete and why.
```

---

## 2. Test data (use the same data every time so results can be compared)

| Item | Valid value | Invalid or edge values to try |
|---|---|---|
| New patient 1 | Ravi Kumar, male, DOB 14-03-1985, mobile 9840011111, city Vellore | name "A", name with digits "R4vi", 300-character name, only spaces |
| New patient 2 | Meena Devi, female, DOB 02-09-1992, mobile 9840022222 | DOB in the future, DOB 150 years ago |
| New patient 3 (child) | Aarav S, male, DOB = 6 years ago, guardian Suresh, mobile 9840033333 | child with no guardian |
| New patient 4 (senior) | Lakshmi Ammal, female, age 78, mobile 9840044444 | |
| Duplicate test | Re-register Ravi Kumar with the same mobile 9840011111 | same name with a different mobile; different name with the same mobile |
| Mobile number | 9840011111 | 984001111 (9 digits), 98400111111 (11 digits), 5840011111 (starts with 5), 98400-11111, +91 98400 11111, letters |
| Email | care@review.example | care@, @review.example, spaces |
| Pincode | 632001 | 63200, 6320011, letters |
| GSTIN | 33ABCDE1234F1Z5 | 33ABC, 16 characters, symbols |
| Vitals normal | BP 118/76, pulse 76, temp 98.4 F, SpO2 98%, RR 16, weight 68 kg, height 170 cm | |
| Vitals abnormal | BP 190/120, pulse 140, temp 103.5 F, SpO2 86%, RR 32 | negative values, 0, letters, BP 80/120 (diastolic higher), very large numbers |
| Complaint | Fever and cough for 3 days | empty, 5,000 characters |
| Diagnosis | Acute bronchitis (search "bronch") | no match search "zzzz" |
| Medicines | Paracetamol 500 mg 1 tab TDS 5 days; Amoxicillin 500 mg 1 cap TDS 5 days | dose 0, dose negative, duration 0, duplicate medicine twice |
| Allergy | Penicillin | then prescribe Amoxicillin to check the warning |
| Fee | Consultation 300 | negative, 0, letters, 9,999,999 |
| Sign-off PIN | 4821 | 0000, empty, 4 letters |
| Dates | today, tomorrow, yesterday | past date for appointment, date 5 years ahead |
| Text stress | "Test <b>bold</b> & 'quotes' " | emoji, Tamil text, very long word without spaces |

Sample clinics: group (multi-branch), solo, poly, minimal. Roles: front desk, nurse, doctor, pharmacy, billing, lab, clinic admin, platform owner. Choose the clinic named in each scenario; if a role does not exist in that clinic, record that and move on.

---

## 3. How to record results

### 3A. Test log (in 02_scenario_tests.md), one block per scenario
```
SCENARIO S07: <title>
Role / clinic / width: ...
Starting point: (screen or address)
Steps taken: 1) ... 2) ... (every click and entry)
Expected: ...
Actual: ...
Clicks from start to finish: N
Result: PASS / FAIL / PARTIAL / NOT TESTABLE
Evidence: Tested or Read only
Issues raised: DH-xxx, DH-yyy
What worked well: one line
```

### 3B. Issue list (02_issues.csv)
Columns: ID, Scenario, Role, Clinic, Screen or address, What I did, What happened, What should happen, Why it matters, Suggested correction, Severity (Critical, High, Medium, Low, Idea), Evidence (Tested or Read only), Screenshot file, Console error text (if any).

Severity: Critical = a main flow cannot be finished, data lost or wrong, a safety or consent rule bypassed, or a page breaks. High = the flow only works with a workaround, or a required step is missing. Medium = confusing, inconsistent or slow but finishable. Low = small visual or wording problem. Idea = optional improvement.

### 3C. Handover matrix (02_handover_matrix.md)
For each handover: From role | To role | Information that must pass | Where the next role sees it | Seen? yes / no / partly | Typed again? yes / no | Issue ID.

---

## 4. The scenarios

For every scenario also check, without being told again: (a) page title and header make sense, (b) browser Back and Refresh do not break the page, (c) no red errors in the browser console, (d) text is readable and nothing overlaps or is cut off, (e) buttons have clear names and do what they say, (f) empty lists show a helpful message, (g) the user can always go back or cancel.

### 4A. First contact and navigation
- **S01 Start page.** Open the app. Check what the start page shows, that all four sample clinics and "Start as a new client" are visible and clickable, the brand, any help text, and that every link on the page works.
- **S02 Open each sample clinic.** Open group, solo, poly, minimal in turn. For each, list the roles offered and open each role's home. Check the clinic name and branch name shown at the top are correct and change when the clinic changes.
- **S03 Switch clinic and role repeatedly.** Switch clinic, then role, then clinic again, ten times in different orders. Look for stale data from a previous clinic, wrong name in the header, menus that do not match the role, and a broken page after switching.
- **S04 Menu audit per role.** For every role in every clinic, click every menu item. Record items that open an empty page, a wrong page, an error, or nothing. Count how many menu items each role has and whether the order puts frequent tasks first.
- **S05 Direct addresses.** Copy the address of 5 deep screens, open each in a new tab and also refresh on them. Then type an address that does not exist (change the part after #). Check the app shows a helpful message, not a blank page.
- **S06 Restricted access.** While in the front desk role, try to open doctor-only and admin-only addresses by changing the part after #. Repeat as nurse and as pharmacy. Record every case where a role can see or do something it should not (clinical notes, refunds, approvals, platform pages).

### 4B. New client journey (lead, trial, setup, go-live)
- **S10 Start as a new client.** Click "Start as a new client". Record each screen of the journey (lead, trial, setup, go-live), what it asks, required fields, and the buttons. Check the progress indicator is correct.
- **S11 Lead and trial screens.** Submit with empty fields, with an invalid phone and email, and with valid data. Check messages are next to the fields and clear.
- **S12 Setup home.** Check all 13 stages are listed with name, status and a clear next step. Check the stage NAME is a link and the "Open" button also works, for every one of the 13 stages. Open the clinic profile page from the list. Record any stage that does not open, opens the wrong page, or leaves the user stuck with no way back.
- **S13 Stage dependencies.** Try to open and complete stages out of order. Check a stage that depends on another is blocked with a clear reason. Check the order rules for all 13 stages.
- **S14 Drag to reorder.** Drag stages 2 to 12 by the handle to new positions, including onto the first and last positions and across a dependency. Check the dependency rules still hold, nothing disappears or duplicates, and reload keeps or resets as expected. Check stage 1 and stage 13 cannot be moved.
- **S15 Setup stage 2, Clinic profile.** Test every field with the valid, invalid and edge values from section 2 (name, phone, emergency number, email, enquiry email, city, pincode). Check each error appears next to its field, the toast count matches the number of errors, and the stage cannot be marked done until all are fixed. Record any value that should be rejected but is accepted (for example a mobile number starting with 5) or the reverse.
- **S16 Setup stage 3, 4, 6, 7, 8, 10.** For each stage: list every field and choice; leave required choices empty and try to mark the stage done; enter invalid values. Record which stages have no validation and what a user could wrongly save. For stage 7 (roles), add a custom role and check it appears in the menus and duties.
- **S17 Setup stage 5, Legal details.** Check the licence rows shown change with the pharmacy and billing switches. Test: all empty; number entered but no date; past date; date equal to today (message says "after today", check whether today is accepted); "Pending" ticked; GSTIN valid, too short, too long, lower case, with symbols. Check each message is next to its field.
- **S18 Setup stages 9, 11, 12.** Stage 9 council number, stage 11 physician and PIN (valid PIN 4821, wrong PIN, empty), stage 12 the three ticks. Check wrong PIN is rejected with a clear message, and the PIN field hides what is typed.
- **S19 Go-live.** Request go-live with setup incomplete: check the blockers are listed clearly and link to the stage to fix. Complete everything and request go-live: check the state changes, a confirmation appears, and what the clinic can do afterwards. Check go-live cannot be requested twice. Check what the platform owner sees for the request.
- **S20 Change after done.** Mark stage 2 done, go on to later stages, then go back and change stage 2 and a switch in stage 3 that affects the visit steps. Check the app warns or updates dependent stages and does not silently keep a broken setup.
- **S21 Configuration effects.** In a new clinic, switch off in turn: triage, consent, fee collection, pharmacy, lab, billing. Open each role's home and the patient journey after each change. Record menus or steps that still show for a switched-off feature, and patients that get stuck in a step that no longer exists. Then switch on an extra role (for example a nurse in the minimal clinic) and check the new menu and duties appear.

### 4C. Front desk: registration, search, booking
- **S30 Register a new patient (full).** Register Ravi Kumar with every field. Check required fields are marked, the form is split into sensible groups, a unique patient ID is created, and a confirmation shows. Count clicks.
- **S31 Register with bad data.** Try each invalid and edge value in section 2 for name, DOB, mobile, email. Check the messages, and check nothing is saved when it should not be.
- **S32 Child and senior.** Register Aarav S (needs a guardian) and Lakshmi Ammal. Check age rules, guardian fields, and any extra consent for a child.
- **S33 Duplicate detection.** Re-register Ravi Kumar with the same mobile. Check a duplicate warning appears, what choices the user has (open existing, create anyway, merge), and what happens to each choice. Then open the admin Duplicates screen and check the entry is there.
- **S34 Search.** Search by full name, part of a name, mobile number, part of a mobile, patient ID, wrong spelling, and nothing (empty search). Check results are correct, the empty result message, and the speed.
- **S35 Phone booking.** Book an appointment by phone for Meena Devi for tomorrow. Then move it to another time and cancel another one. Test a past date, a fully booked slot, and a double booking. Check each booking appears in the right list on the right day, with the right status.
- **S36 Walk-in.** Register a walk-in and take them to check-in without an appointment. Check the queue order, any token or number shown, and what the patient sees on the waiting display.
- **S37 Verification and consent.** Verify identity and capture consent. Try to move the patient on without consent. Try to withdraw consent later and check it is recorded. Check the consent screen in admin shows who consented to what and when.
- **S38 Fee collection.** Collect the fee with cash, UPI or card (whichever the clinic offers); test an amount of 0, negative, letters and very large. Check the receipt, the balance, and that the patient moves to the next stage.
- **S39 Check-in.** Check the patient in. Check the queue position, the status change, and that the nurse sees the patient.
- **S40 Patient files (front desk).** Open a patient file from the front desk. Check clinical-only information (notes, diagnosis) is hidden or marked restricted.
- **S41 Checkout.** At the end of a visit check the bill, payment mode, balance, print and receipt, and that the visit closes.

### 4D. Nurse: triage and observation
- **S50 Nurse home.** Check the home lists patients by stage (not Now, Next, Later), only stages that are switched on in this clinic appear, and every chip and count opens the right list with the same count.
- **S51 Call a patient and triage.** Call the checked-in patient. Enter normal vitals. Check units, ranges and automatic calculations (BMI), and that the patient moves on.
- **S52 Abnormal vitals.** Enter the abnormal set. Check the app flags each abnormal value, shows an alert or colour, and offers escalation. Check it also handles impossible values (negative, 0, letters, diastolic higher than systolic).
- **S53 Observation chart.** Put a patient under observation, add several entries over time, trigger an escalation, and check the doctor can see the alert. Check the chart or list is readable and entries cannot be silently deleted.
- **S54 SBAR handover.** Write a handover (situation, background, assessment, recommendation), send it, and acknowledge it as another user. Check the sender, time and acknowledgement are recorded.
- **S55 Emergency cart.** Open the cart, check every item, mark an item missing or expired, sign. Check the checklist saves, the signature is recorded, and incomplete checks are flagged.
- **S56 Emergency access.** If the app offers an emergency or break-glass path, test it; if not, record that it is missing (already on the known-gaps list, confirm).

### 4E. Doctor: consultation
- **S60 Doctor home.** Check stage board (called, in consultation, signed, orders, results), counts match lists, and every chip opens the right list.
- **S61 Open the patient.** Start the consultation. Check history, allergies, previous visits, vitals from the nurse and files are visible without extra navigation. Count clicks from "patient called" to the consultation screen.
- **S62 Write the consultation.** Enter the complaint, examination, diagnosis (search "bronch"; also search "zzzz"), advice and follow-up date. Check search results, the empty-result message, and that long text does not break the layout.
- **S63 Prescription.** Add both medicines. Test dose 0, negative, duration 0, duplicate medicine, and a medicine search with no result. Check frequency and route choices, and the printed prescription.
- **S64 Allergy warning.** Record a Penicillin allergy, then prescribe Amoxicillin. Check a clear warning appears and what the doctor can do (override with reason, cancel).
- **S65 Orders and results.** Order a lab test and an investigation. Switch to the lab role, enter results, switch back to the doctor and review them. Check abnormal results are flagged and the doctor is notified.
- **S66 Sign-off.** Sign the consultation with PIN 4821, then with a wrong PIN and an empty PIN. Check the record locks after signing, and what happens when the doctor tries to edit afterwards (addendum, unlock with reason).
- **S67 Click count.** Count the clicks from "patient called" to "consultation signed" for a simple visit. State whether this is reasonable for a busy clinic and where steps can be saved.

### 4F. Lab, pharmacy and billing
- **S70 Lab.** See the order, collect a sample, enter results, mark abnormal values, release the result. Check the doctor sees it and the patient file updates.
- **S71 Pharmacy dispense.** See the signed prescription. Dispense in full. Check stock reduces and the bill updates. Test partial dispense, an out-of-stock item, an expired item, and a substitute medicine.
- **S72 Billing.** Complete checkout for a normal visit, a visit with a discount, a visit with insurance and a visit with a refund. Check totals, taxes (GST if on), payment modes, balance, and the printed bill.
- **S73 Refund and expense approvals.** As front desk or billing, raise a refund and an expense that need approval. As admin, approve one and reject one with a reason. Check the same person cannot raise and approve (maker-checker), the limit rules, and the status shown to the requester.
- **S74 Insurance.** Where the clinic offers insurance, test the claim details and what happens when a claim is rejected or partly paid.

### 4G. Clinic admin
- **S80 Admin home.** Check every counter, chart and list. In the "Patients by stage" chart, click every legend item and check it opens the matching list and the numbers are equal. Check colour is not the only way to tell parts apart.
- **S81 Queue lists.** Open every stage list from the admin home. Check filters, sorting, search, and that opening a patient goes to the right file.
- **S82 Duplicates.** Open the duplicates screen, merge a pair, and ignore another. Check what is kept, what is lost, and that the merge is recorded.
- **S83 Approvals, refunds, over-limit.** Use each screen for a realistic task. Check status changes, reasons, who and when are recorded.
- **S84 Expenses, rota, leave.** Add an expense, build a weekly rota with a conflict (same person two places), apply and approve leave that clashes with the rota. Check conflicts are warned.
- **S85 Suppliers, purchase orders, waste.** Create a supplier, a purchase order, receive it, and record waste. Check stock and totals update.
- **S86 Consent screen.** Check the consent list, filters, withdrawal records, and export or print if offered.
- **S87 Staff.** Add a staff member, assign a role, switch to that role and check the menu, then deactivate the staff member and check they can no longer appear in duties.
- **S88 Reports.** Check daily and summary reports: numbers must match what was done in the other scenarios (patients registered, visits closed, money collected). Record every mismatch.

### 4H. Platform owner
- **S90 Finance.** Verify a payment reference, use maker-checker with two finance users (switch between Finance A and B), view invoices. Check the same person cannot approve their own item, and rules around the grace period.
- **S91 Releases.** Change a feature flag, move a rollout slider, pause and disable, read the release log. Check risky actions ask for confirmation and are logged with who and when.
- **S92 Devops.** Open services, charts, backups, maintenance and incidents. Check charts are readable and any action asks for confirmation.
- **S93 Security.** Open alerts, freeze and restore. Check freeze asks for confirmation and states what it affects, and that restore is recorded.
- **S94 Clinic oversight.** From the platform owner view, check the list of clinics, their status (setup, go-live requested, live), and that a go-live request from S19 shows here.

### 4I. Whole-visit end-to-end runs (do each in two clinics: group and minimal)
- **S100 Complete visit.** Register Ravi Kumar, verify and consent, collect fee, check in, triage, doctor consults and prescribes, lab test, pharmacy dispense, checkout. Record the clicks and time at each stage, and the stage the patient shows in at each point on every role's home.
- **S101 Visit with escalation.** Same as S100 but with abnormal vitals and an observation entry that escalates to the doctor.
- **S102 Visit with a stopped step.** Try to skip a required step (no consent, no fee, no triage) and check the app blocks with a reason, or records an override with a reason.
- **S103 Two patients at once.** Run two patients through at the same time with two roles. Check they never get mixed up and counts stay correct.
- **S104 Same flow, different clinic setup.** Do S100 in the minimal clinic (few roles, few steps) and check the visit still completes and no role has a dead menu item.

### 4J. Data handover checks (fill the handover matrix, section 3C)
Check, using the data entered in S100: front desk to nurse (name, age, complaint, allergy, consent); nurse to doctor (vitals, alerts, notes); doctor to lab (orders); lab to doctor (results); doctor to pharmacy (prescription); doctor to billing (billable items); pharmacy to billing (dispensed items); billing to front desk (balance); everything to admin reports (counts and money). Record every place the next person cannot see the information, must type it again, or sees a different value.

### 4K. Cross-cutting features
- **S110 Offline mode.** Switch to Offline, do three actions (register, check-in, book), see the "Waiting to sync" count, switch Online and sync. Check the screen is honest (does not suggest data is safely stored when it is a simulation) and the count returns to zero.
- **S111 Language.** Switch to Tamil and back on 10 different screens. Check layout does not break, text is not cut off, and list the screens or words that stay in English. Do not translate anything.
- **S112 Print.** Print preview of a bill, a prescription, a patient file and a report. Check buttons and menus are hidden, the clinic name appears, and the layout fits the page.
- **S113 FHIR preview.** Open any FHIR or standards preview and check it opens, is readable, and does not claim more than it does.
- **S114 Standards labels.** Wherever ICD-10, SNOMED CT, LOINC, UCUM, FHIR or ABDM are mentioned, check whether a real code list or a real behaviour exists or only the label. Record overclaims.

### 4L. Quality, input and device checks
- **S120 Input stress.** In 10 different text fields type: only spaces, a 5,000-character text, emoji, Tamil text, `<b>bold</b>`, `<script>alert(1)</script>`, quotes and ampersands, and a very long word without spaces. Check nothing breaks, nothing runs as code, and text shows exactly as typed.
- **S121 Number and date fields.** Test negative numbers, zero, decimals, huge numbers and letters in every numeric field; and impossible, past and far-future dates in every date field.
- **S122 Double-click and rapid actions.** Double-click Save, Sign, Dispense and Pay buttons and press Enter twice. Check no duplicate records, no double charge, no double stock deduction.
- **S123 Back, forward and refresh.** On every major screen use Back, Forward and Refresh. Check no blank page, no lost entry without warning where data was typed, and the right screen returns.
- **S124 Tablet and phone widths.** Repeat the main screens of nurse, doctor and front desk at 768 px and 375 px. Record overflow, overlap, tiny tap targets (under about 44 px), tables that cannot scroll, and menus that cannot be opened.
- **S125 Keyboard.** Tab through the new-patient form and one setup stage. Check the order is logical, focus is visible, Enter submits, Esc closes dialogs, and fields have labels.
- **S126 Colour and contrast.** Check text on every coloured background and in the charts. Teal text must be the darker teal. Check status is not shown by colour alone.
- **S127 Dead controls.** Click every button, link, icon and card on the screens you visit. List the ones that do nothing, show only a placeholder message, or lead to the wrong place.
- **S128 Empty and error states.** For every list, check the empty message. Trigger errors (invalid form, missing data) and check messages are specific and tell the user what to do.
- **S129 Speed and feel.** Note any screen that feels slow, flickers, jumps, or loses the scroll position or typed entries when you click something.
- **S130 Console and network.** Throughout the whole test, watch the browser console. Record every red error with the action that caused it and every failed file request (404).

### 4M. Wrap-up
- **S140 Summary.** Write at the top of 02_scenario_tests.md: the number of scenarios run, PASS, FAIL, PARTIAL, NOT TESTABLE; the 10 most serious issues; the 5 things that work best; the scenarios not completed and why.
- **S141 Self-audit.** Re-run 10 random failed steps and confirm each issue is real. Record the results and correct any wrong finding.
