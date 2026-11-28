# DoctoHeal clinic prototype: issues found

Tested in a real browser (Google Chrome 158, driven by script) on 27 Nov 2026 at 1280, 768 and 375 px. Every issue below is **Tested** unless it says **Read only**.
Prototype address: `http://localhost:5056/clinic-app/index.html`. Addresses below are the part after `#`.
Clinics on a fresh load: Annai Family Clinic = group (`c101`), Dr Karthik Solo Practice = solo (`c119`), Vellore Care Network = multi-branch with in-house lab (`c134`), Anbu Clinic = minimal (`c152`). A clinic made through "Start as a new client" gets the next number (for example `c168`).
No screenshots or other files were produced (you asked for one file only).

---

## CRITICAL

### DH-001 · Critical · Tested
- **Where:** Annai (group), Doctor, Consultation screen, `/clinic/c101/doctor/ws/v103` (patient Nila Karthikeyan, allergy Penicillin). Same code in every clinic.
- **Steps:** Open the address. In the Prescription box choose "Amoxicillin 500 mg cap", dose "1 tab", click **Add**.
- **What happened:** The medicine was added to the prescription. No warning, no stop, no reason asked. The only sign is a small red "Allergy: Penicillin" chip above the list.
- **What should happen:** A clear allergy warning must appear (Amoxicillin is a penicillin) with choices: cancel, or override with a reason that is recorded.
- **Fix:** Match drugs to allergy by drug class (a penicillin list), not by the first five letters of the generic name, and add the override-with-reason dialog the toast promises.

### DH-002 · Critical · Tested
- **Where:** New clinic (for example `c168`/`c170`), Clinic owner, Setup, `/clinic/c170/admin/setup/1` and `/clinic/c170/admin/setup/13`.
- **Steps:** Start as a new client, send the request, create the trial, set the password. Complete stages 2 to 12 with valid data (mobile 9840022222, pincode 632503, licences with future dates, a verified doctor, physician sign-off with PIN 4821, three compliance ticks). Open stage 13.
- **What happened:** Stage 13 still shows "✗ Stage 1: Setup home" and the **Request go-live** button stays disabled. Stage 1 has no "Mark done" control, no way to complete it, and "Fix" opens the same page. No new clinic can ever go live. (I only reached go-live by setting stage 1 to done from the test script.)
- **What should happen:** Setup home must not count as a stage that needs completing (or must complete itself), so a finished setup can be submitted.
- **Fix:** Remove stage 1 from the readiness list and from "x of 13 complete", or mark it done when stage 2 starts.

### DH-003 · Critical · Tested
- **Where:** Annai (group), Nurse, Triage and vitals, `/clinic/c101/nurse/ws/<visit>` (visit at Triage). Also Vellore Care Network.
- **Steps:** Register and check in a patient. As Nurse, enter one value at a time with the rest normal (BP 118/76, pulse 76, temp 98.4, SpO2 98) and click **Save triage and hand off**: pulse -5; pulse 0; pulse "abc"; BP "abc"; temp -98; temp 1000; SpO2 150; SpO2 0; BP 80/120.
- **What happened:** Every one was saved and the patient moved to "With doctor". Only temp 1000 and BP 80/120 raised an alert (BP 80/120 says "above 140/90"). SpO2 0 and negative or text values raised no alert at all, so a patient with no oxygen reading looks normal.
- **What should happen:** Impossible values are rejected next to the field; a missing or zero SpO2 is never treated as normal.
- **Fix:** Add range checks per vital (and systolic greater than diastolic) before saving, and treat empty or zero as "not recorded".

---

## HIGH

### DH-004 · High · Tested
- **Where:** All clinics, Doctor, Consultation, `/clinic/c101/doctor/ws/v103`; Patient files `/clinic/c101/front/files/p1`.
- **Steps:** Look for any place to record or change a patient's allergy (registration form, triage, consultation, patient file).
- **What happened:** None exists. Allergy is only fixed sample data ("None" for every new patient), so the scenario "record Penicillin, then prescribe Amoxicillin" cannot be done.
- **What should happen:** Registration, triage and the doctor can add or edit allergies, with who and when.
- **Fix:** Add an allergy field (with coded list) to registration and the patient file, shown in the patient banner.

### DH-005 · High · Tested
- **Where:** Annai, Front desk, Register patient, `/clinic/c101/front/register`.
- **Steps:** Register with: mobile 5840011111; age -5; age 300; age 5.5; DOB 01-01-1876 (150 years). Click **Register and issue token**.
- **What happened:** All five were saved ("5840011111", age -5, 300, 5.5 and 150 years). Only 9-digit, 11-digit, dash, +91 and letter mobiles, a future DOB and a missing age were rejected.
- **What should happen:** Mobile must start 6 to 9; age 0 to about 120, whole numbers; DOB not older than about 120 years.
- **Fix:** Add the same range rules used on Phone bookings (start 6 to 9) and numeric limits on age and DOB.

### DH-006 · High · Tested
- **Where:** Vellore Care Network (fee policy "mandatory registration fee"), Front desk, patient visit at Fee stage, `/clinic/c134/front/ws/<visit>`.
- **Steps:** Register a patient, tick consent and **Save and verify**. In "Collect the registration fee" enter 0, then (new patient) -300, then (new patient) 9999999, click **Collect**.
- **What happened:** All three were accepted, the patient moved to Check-in and the payment list recorded 0, -300 and 9999999.
- **What should happen:** A mandatory fee must be more than 0 and not more than a sensible limit; negative amounts are never allowed.
- **Fix:** Validate the fee amount (greater than 0, at most the catalogue fee plus a limit) before `feePay`.

### DH-007 · High · Tested
- **Where:** Vellore Care Network, Lab technician, Lab bench `/clinic/c134/lab/lab`; Doctor, Results `/clinic/c134/doctor/ws/<visit>`.
- **Steps:** Doctor orders "Complete blood count", nurse collects, lab clicks **Accept specimen**, types -5 in the result box, **Enter result**. Then as doctor click **Review and release**.
- **What happened:** -5 was accepted, the input disappeared (no way to correct), and the doctor released it. No unit, no reference range and no abnormal flag is shown; only "Potassium above 6" is ever marked critical. Text "abc" was rejected with "Enter a number."
- **What should happen:** Results have units and ranges, abnormal values are flagged, impossible values are rejected, and a wrong entry can be corrected with a recorded reason.
- **Fix:** Add per-test unit and range, validate the number, flag high/low, and add "amend result" with a reason.

### DH-008 · High · Tested
- **Where:** Vellore Care Network, Pharmacist `/clinic/c134/pharm/ws/<visit>`; Clinic admin, Purchase orders `/clinic/c134/admin/g3/po`.
- **Steps:** Dispense a signed prescription (Paracetamol 650 mg) and watch the stock table on `/clinic/c134/pharm/pharmacy`. Then place a purchase order and click **Receive**.
- **What happened:** The visit log says "stock deducted by batch" and the order says "Stock updated", but every batch quantity stayed the same (240, 80, 60, 300, 150, 90). The batch table is one list shared by all clinics.
- **What should happen:** Dispensing lowers the batch; receiving raises stock; each clinic has its own stock.
- **Fix:** Keep stock per clinic and subtract on dispense and add on receive.

### DH-009 · High · Tested
- **Where:** Annai, Pharmacist, Pharmacy `/clinic/c101/pharm/pharmacy` and `/clinic/c101/pharm/ws/v107`.
- **Steps:** Open a prescription in the pharmacy queue and look for partial dispense, out-of-stock, expired batch or substitute.
- **What happened:** Only one button, "Pack, call patient and dispense", which dispenses everything. "Out of stock" is only a chip. No partial dispense, no substitute, no expired-batch block.
- **What should happen:** Each line can be dispensed in full, in part, replaced by a substitute, or marked unavailable, with a reason.
- **Fix:** Add a per-line quantity, a substitute picker and an out-of-stock action that tells the doctor.

### DH-010 · High · Tested
- **Where:** Vellore Care Network, Billing `/clinic/c134/billing/home`; Admin `/clinic/c134/admin/g2/eod` and `/clinic/c134/admin/home`.
- **Steps:** At billing, record two cash payments (₹50 fee and ₹300) on one visit. Then compare Billing home, End-of-day reconciliation and Admin home "Collections by mode".
- **What happened:** Payments are stored as "cash" (lower case) but the totals look for "Cash". Billing home says "Cash expected ₹418" and End-of-day says "₹418 cash, ₹0 digital" (my ₹350 is missing). Admin home puts it under "UPI, card" and its two lines add to more than "Revenue today".
- **What should happen:** All cash payments count as cash everywhere; the lines add up to Revenue today.
- **Fix:** Use one payment-mode code list and compare case-insensitively.

### DH-011 · High · Tested
- **Where:** Vellore Care Network, Clinic admin, Admin home `/clinic/c134/admin/home`.
- **Steps:** Click the tile "Completed 2". Click "Checked in 10".
- **What happened:** "Completed 2" opens `/clinic/c134/admin/queue/bill` (the "Pharmacy and billing" list) showing 2 patients who are not completed; completed visits cannot be listed anywhere. "Checked in 10" opens a list of 9.
- **What should happen:** Each tile opens the list behind it with the same number.
- **Fix:** Add a Completed list (closed visits) and make Checked in count and list use the same rule.

### DH-012 · High · Tested
- **Where:** Vellore Care Network, Clinic admin, Possible duplicates `/clinic/c134/admin/g1/dups`.
- **Steps:** Register "Ravi Kumar" twice with the same mobile (second is blocked, so also register "Ravi Kumar" with a different mobile). Open the Duplicates screen. Pick "Record B", enter PIN 4821, click **Merge records**.
- **What happened:** The screen always shows the same unrelated pair (Nila Karthikeyan, 35 F and Murugan Selvam, 58 M, different mobiles) under "Matched on a similar name and mobile". Your duplicate is never listed. After Merge it says "visits, invoices and scans were moved" but no patient or visit changed.
- **What should happen:** The screen lists real suspected pairs; a merge moves records and is logged.
- **Fix:** Build the pair list from the duplicate key and perform and audit the merge.

### DH-013 · High · Tested
- **Where:** Vellore Care Network, Clinic admin, Consent and data requests `/clinic/c134/admin/g1/consent`; Front desk patient visit.
- **Steps:** Log a request type "Withdraw consent" for "Ravi Kumar", click **Apply and audit**. Open his visit.
- **What happened:** The request shows "Applied" but the visit still says "Consent signed". There is no list of consents (who, what, when). "Decline with reason" has no reason box.
- **What should happen:** Withdrawal changes the patient's consent status, blocks further use, and appears in a consent list with who, what and when; declining asks for a reason.
- **Fix:** Link the request to the patient record, add a consent register screen, add a reason field.

### DH-014 · High · Tested
- **Where:** Platform owner (staff console), Security, `/super/security`.
- **Steps:** Click **Freeze the clinic** on the Annai alert. Open `/clinic/c101/front/home` and `/clinic/c101/front/register`.
- **What happened:** The clinic froze at once with no confirmation, no reason, no list of what it affects. The page promises "Staff cannot sign in; the owner sees a notice" but the front desk still works fully and the header still says "Live". **Restore** works with one click and no recorded reason.
- **What should happen:** Freeze asks for confirmation and a reason, says what it affects, and blocks the clinic; restore records who, when and why.
- **Fix:** Add a confirm dialog with reason, enforce the freeze in `shell()`, and log both actions.

### DH-015 · High · Tested
- **Where:** Platform owner, Releases and flags, `/super/releases`.
- **Steps:** Click **Disable** on "ABDM hooks"; drag a rollout slider; click **Pause**; click **Roll back** on release 0.9.4.
- **What happened:** Each acts at once. No confirmation, no reason. "Disable" sets "Who gets it" to None and 0%. The release log shows only versions; none of these actions are logged with who and when. Roll back does nothing visible.
- **What should happen:** Risky actions ask for confirmation and are logged with who, when and why.
- **Fix:** Add confirm dialogs and write an audit entry for every flag, slider and rollback action.

### DH-016 · High · Tested
- **Where:** Vellore Care Network, Billing, billing a visit, `/clinic/c134/billing/ws/<visit>`; Admin Approvals `/clinic/c134/admin/g2/appr`.
- **Steps:** At billing enter a discount of 9999 with reason "test" (limit is 10%). Open the approvals queue.
- **What happened:** The message says "sent to the owner for approval" (only visible in the audit log) but nothing appears in the approvals queue and the discount is not applied.
- **What should happen:** An over-limit discount creates a queue item showing who asked, amount and reason.
- **Fix:** Push the request into `x.appr` with requester, reason and time.

### DH-017 · High · Tested
- **Where:** Vellore Care Network, Clinic admin, Refunds `/clinic/c134/admin/g2/refund` and Approvals `/clinic/c134/admin/g2/appr`.
- **Steps:** Raise a refund of ₹50, then another of ₹400 against an invoice that was paid ₹418. Approve (PIN 4821).
- **What happened:** Both were accepted (total ₹450 above ₹418 paid). After approval the invoice's payments and balance did not change. The same person raised and approved it. Front desk and Billing have no Refund menu at all, so they cannot raise one.
- **What should happen:** Total refunds cannot exceed the amount paid; an approved refund changes the bill; the requester cannot approve their own request; front desk and billing can raise requests.
- **Fix:** Cap by (paid minus earlier refunds), post an approved refund as a negative payment, block self-approval, and add Refund to the front desk and billing menus.

### DH-018 · High · Tested
- **Where:** Any clinic, any role, by editing the address.
- **Steps:** As Front desk (`/clinic/c134/front/home`) change the address to `/clinic/c134/admin/g2/appr`, then `/clinic/c134/admin/setup/9`, `/clinic/c134/admin/g4/audit`, `/clinic/c134/doctor/consult`. As Pharmacist open `/clinic/c134/admin/g2/exp`. Open `/clinic/c134/unknownrole/home`.
- **What happened:** Every address opens with that role's full menu: approvals, expenses, staff, audit log and doctor lists are open to front desk, nurse, pharmacy and billing. An unknown role name silently opens the **Clinic owner / admin** view.
- **What should happen:** A role can only open its own screens; an unknown role shows "Not allowed".
- **Fix:** Check the signed-in role against the role in the address; never fall back to admin.

### DH-019 · High · Tested
- **Where:** Annai, Front desk, Queue board `/clinic/c101/front/queue`; Patient file `/clinic/c101/front/files/p1`; Pharmacist `/clinic/c101/pharm/files/p1`.
- **Steps:** As Front desk open the queue board, then a patient file.
- **What happened:** The front desk sees clinical text ("Chest discomfort since morning · SpO2 88% below 94%", "Fever for 3 days, body ache"), alert lines and the Diagnosis column; the pharmacist sees the same file.
- **What should happen:** Clinical details are hidden or limited for roles that do not treat the patient.
- **Fix:** Show only token, name and stage to front desk; hide diagnosis and notes by role.

### DH-020 · High · Tested
- **Where:** Annai, Front desk, Phone bookings `/clinic/c101/front/phone`.
- **Steps:** Look for a date. Try to book Meena Devi for tomorrow, then for a past date.
- **What happened:** There is no date field; only today's time slots (including 09:00 though it is evening). The same patient could be booked twice. **Reschedule** always moves to the first free slot with no choice, and **Cancel** acts with no confirmation.
- **What should happen:** Choose a date (not in the past), choose the new slot when moving, ask before cancelling, block the same patient twice in one slot.
- **Fix:** Add a date picker with future-only dates, a slot picker for reschedule and a cancel confirmation.

### DH-021 · High · Tested
- **Where:** Annai, Nurse, Emergency cart `/clinic/c101/nurse/crash`.
- **Steps:** Try to mark one item missing or expired and sign. Sign with one box unticked.
- **What happened:** Each row only has a tick "Present and working". Signing with any box unticked says "Tick every item before signing". There is no way to record a missing or expired item, so a failed check cannot be signed or reported. The expiring-soon items have no "replace" action.
- **What should happen:** Each item can be OK, missing, expired or low, with a note; incomplete or failed checks are saved and flagged.
- **Fix:** Replace the tick with a status choice per item and allow signing with exceptions.

### DH-022 · High · Tested
- **Where:** Annai, Doctor, Consultation `/clinic/c101/doctor/ws/v103`.
- **Steps:** In Assessment search for "bronch" and "zzzz".
- **What happened:** Assessment is a drop-down of 5 diagnoses (viral fever, URI, diabetes, hypertension, chest pain). There is no search, so "Bronchitis" cannot be found, and "no result" never happens. With the "coded diagnosis required" gate on, a visit for any other condition cannot be signed.
- **What should happen:** A type-ahead search of everyday terms with ICD-10 codes and a clear "no match" message.
- **Fix:** Load a real ICD-10 shortlist with search, and a free-text diagnosis route with a reason when none fits.

### DH-023 · High · Tested
- **Where:** Annai, Doctor, Consultation, Prescription `/clinic/c101/doctor/ws/v103`.
- **Steps:** Add Paracetamol with dose "0"; with dose empty; with duration empty or "0 days"; then Metformin with dose "-1 tab" and duration "-3".
- **What happened:** Dose "0" was accepted; dose and duration are free text with no checks (no range, no empty check). Frequency and duration are not structured, so they cannot be checked against the dose limit.
- **What should happen:** Dose must be greater than 0, duration must be a positive number of days, both required.
- **Fix:** Use numeric dose and days fields with limits per drug, and block empty values.

### DH-024 · High · Tested
- **Where:** All clinics, every action that saves and then re-draws the page (examples: register, Save and verify, Request go-live, Hospital choice on `/join`, Escalate, Sync now).
- **Steps:** Click **Save and verify** with consent unticked; click **Request go-live** on an incomplete setup; click **Send request** on `/join` with "Hospital (not supported yet)".
- **What happened:** The message is shown for a moment and then erased by the page re-draw, so it is never seen. The lead for a Hospital was created anyway, and the "Registered Ravi Kumar" confirmation never appears.
- **What should happen:** Every action shows a visible confirmation or error that stays until read.
- **Fix:** Re-create the toast after `render()` (store the message and show it in `render`).

### DH-025 · High · Tested
- **Where:** `/join` and every setup stage form (example `/clinic/c168/admin/setup/2`).
- **Steps:** On `/join` click "Your name", type a name, press **Tab**, type a mobile number. Then click Clinic name, type, click City, type. Click **Send request** once.
- **What happened:** After each field change the whole form re-draws: focus drops to the page body, the next typed text goes nowhere (mobile number lost), a click on the next field is swallowed, and **Send request** needs a second click.
- **What should happen:** Focus and typed text stay put; one click works.
- **Fix:** Update the data on change without re-rendering the form (or restore focus and cursor after render).

### DH-026 · High · Tested
- **Where:** New clinic, Clinic owner, Setup stage 4, `/clinic/c170/admin/setup/4`.
- **Steps:** Open Feature switches, change nothing, click **Mark stage done and continue** (never open the "Complete" tab or click **Commit all switches**).
- **What happened:** Stage 4 became Done. Sidebar, roles, catalogue and the checklist were never built, yet later stages unlock.
- **What should happen:** Stage 4 can only be done after the switches are committed.
- **Fix:** Require `commit` before marking stage 4 done.

### DH-027 · High · Tested
- **Where:** Annai, Front desk (`/clinic/c101/front/home`) and Nurse (`/clinic/c101/nurse/home`) at 768 px and 375 px; Staff console `/super/home`.
- **Steps:** Resize to 768 and 375. Look for menu items.
- **What happened:** Below 860 px the side menu is hidden and a bottom bar shows only the first 5 items (Front desk has 10: Fees, Check-out, Phone bookings, Patient files and Handover cannot be reached; Nurse loses Handover). The staff console has no menu at all on phone or tablet.
- **What should happen:** Every menu item can be reached on every screen size.
- **Fix:** Add a "More" menu to the bottom bar and a menu button for the staff console.

### DH-028 · High · Tested
- **Where:** Vellore Care Network, Clinic owner, Setup Add staff `/clinic/c134/admin/setup/9`.
- **Steps:** Click **Revoke** on the last row ("Dr Anand (owner)").
- **What happened:** The only owner/admin was deleted at once, with no confirmation and no replacement owner. Revoked staff vanish from the list instead of being marked inactive, so history is lost.
- **What should happen:** Revoke asks for confirmation, keeps the person as Inactive, and never removes the last admin.
- **Fix:** Add a confirm dialog, set `status:'Inactive'`, and block revoking the last admin.

---

## MEDIUM

### DH-029 · Medium · Tested
- **Where:** Annai, Front desk, Register patient `/clinic/c101/front/register`.
- **Steps:** Register "A", "R4vi", a 300-letter name, "Ravi 😀 ரவி".
- **What happened:** All saved. Only blank or spaces was rejected. Gender defaults to "F" without a choice prompt, so a forgotten gender is saved as female.
- **What should happen:** Name has a minimum and maximum length and no digits; gender must be chosen.
- **Fix:** Add name pattern (2 to 80 letters), and start Gender on "Choose...".

### DH-030 · Medium · Tested
- **Where:** Annai, Front desk, Register patient `/clinic/c101/front/register`.
- **Steps:** Register Ravi Kumar (mobile 9840011111). Register him again with the same mobile. Then register "Ravi Kumar", DOB 14-03-1985, a different mobile.
- **What happened:** The second attempt is a red message under the mobile field only: no "open existing", "create anyway" or "merge" button (the user must search by hand). The third (same name and DOB) was saved with no warning. "Ravi K" and "Kumar Ravi" are also blocked with no way forward, though a family phone with a different name is allowed.
- **What should happen:** A duplicate warning with buttons: open existing, create anyway (with reason), send to merge.
- **Fix:** Show a duplicate dialog with those three choices and also check name plus date of birth.

### DH-031 · Medium · Tested
- **Where:** Annai, Front desk, registration then visit `/clinic/c101/front/ws/<visit>`.
- **Steps:** Tick "Privacy and treatment consent" on the registration form and register.
- **What happened:** The visit opens at "Verification and consent", asks for the consent again, and the banner already says "Consent signed". The patient is asked twice and the stage names disagree.
- **What should happen:** One consent step; the stage skips if consent is already recorded.
- **Fix:** Either remove the consent box from the registration form or advance past verify when consent exists.

### DH-032 · Medium · Tested
- **Where:** Annai, Front desk, Register `/clinic/c101/front/register` (child Aarav S, 6).
- **Steps:** Register a child of 6 with attendant left empty, click Register. Open the visit and tick only privacy consent.
- **What happened:** Saved with no guardian name (the field is optional). The only extra step is a tick "Guardian signed for the minor"; no guardian name, relation or phone is stored.
- **What should happen:** Under 18: guardian name and phone required at registration.
- **Fix:** Make attendant name and phone required when age is under 18.

### DH-033 · Medium · Tested
- **Where:** Annai, Front desk, Register `/clinic/c101/front/register`.
- **Steps:** Enter DOB 14-03-1985, register. Open the patient file `/clinic/c101/front/files/<id>`. Also try DOB 31-12-2000.
- **What happened:** Age is computed as this year minus birth year (DOB 31-12-2000 gives 26, true age 25) and the date of birth is not saved at all.
- **What should happen:** Save the DOB and compute exact age.
- **Fix:** Store `dob` and compute age from the full date.

### DH-034 · Medium · Tested
- **Where:** Annai, Front desk to Nurse to Doctor, `/clinic/c101/nurse/ws/<visit>`, `/clinic/c101/doctor/ws/<visit>`.
- **Steps:** Register with "Reason for visit" = "fever and cough for 3 days". Check in. Open the nurse triage form and then the doctor's consultation.
- **What happened:** The nurse's "Chief complaint" box and the doctor's "Subjective" box are empty. The doctor's Objective line shows only BP and SpO2; pulse and temperature are not shown.
- **What should happen:** The reason typed at registration and all vitals are visible downstream without retyping.
- **Fix:** Copy `reason` into `note.s`, and show all recorded vitals in the doctor's banner.

### DH-035 · Medium · Tested
- **Where:** Annai and Vellore Care Network, Nurse, Triage `/clinic/c101/nurse/ws/<visit>`.
- **Steps:** Look for weight, height, respiratory rate, BMI.
- **What happened:** Triage has only BP, pulse, temperature and SpO2 (set by the clinic's vitals list). No respiratory rate, no weight/height and no automatic BMI. Pulse 140 raised no alert (only SpO2, temperature and BP have thresholds). Abnormal values only fast-track; no "escalate to doctor" choice is offered at triage.
- **What should happen:** Vitals include RR, weight and height with automatic BMI; abnormal pulse and RR are flagged and an escalate action is offered.
- **Fix:** Add the vitals, a BMI calculation and pulse/RR thresholds, and an Escalate button.

### DH-036 · Medium · Tested
- **Where:** Annai, Nurse, Observation chart `/clinic/c101/nurse/observe/v102`.
- **Steps:** Save readings 190/120, pulse 140, SpO2 86, temp 103.5. Click **Escalate to doctor**. Open `/clinic/c101/doctor/home` and the doctor's visit. Then save BP 80/120.
- **What happened:** Flags use different limits from triage (SpO2 below 92% here, below 94% at triage; systolic 90 to 180 here, above 140/90 at triage). Escalation is only a line in the visit log: the doctor's home and banner show no new alert. BP 80/120 (diastolic above systolic) is accepted.
- **What should happen:** One set of thresholds; an escalation raises a visible alert for the doctor.
- **Fix:** Use the clinic thresholds for both screens and add the escalation to `v.alerts`.

### DH-037 · Medium · Tested
- **Where:** Annai, Nurse, Handover `/clinic/c101/nurse/handover`; Doctor `/clinic/c101/doctor/handover`.
- **Steps:** Fill Assessment and Recommendation, click **Hand over**. Switch to Doctor, click **Acknowledge as incoming**.
- **What happened:** The record shows "Morning shift · 08:31 PM Acknowledged 08:31 PM". It does not say who sent it or who acknowledged it, and anyone (including the sender) can acknowledge. The same single handover is shown to every role.
- **What should happen:** Sender, time, acknowledger and acknowledgement time are recorded; the sender cannot acknowledge.
- **Fix:** Store user names with each step and block self-acknowledgement.

### DH-038 · Medium · Tested
- **Where:** Annai, Doctor, Consultation, Prescription `/clinic/c101/doctor/ws/v103`.
- **Steps:** Add Paracetamol, then add Paracetamol again. Look for Paracetamol 500 mg, route and frequency choices.
- **What happened:** The second add shows "A reason is needed to repeat it" but there is no reason box, so repeating is impossible. Only 5 fixed medicines exist (Paracetamol is 650 mg only, no 500 mg), frequency has 3 options (no TDS/QID/SOS), and there is no route field.
- **What should happen:** A searchable drug list, frequency and route choices, and a reason box for a deliberate repeat.
- **Fix:** Expand the formulary and add `route`, standard frequencies and an override reason.

### DH-039 · Medium · Tested
- **Where:** Annai, Doctor, signed visit `/clinic/c101/doctor/ws/<signed visit>`.
- **Steps:** Sign with PIN 4821, then try to correct the note. Also sign with 0000 and empty.
- **What happened:** After signing, no edit, addendum or unlock-with-reason exists. Wrong and empty PINs say "PIN does not match. Demo PIN is 4821." (the message reveals the PIN) and there is no limit on attempts.
- **What should happen:** A locked note allows an addendum or an unlock with a reason; a wrong PIN does not reveal the right one and is limited.
- **Fix:** Add "Add addendum" and "Unlock with reason" and remove the PIN from the message and placeholder.

### DH-040 · Medium · Tested
- **Where:** Vellore Care Network, Front desk, check-out `/clinic/c134/front/ws/<visit>` and Billing `/clinic/c134/billing/ws/<visit>`.
- **Steps:** At billing, pay ₹350 of ₹639 and click **Continue**. At check-out set the follow-up date to 01-01-2020 and click **Hand out, set follow-up and close**.
- **What happened:** The visit moved on and closed with ₹289 unpaid, without "Mark credit due" or any prompt. The follow-up date was ignored: the handout always says "Follow-up in 7 days"; a past date was accepted.
- **What should happen:** Continue with a balance asks for credit or payment; the follow-up date chosen is saved and must be in the future.
- **Fix:** Block Continue unless balance is zero or credit is marked; save and validate the follow-up date.

### DH-041 · Medium · Tested
- **Where:** Annai, Front desk, Bookings `/clinic/c101/front/bookings` and Online bookings `/clinic/c101/front/online`.
- **Steps:** Click **Reschedule or cancel** on any booking. Click **Check in** on "Meena Devi" (phone booking).
- **What happened:** "Reschedule or cancel" (5 buttons) only shows "Prototype: this action is described in the blueprint…" while the Phone bookings screen has working Reschedule and Cancel. Check in creates a new patient aged 30, gender "?", ID "(pending)" instead of linking to the existing Meena Devi.
- **What should happen:** The same working actions everywhere; check in links to the existing patient.
- **Fix:** Reuse `phoneMove` and `phoneCancel` on these screens; match booking to patient by mobile.

### DH-042 · Medium · Tested
- **Where:** `/join` (New client, step 1).
- **Steps:** Send the request empty, then with mobile "123" and clinic "X", then mobile "abcdefghij".
- **What happened:** Empty: one general pop-up message with no field marked. All the other inputs were accepted and a lead was created. The form has no email field, so email checks cannot be done. Choosing "Hospital (not supported yet)" still created a lead and a trial clinic.
- **What should happen:** Messages next to each field (not a pop-up); a valid mobile; hospitals are not trialled.
- **Fix:** Add per-field validation (10-digit mobile, name length) and stop the flow for hospitals.

### DH-043 · Medium · Tested
- **Where:** New clinic, Setup stage 2 `/clinic/c168/admin/setup/2`.
- **Steps:** Fill stage 2 with valid data and change one field at a time: phone 5840011111; emergency 5840011111; emergency 108; phone "+91 98400 11111"; support number "abc"; name of 300 letters; pincode 000000; city "12345"; name "A".
- **What happened:** Accepted: mobile and emergency number starting 5, "98400-11111", support number "abc", 300-letter name, pincode 000000, numeric city. Rejected: emergency 108 (a national emergency number) and "+91 98400 11111". Name "A" says "Clinic name is required" although a name was typed.
- **What should happen:** Mobile starts 6 to 9; emergency allows 108/112; "+91" and spaces are cleaned; support number is checked; name has a length range with a matching message.
- **Fix:** Normalise phone input first, then validate; apply max length and pincode and city rules.

### DH-044 · Medium · Tested
- **Where:** New clinic, Setup stages 6, 8, 9, 10, 12 (`/clinic/c170/admin/setup/<n>`).
- **Steps:** Mark done: stage 9 with no doctor added; stage 8 after setting a price of -5 and an empty item name; stage 12 with the three ticks and the owner name empty; stage 6 with the "Doctor deficit" message showing.
- **What happened:** Each became Done with no message. Stage 9 only fails later on the readiness list; stage 8 keeps a nameless item at ₹-5; stage 12 has no signer name; stage 10 has no checks.
- **What should happen:** Required fields and sensible values are checked when marking done.
- **Fix:** Add stage validators (price at least 0, name required, doctor required in stage 9, name required in stage 12).

### DH-045 · Medium · Tested
- **Where:** New clinic, Setup, after any "Mark stage done and continue", `/clinic/c170/admin/setup/1`.
- **Steps:** Complete stage 2 and click **Mark stage done and continue**.
- **What happened:** The next page is Setup home (stage 1), because stage 1 is always "not done", not the next stage. Every stage ends at the home page.
- **What should happen:** Continue goes to the next stage in order.
- **Fix:** Skip stage 1 when picking the next stage.

### DH-046 · Medium · Tested
- **Where:** New clinic, Setup stage 5 Legal details `/clinic/c170/admin/setup/5`.
- **Steps:** Enter a licence date equal to today (27-11-2026) and leave the others valid. Enter GSTIN "33abcde1234f1z5". Leave a licence "Pending" with number and date.
- **What happened:** A date equal to today is accepted although the message says "must be after today". Lower-case GSTIN and any 15 letters/digits pass (no format check). Readiness says "Every licence has a number, a document and a validity date ✗" without naming which licence.
- **What should happen:** Message and rule agree; GSTIN is checked against its format; the failing licence is named.
- **Fix:** Use "on or after today" in the text (or reject today), validate GSTIN pattern, name the licence in the readiness line.

### DH-047 · Medium · Tested
- **Where:** New clinic, Setup stage 7 `/clinic/c170/admin/setup/7`; the new role's home `/clinic/c170/crx171/home`.
- **Steps:** Add a custom role "Phlebotomist", complete setup, go live, open the role.
- **What happened:** The role appears in the "View as" list and matrix, but its page is a heading with nothing else, no menu items beyond Home and no message that it has no duties.
- **What should happen:** An empty role says what it can do and how to give it duties.
- **Fix:** Show an empty-state message with a link to Roles and access.

### DH-048 · Medium · Tested
- **Where:** New clinic setup; sample clinics `/clinic/c119/doctor/orders`, `/clinic/c152/admin/home`.
- **Steps:** In the engine (stage 4 switches) turn off one at a time: fee collection, triage, billing. Open the solo clinic doctor's menu and the minimal clinic admin home.
- **What happened:** With Fee collection off the Front desk and Billing menus still have "Fees". With Triage off the Nurse also loses Observation and Emergency cart (they do not depend on triage). Solo Karthik (no nurse) still has "Nurse orders" and a page that says "The nurse cannot prescribe…". Anbu (billing off) still shows "Revenue today ₹318".
- **What should happen:** Menus and cards follow the switches exactly.
- **Fix:** Derive `nav` and admin cards from the same switches (fees from `reg.fee`, observation and cart independent of triage, revenue from `bill.on`).

### DH-049 · Medium · Tested
- **Where:** Staff console, Finance `/super/finance`.
- **Steps:** Click **Verify and set billing Active** on a UTR.
- **What happened:** The UTR is marked Verified in one click; there is no field to compare the bank reference, amount or date, and no confirmation.
- **What should happen:** The verifier enters or confirms the bank reference and amount before marking verified.
- **Fix:** Add a reference field and confirm step; log who verified.

### DH-050 · Medium · Tested
- **Where:** Vellore Care Network, Clinic admin, Rota `/clinic/c134/admin/g3/rota`; Leave `/clinic/c134/admin/g3/leave`.
- **Steps:** Send the same leave request twice; approve one for Dr Anand R on Monday; check the rota.
- **What happened:** Both identical requests were accepted. After approving, the rota shows no change and no cover warning for Monday. A person can only have one shift per cell, so a double booking cannot be tried.
- **What should happen:** Duplicates are blocked and approved leave updates the rota and its cover check.
- **Fix:** Reject duplicate requests; mark approved leave in the rota and recompute cover.

### DH-051 · Medium · Tested
- **Where:** Vellore Care Network, Clinic admin, Standards table in setup stage 12 `/clinic/c134/admin/setup/12`; Consultation `/clinic/c134/doctor/ws/<visit>`.
- **Steps:** Read the standards table and the diagnosis list.
- **What happened:** "ICD-10: Supported" and "LOINC and UCUM: Supported" while the only diagnosis list has 5 entries and tests carry a code label only (no code set or value checks behind them).
- **What should happen:** The table says "Partial: 5 sample codes" until a real code set is loaded.
- **Fix:** Change the status text to what exists today.

### DH-052 · Medium · Tested
- **Where:** All clinics, all screens.
- **Steps:** Open the start page, then `/super/leads` and `/super/clinics`.
- **What happened:** Garbled characters: "13 visit steps Â· 6 roles Â· 10 patients", "Â·" between lead details, and "â‚¹14,999" for the rupee sign in the staff console and finance rows.
- **What should happen:** "·" and "₹" show correctly.
- **Fix:** Save `ui.js` and the other script files as UTF-8 without double encoding.

### DH-053 · Medium · Tested
- **Where:** All pages.
- **Steps:** Open any screen and read the browser tab title.
- **What happened:** The title is "DoctoHeal Clinic App" on every screen, clinic, role and setup stage. The file also has no doctype, so the browser uses quirks mode.
- **What should happen:** Title names the screen and clinic (for example "Triage queue · Annai Family Clinic").
- **Fix:** Set `document.title` in `render()` and add `<!doctype html>`.

### DH-054 · Medium · Tested
- **Where:** Annai, Front desk, Doctor, Billing screens at 768 and 375 px (`/clinic/c101/front/home`, `/clinic/c101/doctor/ws/v103`).
- **Steps:** Count buttons, links and fields smaller than 44 px.
- **What happened:** 28 of 41 on Front home, 24 of 29 on the Doctor visit and 94 of 99 on the rota are under 44 px high or wide.
- **What should happen:** Tap targets about 44 px.
- **Fix:** Raise the minimum height and padding on buttons, chips and nav links at small widths.

### DH-055 · Medium · Tested
- **Where:** Annai, Front desk, any screen showing a patient name or Handover `/clinic/c101/nurse/handover`.
- **Steps:** Register a patient whose name is 400 "W" with no spaces; type the same in Handover Assessment and click Hand over.
- **What happened:** The page gets a horizontal scroll bar (about 6,400 px wide on the visit and 5,300 px on Handover) and the layout slides sideways.
- **What should happen:** Long words wrap or cut inside the box.
- **Fix:** Add `overflow-wrap:anywhere` to text blocks.

### DH-056 · Medium · Tested
- **Where:** Doctor Consultation `/clinic/c101/doctor/ws/v103` and Billing `/clinic/c101/billing/ws/v109`; Front desk register.
- **Steps:** Tab through the form and screen-reader names; press **Enter** in the Age field of the registration form.
- **What happened:** The diagnosis, medicine, frequency, test and procedure selects (9 controls) and 4 billing inputs have no label (placeholder only). Enter does not submit the registration form. It takes 20 Tab presses (menus) to reach the first form field and there is no skip link.
- **What should happen:** Every control has a label; Enter submits; a skip link exists.
- **Fix:** Add `<label>`s, wrap forms in `<form>` (Enter submits), add a skip-to-content link.

### DH-057 · Medium · Tested
- **Where:** All clinics, "Waiting to sync" dialog (any screen after going Offline and acting).
- **Steps:** Click Offline, register a patient, book by phone, click **Online**. Press **Esc**. Look at the page header.
- **What happened:** Esc does not close the dialog and focus stays behind it. While offline there is no banner (only the button text "Offline"). The list says "08:36 PM · register", "bkIn", "phoneBook" without the patient. The confirmation after "Sync now" is not seen (DH-024).
- **What should happen:** Esc closes; focus moves into the dialog; a visible Offline banner; readable entries with the patient.
- **Fix:** Add `keydown` Esc and focus handling, an offline banner, and human-readable queue text.

### DH-058 · Medium · Tested
- **Where:** Annai, Billing visit `/clinic/c101/billing/ws/v109`; Doctor signed visit (print button in top bar).
- **Steps:** Emulate print on the bill, the patient file, the analytics report and the admin home.
- **What happened:** The bill prints with the stage strip, the visit log and the payment box, not as a clean invoice; there is no bill-only print or receipt. On the patient file, analytics report and admin home the clinic name is not printed (the header is hidden).
- **What should happen:** Bills, prescriptions, files and reports print as clean documents headed with the clinic name.
- **Fix:** Add a print-only header with the clinic name and print just the document block.

### DH-059 · Medium · Tested
- **Where:** Annai (group), Front desk or Doctor, any visit `/clinic/c101/front/ws/<visit>`.
- **Steps:** Open **Emergency: temporary record**, which sits next to **Register** on `/clinic/c101/front/register`.
- **What happened:** One click creates an "Unknown patient (emergency)" at the front of the doctor's queue, with no confirmation. No break-glass access to existing clinical records with a reason is offered anywhere.
- **What should happen:** Confirm emergency creation; offer break-glass record access with a reason that is logged.
- **Fix:** Add a confirm step and a break-glass dialog with reason and audit entry.

### DH-060 · Medium · Tested
- **Where:** New clinic, Clinic owner, Setup home `/clinic/c168/admin/setup/1`.
- **Steps:** On Setup home try to reorder stages by keyboard or touch.
- **What happened:** Reordering works only by mouse drag (dependencies hold, stages 1 and 13 do not move). There is no button or keyboard way to move a stage.
- **What should happen:** An accessible way to reorder.
- **Fix:** Add "Move up / Move down" buttons per row.

---

## LOW

### DH-061 · Low · Tested
- **Where:** Annai, Front desk, Register `/clinic/c101/front/register`.
- **Steps:** Click **Search** with the box empty. Search "Kumar Ravi", "+91 98400 11111", "Ravy Kumr". In Patient files search "98400 11111".
- **What happened:** Empty search says "No match. Register a new patient"; reversed name, "+91" and a misspelling find nothing; "98400 11111" works in Register but not in Patient files.
- **What should happen:** Empty asks for a search; the two search boxes behave the same.
- **Fix:** Share one search function and strip spaces and "+91".

### DH-062 · Low · Tested
- **Where:** Annai, Front desk, visit at Fee stage `/clinic/c101/front/ws/<visit>`.
- **Steps:** Look at the payment mode list and the check-in text.
- **What happened:** Modes show as "cash / upi / card" in lower case; the Check-in step says "Check in and issue token" although the token T-021 was already issued at registration.
- **What should happen:** "Cash / UPI / Card"; wording matches what happens.
- **Fix:** Use display names for modes and reword the check-in step.

### DH-063 · Low · Tested
- **Where:** New clinic, Setup stage 11 `/clinic/c170/admin/setup/11`.
- **Steps:** Sign as physician with PIN 4821.
- **What happened:** The sign date is saved as "11/27/2026" (month first) in an Indian app; wrong PIN shows "Demo PIN is 4821".
- **What should happen:** DD-MM-YYYY; no PIN in the message.
- **Fix:** Format with `en-IN` and drop the hint.

### DH-064 · Low · Tested
- **Where:** All screens with the logo, for example `/`, `/clinic/c101/front/home`.
- **Steps:** Check the text "heal" in the logo against its background.
- **What happened:** Bright teal (#00B09C) on white and on the light page: contrast 2.7:1 and 2.5:1. The patient stage strip separates done, current and to-do only by colour.
- **What should happen:** The darker teal for text; a tick or text for "done".
- **Fix:** Use `--tealtext` for the logo text and add a ✓ before completed steps.

### DH-065 · Low · Tested
- **Where:** All clinics, page load.
- **Steps:** Open the start page and watch the network and the console.
- **What happened:** `favicon.ico` returns 404 and the console shows one red "Failed to load resource" line.
- **What should happen:** No failed file requests.
- **Fix:** Add a favicon file or link.

### DH-066 · Low · Tested
- **Where:** `/super/unknown`, `/clinic/c134/front/unknownview`, `/clinic/c134/front/ws/v999`, `/display/zzz`, `/nonsense`.
- **Steps:** Type each address.
- **What happened:** `/super/unknown` is a blank page with only the header; "Unknown screen.", "Visit not found." and "Not found" have no back link or explanation; `/nonsense` quietly shows the start page.
- **What should happen:** A friendly message with a link back.
- **Fix:** Add a shared "Page not found" block with a link.

### DH-067 · Low · Tested
- **Where:** Vellore Care Network, Admin Expenses `/clinic/c134/admin/g2/exp`.
- **Steps:** Record ₹9,999,999 and ₹6,000.
- **What happened:** Both were accepted; the "Approve" button for ₹6,000 needs no PIN or reason and a large amount has no upper limit.
- **What should happen:** An upper limit and a PIN for approval.
- **Fix:** Cap the amount and require PIN on approval.

### DH-068 · Low · Tested
- **Where:** Annai, Front desk, Tamil switch (button "தமிழ்") on 12 screens including `/` and `/clinic/c101/front/home`.
- **Steps:** Switch to Tamil and back on 10 screens.
- **What happened:** Layout did not break and nothing was cut off. These stay English: the whole start page, the toolbar buttons "Print" and "Online", the clinic name, all long sentences, most chip text, error messages and the Admin cards (about half of the text on each screen).
- **What should happen:** Listed for translation; no layout damage (none seen).
- **Fix:** Add these strings to the dictionary.

---

## Handover gaps (data from the visit run in S100)

| From role | To role | Information | Seen | Typed again | Issue ID |
|---|---|---|---|---|---|
| Front desk | Nurse | Complaint typed at registration | no | yes | DH-034 |
| Front desk | Nurse | Guardian name for a child | no (never stored) | n/a | DH-032 |
| Front desk | Nurse | Consent | partly (banner says signed, then asked again) | yes | DH-031 |
| Nurse | Doctor | Pulse and temperature | no (only BP and SpO2 shown) | no | DH-034 |
| Nurse | Doctor | Escalation from the observation chart | no (log line only) | no | DH-036 |
| Doctor | Pharmacy | Allergy conflict | no warning at prescribing | no | DH-001 |
| Pharmacy | Billing | Dispensed items and stock | bill built from the prescription, stock unchanged | no | DH-008 |
| Billing | Front desk | Balance at check-out | partly (invoice total shown, not the balance) | no | DH-040 |
| Everything | Admin reports | Cash and digital totals | different numbers on Billing, End-of-day and Admin home | no | DH-010 |
| Registration | Patient file | Date of birth | no (not saved) | yes | DH-033 |

---

## Not tested

- S74 Insurance and claims: the screen `/clinic/c134/admin/g2/later` is a "Later release" placeholder; no claim, rejected or part-paid claim could be tried.
- S72 Insurance, GST breakdown and printed bill totals: no insurance step exists; the bill only says "tax inclusive" with no GST lines.
- S103 Two patients with two roles at the same time: one browser session only, so I ran patients one after another; the counts matched after each, but true parallel use was not tested.
- S65 Doctor and patient notification of an abnormal result: a critical potassium alert exists only for that test; other abnormal results cannot be raised (see DH-007).
- S21 Role homes after switching a feature off in a live clinic: after go-live the switches are locked, so effects were checked through the setup engine (menus, steps, queues, documents) and sample clinics, not role by role in one clinic.
- S122 Double-clicking Sign: Register, Fee, Pay and Dispense were double-clicked and produced one record each; Sign was not double-clicked.
- Read only: none of the issues above rely on reading code alone.

Counts: Critical 3, High 25, Medium 32, Low 8.
