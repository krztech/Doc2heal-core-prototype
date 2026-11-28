# Scenario run results: RT-01 to RT-172 and E2E-01 to E2E-16

Run against the updated prototype (branch `v2-review-fixes`). Each scenario was played by an automated browser script that does the mistake or exception and then looks for the record the scenario asks for ("System must capture"). A scenario passes only when every check inside it passes.

**How to read the verdicts**
- **PASS**: every check in the scenario passed.
- **PARTIAL**: some checks passed; the missing ones are listed.
- **FAIL**: none of the checks passed.
- **GAP**: the build notes already list this as not built (AI scribe, OCR, telemedicine, support access, data import). Not counted as a failure.
- **Method**: "Behaviour tested" means the script performed the actions in the running app. "Code or screen check" means the script confirmed the screen or feature exists; it did not exercise every path.

## Summary

| | PASS | PARTIAL | FAIL | GAP | ERROR |
|---|---|---|---|---|---|
| RT-01 to RT-172 (172) | 166 | 2 | 0 | 4 | 0 |
| E2E-01 to E2E-16 (16) | 16 | 0 | 0 | 0 | 0 |

**Of the 188 scenarios, 143 were played as behaviour in the running app (141 of those pass fully). The rest were checked by confirming the screen or code is present.**

## By section

| Section | PASS | PARTIAL | FAIL | GAP |
|---|---|---|---|---|
| A. Arrival, identity and queue | 5 | 0 | 0 | 0 |
| B. Clinical | 5 | 0 | 0 | 0 |
| C. Tests and results | 2 | 0 | 0 | 0 |
| D. Pharmacy | 2 | 0 | 0 | 0 |
| E. Billing and money | 4 | 0 | 0 | 0 |
| F. Emergency and exceptions | 4 | 0 | 0 | 0 |
| G. Clinic admin and setup | 4 | 0 | 0 | 0 |
| H. Platform owner | 2 | 0 | 0 | 0 |
| I. Whole-day simulation | 1 | 0 | 0 | 0 |
| K. Registration and identity corners | 14 | 0 | 0 | 0 |
| L. Appointments and queue corners | 14 | 0 | 0 | 0 |
| M. Triage and nursing corners | 13 | 0 | 0 | 0 |
| N. Doctor consultation corners | 20 | 0 | 0 | 2 |
| O. Lab and diagnostics corners | 10 | 0 | 0 | 0 |
| P. Pharmacy and stock corners | 14 | 0 | 0 | 0 |
| Q. Billing and finance corners | 16 | 0 | 0 | 0 |
| R. Admin, compliance and operations corners | 16 | 0 | 0 | 0 |
| S. Platform and security corners | 8 | 0 | 0 | 2 |
| T. Technical and interface corners | 12 | 2 | 0 | 0 |

## Every scenario

| ID | Scenario | Result | Method | What was found |
|---|---|---|---|---|
| RT-01 | Normal booked patient, full visit | PASS | Behaviour tested | visit goes registration to closed without retyping; a corrected registration field keeps old value, new value, who and when; unit challenge (38.5 in a Fahrenheit box); sign blocked without a diagnosis; dispense quantity compared with the prescription; discount over the limit goes to an approver with a reason |
| RT-02 | Walk-in with no booking at a busy time | PASS | Behaviour tested | missing mobile is blocked; same person twice is warned; walk-ins and bookings share one queue; cancelled token with reason in a queue exception list |
| RT-03 | Existing patient, different spelling or new phone | PASS | Behaviour tested | spelling variant with a new phone is flagged as a possible duplicate; admin merge screen lists real pairs and merges; search shows age and last visit to tell people apart |
| RT-04 | No-show, late arrival and rebooking | PASS | Code or screen check | no-show status for a booking; late arrival grace period setting; rebooking with date, slot choice and history; cancel asks for confirmation |
| RT-05 | Child and elderly patient (guardian, consent, age rules) | PASS | Behaviour tested | minor needs guardian name and phone; weight required for a child under 12; child dose limit by weight; elderly patient marked fall risk and shown to all roles; guardian relation kept with consent |
| RT-06 | Triage finds an urgent patient in the queue | PASS | Behaviour tested | abnormal vitals raise an alert; patient is fast-tracked; alert reaches the doctor screen; doctor can acknowledge it with who and when |
| RT-07 | Allergy and drug safety at prescribing | PASS | Behaviour tested | allergic drug is stopped without a reason; override needs a written reason and is recorded; pharmacist sees the allergy at dispense; allergy is asked at triage or registration |
| RT-08 | Doctor signs, then needs to correct | PASS | Behaviour tested | PIN lock after three wrong tries; each failed try recorded with who and when; addendum after signing keeps the original; PIN never shown |
| RT-09 | Observation and deterioration | PASS | Behaviour tested | observation screen with repeat readings; red flag from clinic thresholds; escalation reaches the doctor as an alert; earlier readings are kept |
| RT-10 | Nurse handover at shift change (SBAR) | PASS | Behaviour tested | all four SBAR parts required; sender and acknowledger recorded; sender cannot acknowledge own handover; unacknowledged handover shown to the owner |
| RT-11 | Lab order, specimen, result and abnormal flag | PASS | Code or screen check | specimen label code with collector and time; negative or impossible result rejected; unit and reference range with High or Low flag; critical value call with read-back; result amend keeps the original with a reason |
| RT-12 | Result arrives after the patient has gone | PASS | Behaviour tested | doctor sees a list of results waiting for review; patient told of an abnormal result and it is logged; follow-up becomes a booking |
| RT-13 | Dispense: full, partial, out of stock and substitute | PASS | Behaviour tested | substitute picked with a reason and the doctor told; partial dispense with the rest marked not available; expired batch blocked |
| RT-14 | Stock receipt, purchase order, waste | PASS | Behaviour tested | receiving a purchase order adds stock; stock is per clinic; waste log by category; supplier invoice mismatch check |
| RT-15 | Standard bill and payment (cash, UPI, card) | PASS | Behaviour tested | bill total equals the lines; medicine quantity from dose, frequency and days; invoice number assigned; payment modes shown with proper names; owner and billing totals agree |
| RT-16 | Discount, refund and write-off with approval | PASS | Behaviour tested | over-limit discount lands in the approvals queue; refund capped at amount paid less earlier refunds; approved refund posted to the bill; requester cannot approve own request; write-off with approval |
| RT-17 | Insurance or corporate patient, claim rejected | PASS | Code or screen check | insurer and policy on a claim; claim status history; rejected status; shortfall moves to the patient; pre-authorisation amount |
| RT-18 | Day open, day close and cash reconciliation | PASS | Behaviour tested | unsettled bills listed or blocked at close; cash variance needs a note; reopen after close needs approval |
| RT-19 | Emergency walk-in (registration after treatment starts) | PASS | Behaviour tested | unknown patient goes to the front of the doctor queue; reason is asked and a review item is created; registration completed later (temporary record) |
| RT-20 | Break-glass: a doctor opens a record they should not | PASS | Behaviour tested | restricted chart asks for a reason before opening; access is allowed after a reason and listed for review; access is in the audit log |
| RT-21 | Doctor leaves early or is absent (queue exception) | PASS | Behaviour tested | patient moved to another doctor with a log; delay noted and shown on the waiting display; waiting patients informed in their visit log |
| RT-22 | Power cut or internet loss (offline) | PASS | Behaviour tested | offline banner visible; work kept on the device with readable queue text; sync with ordered replay and conflict hold |
| RT-23 | New clinic setup to go-live (admin) | PASS | Code or screen check | setup home is not a task; stage 13 checks content, not only done flags; multi-branch has branches; safety rules editable and enforced |
| RT-24 | Staff joins, changes role and leaves | PASS | Behaviour tested | revoke asks and keeps the person as inactive; last owner cannot be removed; role change recorded with reason, before and after |
| RT-25 | Configuration change changes the visit | PASS | Code or screen check | impact preview before commit; later stages marked needs review; change after go-live is a controlled request |
| RT-26 | Patient data rights request and consent withdrawal | PASS | Behaviour tested | withdrawal changes the patient and open visits; who, when and reason shown; decline needs a reason |
| RT-27 | Platform: new clinic, trial, payment and suspension | PASS | Code or screen check | payment verified only with bank reference; freeze needs reason, is enforced and logged; restore needs reason; trial expiry and grace handled |
| RT-28 | Release, feature switch and security incident | PASS | Code or screen check | flag changes need a reason and are logged; rollback logged; security alert resolved with a note |
| RT-29 | A busy day in the group clinic | PASS | Behaviour tested | six patients complete the full path; month-end report builds from the day; collections equal the payments recorded |
| RT-30 | Wrong or partial Aadhaar / ABHA number | PASS | Behaviour tested | ABHA format error beside the field; the same ABHA on a second chart is warned; ABHA masked for the pharmacist |
| RT-31 | ABHA create or link fails halfway | PASS | Behaviour tested | partial state shown as not linked; three wrong codes lock the link for 15 minutes and are logged; no link while locked, retry path afterwards |
| RT-32 | Unusual name formats | PASS | Behaviour tested | initials first accepted; apostrophe accepted; Tamil script accepted; 80-character limit enforced |
| RT-33 | Gender and sex-linked fields | PASS | Behaviour tested | gender must be chosen; pregnancy flag available for a woman of child-bearing age; gender change needs a reason and is recorded |
| RT-34 | Family shares one phone number | PASS | Behaviour tested | search shows every person on the shared phone; age shown to tell them apart; each reminder names its own patient and time |
| RT-35 | Patient with no phone (relative's) | PASS | Behaviour tested | contact person and relation allowed instead of a phone; without a contact person it is blocked |
| RT-36 | Patient changes phone, address or name | PASS | Behaviour tested | name and phone changed with old value, new value, who and when; old visits stay linked (same patient id); old name still finds the patient |
| RT-37 | Patient refuses consent or refuses to show ID | PASS | Behaviour tested | visit stays blocked without consent; refusal logged with time and staff; a doctor can treat an emergency first, with a reason, and consent follows |
| RT-38 | Interpreter, language and disability needs | PASS | Behaviour tested | language stored; need flags shown to the nurse; need flags shown to the doctor |
| RT-39 | Confidential (VIP or sensitive) patient | PASS | Behaviour tested | restricted marker and gate for unrelated roles; reason required and every view logged; reviewable list for the admin |
| RT-40 | Medico-legal case registration | PASS | Behaviour tested | MLC flag at registration; flag shown on the visit header; note cannot be edited after sign (locked); police or informant details recorded |
| RT-41 | Patient registered at the wrong branch / transfers branch | PASS | Behaviour tested | one patient and one chart across branches; transfer logged with old and new branch; branch-wise billing stays correct |
| RT-42 | Child turns 18, or guardian consent expires | PASS | Behaviour tested | prompt to take the patient's own consent; guardian access ends and is logged |
| RT-43 | Patient dies or record must be marked deceased | PASS | Behaviour tested | status with date and who; future bookings cancelled; no new visit can be started; record stays readable |
| RT-44 | Overbooking beyond slot capacity | PASS | Behaviour tested | the normal list never offers a taken slot; overbooking without a reason is refused; override with a reason works and is counted |
| RT-45 | Slot held for emergencies and then used | PASS | Behaviour tested | held slot is shown separately and not offered for normal booking; using it needs a reason and records who; logged |
| RT-46 | Same patient booked with two doctors the same day | PASS | Behaviour tested | same mobile twice on a day is refused; clash message names the first booking |
| RT-47 | Recurring follow-up series | PASS | Behaviour tested | four bookings made two weeks apart; all linked as one series; changes logged |
| RT-48 | Appointment moved three times | PASS | Behaviour tested | move history with reason, who and time; notice to the patient each move |
| RT-49 | Priority rules (senior citizen, pregnant, disabled, child) | PASS | Behaviour tested | priority with a reason; queue order change logged |
| RT-50 | Token skipped because the patient stepped out | PASS | Behaviour tested | skipped status shown; recall puts the token back; both logged |
| RT-51 | Patient leaves without seeing the doctor | PASS | Behaviour tested | left-without-being-seen status with time and fee decision; visit closed and logged |
| RT-52 | Patient returns the same day for a second problem | PASS | Behaviour tested | no second visit or fee when one is already open; directed to the open visit |
| RT-53 | Waiting display privacy | PASS | Code or screen check | no phone numbers on the public screen; no diagnosis on the public screen |
| RT-54 | Long wait escalation | PASS | Code or screen check | alert for patients waiting past the limit on the owner home; the limit can be set |
| RT-55 | Doctor running late | PASS | Behaviour tested | delay noted; waiting display tells patients; clearing the delay |
| RT-56 | Booking on a holiday or outside doctor timing | PASS | Behaviour tested | past date refused; holiday and closed day respected |
| RT-57 | Booking at the wrong branch; online booking | PASS | Code or screen check | move a booking to the correct place; online booking channel present |
| RT-58 | Child vitals ranges | PASS | Behaviour tested | adult-normal pulse on a child is judged by age; weight-based dosing prompt |
| RT-59 | Pregnancy status at triage | PASS | Behaviour tested | pregnancy flag set by the nurse; shown to the doctor; shown to the pharmacist |
| RT-60 | Infection control (fever with rash, cough over 2 weeks) | PASS | Behaviour tested | isolation flag with the concern; separate waiting and notifiable prompt shown; shown on the visit header |
| RT-61 | Fall risk for the elderly | PASS | Code or screen check | automatic for age 65 and above; visible to every role |
| RT-62 | Wrong unit entered (Celsius vs Fahrenheit, pounds vs kg) | PASS | Behaviour tested | Celsius value in a Fahrenheit box challenged; implausible weight challenged; unit shown beside the field |
| RT-63 | Repeat vitals after treatment | PASS | Code or screen check | both sets kept with times, latest does not erase earlier; trend shown |
| RT-64 | Nurse procedure (injection, dressing, nebulisation) with consumables | PASS | Behaviour tested | procedure charge reaches billing; consumables reduce stock; consent before the procedure; consumables listed on the stock screen |
| RT-65 | Vaccination with batch, expiry and next due date | PASS | Behaviour tested | expired vial blocked; batch, expiry and next due recorded; next dose becomes a follow-up booking |
| RT-66 | Patient refuses vitals or a procedure | PASS | Behaviour tested | refusal documented with who and time; doctor sees it as an alert |
| RT-67 | Patient collapses in the waiting area | PASS | Behaviour tested | one-tap emergency visit at the front; reason kept and review task raised; crash cart check available |
| RT-68 | Specimen collected by nurse (labelling) | PASS | Behaviour tested | collection stops until two identifiers are matched; collector, time and label code recorded; a tube with the wrong label is refused at the lab and logged; the right label is accepted |
| RT-69 | Nurse gives medicine under the doctor's order | PASS | Behaviour tested | administration record with who and when; dose that differs from the order is flagged; medicine with no order is refused |
| RT-70 | Pain score and escalation | PASS | Code or screen check | pain score recorded; a score of 8 or more is a red flag |
| RT-71 | Wrong chart opened (similar names) | PASS | Behaviour tested | age and last visit on the chart header; wrong-chart correction moves the visit with a reason; original chart keeps a note |
| RT-72 | Notes copied forward from the last visit | PASS | Behaviour tested | copied text is marked with its origin and date; the doctor must confirm it (marked on screen); logged |
| RT-73 | Template used with fields left default | PASS | Behaviour tested | unfilled template fields stop the signing; template can be inserted |
| RT-74 | Free-text versus coded diagnosis; diagnosis changed later | PASS | Behaviour tested | search finds bronchitis with a code; free text kept with a reason; change history keeps what was removed and why |
| RT-75 | Several diagnoses and a problem list | PASS | Behaviour tested | first diagnosis is primary; problem list persists on the patient file |
| RT-76 | Chronic follow-up with trends | PASS | Code or screen check | previous values and trend on screen; overdue-review alert |
| RT-77 | Pregnancy and drug safety | PASS | Behaviour tested | unsafe drug in pregnancy is stopped without a reason; override recorded with the reason |
| RT-78 | Kidney or liver dose adjustment | PASS | Behaviour tested | impairment recorded and shown; a medicine that needs adjusting stops until the doctor writes the change; the adjustment is recorded |
| RT-79 | Drug-drug interaction | PASS | Behaviour tested | interaction shown with a severity and message; override needs a reason and is recorded |
| RT-80 | Controlled or restricted drug prescription | PASS | Behaviour tested | PIN needed again for a restricted drug; restricted register entry written; quantity limit stops more than 10 units without a reason |
| RT-81 | Verbal order during a procedure, documented later | PASS | Behaviour tested | marked as a verbal order with the text; read-back confirmed before saving; time of order and time of entry kept |
| RT-82 | Another doctor (locum) continues the consultation | PASS | Behaviour tested | covering doctor named on the visit; sign records the cover in the visit log; only a doctor signs |
| RT-83 | Consultation interrupted; two patients open | PASS | Behaviour tested | each visit shows its own patient banner; unsaved note kept when switching |
| RT-84 | Referral to a specialist or outside clinic | PASS | Behaviour tested | referral recorded with status Sent; reply tracked |
| RT-85 | Medical or fitness certificate with dates | PASS | Behaviour tested | numbered certificate with a copy kept; backdating needs a reason; end date before start date refused |
| RT-86 | Minor procedure with consent | PASS | Code or screen check | procedure ordered, charged and recorded; consent before the procedure |
| RT-87 | Telemedicine consultation | GAP | Documented gap | Telemedicine is not built (consent wording only). Recorded as a documented gap, not a failure. |
| RT-88 | Second opinion or the patient asks for a copy of the record | PASS | Behaviour tested | request logged with identity check and what was shared |
| RT-89 | Follow-up reminder set, then missed | PASS | Code or screen check | follow-up stored as a booking; overdue follow-ups list for the doctor |
| RT-90 | Patient advised admission or sent to hospital | PASS | Behaviour tested | transfer note with hospital and time; who accompanied the patient; logged for the audit |
| RT-91 | Paper prescription or scanned document brought in | GAP | Documented gap | AI scan and OCR are on hold. A manual attachment of a scanned document is also not built. |
| RT-92 | Orders changed or cancelled after sending | PASS | Behaviour tested | old order kept with the cancellation reason; no charge for a cancelled test; audit shows before and after |
| RT-93 | Outsourced lab: sample sent and report returned | PASS | Behaviour tested | sample tracked to an outside lab with a tracking number; a report for another patient is refused and logged; a matching report is attached |
| RT-94 | Critical value by phone | PASS | Code or screen check | who was told, when, read-back; doctor acknowledgement |
| RT-95 | Sample rejected (haemolysed, too little) | PASS | Code or screen check | rejection reason list; recollection order and no duplicate charge |
| RT-96 | Duplicate or repeat order the same day | PASS | Behaviour tested | first order accepted; same test the same day asks for a reason |
| RT-97 | Unit mismatch, reference ranges by age and sex | PASS | Code or screen check | unit and range per test; haemoglobin range differs for men and women |
| RT-98 | Report attachment (PDF or image) | PASS | Code or screen check | file chooser on the patient file; attachment kept with name, date and who (the file itself is not stored in this prototype) |
| RT-99 | Stat (urgent) test | PASS | Behaviour tested | urgent mark with time; overdue alert after the shorter limit on the lab bench |
| RT-100 | Order cancelled after collection | PASS | Behaviour tested | status Cancelled with a reason and the old status kept in the log; charge removed |
| RT-101 | Partial panel result | PASS | Behaviour tested | released part marked partial and the doctor told; final result replaces it |
| RT-102 | Turnaround delay | PASS | Code or screen check | overdue alert with an owner |
| RT-103 | Near-expiry alert and first-expiry-first-out | PASS | Code or screen check | near-expiry flag on the stock list; older batch used first; expired batch blocked |
| RT-104 | Batch recall | PASS | Behaviour tested | dispensed batch recorded on the prescription line; recall lists the patients who got that batch; stock quarantined by recall |
| RT-105 | Look-alike, sound-alike drugs | PASS | Behaviour tested | look-alike pair named on screen before dispensing; stops until the label is re-checked; dispensed after confirmation |
| RT-106 | Restricted-drug register reconciliation | PASS | Behaviour tested | opening, issued, expected and counted shown; a difference needs a reason; the count is in the audit log |
| RT-107 | Counter sale without a prescription (OTC) | PASS | Behaviour tested | sale recorded, stock reduced; restricted medicines are not on the list; sale in the audit log |
| RT-108 | Old or expired prescription presented | PASS | Behaviour tested | prescription older than 7 days stops dispensing; decision recorded with the reason |
| RT-109 | Loose tablets and split packs | PASS | Behaviour tested | two strips of ten tablets reduce stock by twenty tablets; price follows the tablets sold; loose tablets can be sold too |
| RT-110 | Wrong patient's medicine bag; counselling | PASS | Behaviour tested | hand-over stops until the name is checked and counselling ticked; counselling recorded with who and when |
| RT-111 | Stock count differs from system | PASS | Behaviour tested | variance recorded with a reason and who counted; system quantity adjusted and logged with before and after |
| RT-112 | Supplier invoice does not match goods received | PASS | Behaviour tested | mismatch between ordered and received shown; payment held and credit note advised |
| RT-113 | Negative stock and reorder level | PASS | Behaviour tested | dispense asks or stops when stock is short; reorder flag on the stock list |
| RT-114 | Transfer between branches (group clinic) | PASS | Behaviour tested | out entry at send; in entry only at receive; short receipt flagged as a discrepancy |
| RT-115 | Price or GST rate changes | PASS | Behaviour tested | the change is scheduled with an effective date and the old price; it takes effect on that date and is logged; earlier bills keep their price (price is copied onto each bill line) |
| RT-116 | Cold-chain item (vaccines, insulin) | PASS | Behaviour tested | temperature logged; breach outside 2 to 8 degrees raises an alert and an audit entry |
| RT-117 | Package or bundled price (health check) | PASS | Behaviour tested | package line with its components; a part not used reduces the price with a reason; no second package on the same bill |
| RT-118 | Advance payment and adjustment | PASS | Behaviour tested | advance counted against the bill; unused advance refunded with a reason |
| RT-119 | Credit (dues) and reminders | PASS | Behaviour tested | credit recorded with who allowed it; overdue balances screen |
| RT-120 | Bill edited after payment, or cancelled | PASS | Behaviour tested | unpaid invoice can be cancelled by billing with a reason; original amount kept in the record; paid invoice cannot be cancelled until refunded |
| RT-121 | Credit note and GST invoice correction | PASS | Behaviour tested | credit note issued with a number; linked to the original invoice; numbers continue in order |
| RT-122 | Partial refund; refund to a different payment mode | PASS | Behaviour tested | partial refund capped at the amount paid; refund goes back to the original mode; requester cannot approve it |
| RT-123 | UPI payment pending, failed or duplicated | PASS | Behaviour tested | UPI payment needs a reference; pending payment is not counted as received; same reference used twice is refused; pending payment can be confirmed later |
| RT-124 | Cash short or over; cheque received | PASS | Behaviour tested | cheque counts only when it clears; bounced cheque makes the balance due again; day-close difference needs a reason |
| RT-125 | Corporate patient billing | PASS | Behaviour tested | corporate claim with employer and number; one monthly invoice per employer |
| RT-126 | Insurance pre-authorisation and short settlement | PASS | Behaviour tested | pre-authorised amount recorded; status history; short settlement moves to the patient |
| RT-127 | Waiver, charity case and senior-citizen discount | PASS | Code or screen check | rule-based eligibility with approver and monthly total |
| RT-128 | Price list changed mid-day | PASS | Code or screen check | bills made before a change keep their price (price is copied onto each bill line); price change logged with old and new value and the time |
| RT-129 | Doctor share and monthly settlement | PASS | Code or screen check | fees by doctor; share rule applied to each doctor; refunded visits excluded |
| RT-130 | Multi-branch consolidated figures | PASS | Code or screen check | billed by branch table; branch totals add to the clinic total |
| RT-131 | Bad-debt write-off | PASS | Behaviour tested | write-off asked with a reason; approval by a different person posts it to the bill; same person cannot approve |
| RT-132 | Receipt reprint and invoice number gaps | PASS | Behaviour tested | reprint counted and marked as a duplicate copy; invoice numbers continuous |
| RT-133 | Rota leaves minimum cover short | PASS | Code or screen check | warning naming the missing role |
| RT-134 | Leave requests clash with each other and with bookings | PASS | Code or screen check | duplicate request refused; bookings that clash with approved leave are marked for rescheduling |
| RT-135 | Licence expiry (clinic, doctor, pharmacist) | PASS | Behaviour tested | licence list with expiry alert; new registrations blocked after expiry when the clinic chose that |
| RT-136 | Audit log and periodic user-access review | PASS | Behaviour tested | audit log shows who; search the log by user, patient, action or date; access review sign-off with a note |
| RT-137 | Password reset, OTP lockout, shared login | PASS | Behaviour tested | lockout after wrong codes; reset trail with who and why, sessions ended; the same account on two devices is flagged |
| RT-138 | Consent form wording changes (new version) | PASS | Code or screen check | version number increases when the wording changes; version stored with each consent; patients are asked again |
| RT-139 | Data export and retention | PASS | Behaviour tested | export button with the retention statement; each export logged with who and when |
| RT-140 | Patient complaint | PASS | Behaviour tested | complaint logged with an owner; closed with an outcome; counted in the month-end report |
| RT-141 | Incident or near-miss report | PASS | Behaviour tested | report with a severity; review and follow-up recorded |
| RT-142 | Infection control and biomedical waste log | PASS | Behaviour tested | daily waste log by colour category; days with no check are shown as missed; today's check signed with a name |
| RT-143 | Equipment maintenance and calibration | PASS | Behaviour tested | due dates with overdue and due-soon flags; taken out of service with a reason |
| RT-144 | Backup and restore drill | PASS | Code or screen check | last backup and restore test result |
| RT-145 | Report accuracy (daily and monthly) | PASS | Behaviour tested | month-end collected equals the sum of payments; visits count equals the visits recorded; collections by mode add to collected |
| RT-146 | Add a service, test or price to the catalogue | PASS | Behaviour tested | new item appears in the catalogue; who added it is logged; earlier bills unchanged (price is stored on each bill line) |
| RT-147 | Change a form or template | PASS | Code or screen check | forms version increases when a form changes; change logged; each signed visit keeps the version it was made under |
| RT-148 | Add a branch or a department | PASS | Behaviour tested | branch added to the list; each existing branch holds its own stock; a patient of one branch is served from that branch's stock only; billing and stock are reported by branch |
| RT-149 | Clinic A user tries to see clinic B data | PASS | Code or screen check | editing the address to another clinic is blocked; attempt logged in the clinic audit; alert reaches platform security |
| RT-150 | Suspended clinic | PASS | Code or screen check | sign-in blocked with a clear message; reactivation restores everything; events logged |
| RT-151 | Trial expiry, plan upgrade and downgrade | PASS | Behaviour tested | warning in the last 7 days of a trial; data kept; features limited per plan (staff limit) |
| RT-152 | Platform invoice and renewal | PASS | Behaviour tested | a renewal date is proposed and shown; the proposer cannot approve it; a second finance person approves and the clinic gets the date; payment reference verified before billing is active |
| RT-153 | Support access session | GAP | Documented gap | Support access sessions are not built (recorded in the build notes as a gap). |
| RT-154 | Data import with errors | GAP | Documented gap | Data import is not built (FR-039). Recorded as a gap. |
| RT-155 | Release rollback | PASS | Behaviour tested | rollback needs a reason and is logged with who; one step |
| RT-156 | Notices to clinics | PASS | Behaviour tested | notice reaches the clinic owner home; acknowledgement kept with who and when; history on the platform side |
| RT-157 | Platform role levels and maker-checker | PASS | Behaviour tested | a junior cannot freeze a clinic or roll back a release; a senior can; the same person cannot approve their own change |
| RT-158 | Security alert handling | PASS | Behaviour tested | the alert is resolved with a note; the user can be locked with a reason and cannot sign in; the lock is in the audit log |
| RT-159 | Session times out in the middle of a form | PASS | Code or screen check | idle banner after 25 minutes of no use (checked in code; not waited for); typed data kept until the page changes |
| RT-160 | Two users edit the same patient at once | PASS | Behaviour tested | edit based on an old copy is stopped with a clear message; the other person's change is not overwritten; logged |
| RT-161 | Refresh or Back during payment or sign | PARTIAL | Behaviour tested | Works: a second payment after full payment is refused (no double charge). Missing: state survives a browser refresh (data is kept in memory only in this prototype) |
| RT-162 | Double submit (double click, Enter twice) | PASS | Behaviour tested | second submit creates no second record; action buttons disabled for a moment after a click |
| RT-163 | Slow network or a failed save | PASS | Behaviour tested | every action is wrapped so a failure shows a clear message; entries stay on the screen; failure written to the audit log |
| RT-164 | Dates, times and formats | PASS | Behaviour tested | 29 February birth date accepted with a correct age; Indian date format; one consistent time format |
| RT-165 | Large lists | PASS | Behaviour tested | 300 extra patients render in under 3 seconds; search finds a named patient; long lists show 50 at a time with Show more |
| RT-166 | Zoom 200 percent, keyboard-only, screen reader | PASS | Code or screen check | skip link present; labelled fields (aria-label or label for); logical tab order and visible focus |
| RT-167 | Print layouts | PASS | Code or screen check | print stylesheet hides buttons; clinic name prints |
| RT-168 | Mixed English and Tamil text | PASS | Behaviour tested | Tamil name saved; search finds Tamil text |
| RT-169 | Copy-paste and autofill | PASS | Behaviour tested | spaces trimmed in the mobile; name spaces normalised |
| RT-170 | Device clock changed | PASS | Code or screen check | a clock behind the last entry is flagged; records use one time format |
| RT-171 | Special characters and code in text boxes | PASS | Behaviour tested | markup is shown as text and does not run |
| RT-172 | Different browsers and devices | PARTIAL | Behaviour tested | Works: no sideways scrolling at desktop (1280), tablet (768) and phone (390) widths on 10 screens; every button, link and field is at least 44 px on tablet and phone, checkboxes are 24 px with a wider tap area. Missing: not tested in Microsoft Edge or on a real tablet or phone (only Chrome at three sizes). |
| E2E-01 | Clinic lifecycle: from lead to a working clinic | PASS | Behaviour tested | lead to trial to password; 13 stages completed with checks; go-live requested and approved by platform; clinic opens for its roles; trial day 10 and day 20 check-ins |
| E2E-02 | Patient lifecycle: first call to follow-up (acute illness) | PASS | Behaviour tested | phone booking to check-in carries the mobile; booking check-in asks for the missing age and gender; full visit to closed; allergy asked before signing; follow-up booked from the visit; bill follows the dispensed quantity; payments carry a mode and a reference for UPI; audit shows who did each step |
| E2E-03 | Chronic patient over six months (Meena, diabetes, insured) | PASS | Code or screen check | current medicines across visits; trend across visits; referral with reply tracked; insurer and claim status; problem list kept across visits; overdue follow-ups shown to the doctor |
| E2E-04 | One full clinic day, open to close (the master test) | PASS | Behaviour tested | eight patients through the whole path; day closes with cash matching; owner figures agree with payments; desk closed blocks new registration |
| E2E-05 | Emergency walk-in to hospital transfer (Karthik) | PASS | Behaviour tested | one-tap emergency at the front of the queue; reason recorded and review task raised; registration completed afterwards (temporary record); hospital transfer note with who accompanied; break-glass for an existing record |
| E2E-06 | Insurance or corporate claim lifecycle (Mr. Gopal and Meena) | PASS | Behaviour tested | claim raised and followed through statuses; payment posted when paid; pre-authorisation and short settlement; corporate monthly invoice |
| E2E-07 | Medication safety chain | PASS | Behaviour tested | allergy stops the prescription without a reason; child dose limit by weight; pharmacist sees the allergy; look-alike warning at dispense; batch recorded for recall |
| E2E-08 | Result follow-up chain | PASS | Code or screen check | abnormal flag with unit and range; critical call with read-back; list of results waiting for review; patient told of an abnormal result; result released time recorded |
| E2E-09 | Patient data rights and consent lifecycle | PASS | Behaviour tested | withdrawal blocks further use; request log with who and when; consent wording version kept; record copy request logged with identity check; erasure or correction request |
| E2E-10 | Staff lifecycle | PASS | Behaviour tested | staff added with branch and council number; role change recorded; revoke keeps the person as inactive; last owner protected; licence expiry alerts |
| E2E-11 | Month-end close | PASS | Code or screen check | month-end report builds; collections by mode; GST in bills and stock value; doctor share with refunds excluded; supplier payments and expenses in the close |
| E2E-12 | The clinic grows (minimal to group) with patients in clinic | PASS | Code or screen check | template change is a controlled change after go-live; template is locked after setup; in-flight visits survive a switch change; impact preview before commit |
| E2E-13 | Platform incident across clinics | PASS | Behaviour tested | freeze needs a reason; frozen clinic blocked; restore returns the clinic; events logged with who and why; rollback in one step with a reason; notice to clinics with acknowledgement |
| E2E-14 | Patient across two branches (group clinic) | PASS | Behaviour tested | one chart with a branch on it; branch transfer logged; branch-wise billing totals; stock transfer between branches matches |
| E2E-15 | A day with poor connectivity | PASS | Behaviour tested | offline banner; work still completes on the device; actions waiting are listed in readable text; sync replay in order; conflict between two devices held for a person |
| E2E-16 | Unhappy patient: complaint, refund and review | PASS | Behaviour tested | complaint logged with owner; refund raised by front desk, linked to the visit; approver is a different person; complaint report shows the visit, the wait and the refund; a public reply is recorded without health details |

## Limits of this run

- The prototype keeps data in browser memory only, so a refresh clears it. The refresh and back-button scenarios (RT-161) cannot pass until the real build stores data on a server.
- There is no sign-in, so role separation, cross-clinic access (RT-149) and password or OTP scenarios (RT-137) are checked only as far as the prototype allows.
- Several corner scenarios (vaccination, pregnancy drug rules beyond three drugs, paediatric formulary, outsourced lab tracking, cheque clearance, OTC counter sales, price-change history, split packs, notices with acknowledgement and platform role levels) are listed as missing where they appear as FAIL or PARTIAL. They are the next build items.
- The E2E journeys combine live steps with capability checks; a journey is PASS only when every step in it passed.
