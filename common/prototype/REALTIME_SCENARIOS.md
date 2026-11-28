# DoctoHeal: Real-Time Clinic Scenarios (end to end, with mistake capture)

Contents: Part 1 has RT-01 to RT-29 (full scenarios with what each role needs on screen). Part 2 has RT-30 to RT-172 (extended scenarios covering corner cases). 172 scenarios in total. Part 3 has 16 whole-application journeys (E2E-01 to E2E-16) played by simulated users, which cross every role and module.

How to read this file
- Each scenario is one real situation in a clinic, followed from the first role to the last.
- "Needs on screen" lists what each role must have in front of them to do their part without asking someone or typing again.
- "Mistakes to inject" are the real-world errors the tester must deliberately make during the scenario.
- "System must capture" is what the application must record or show when that mistake happens. If it does not, that is an issue to list.
- Flow ids (T17, T28 and so on) are the Version 3 task flows. Where a flow is listed as not built in flows/MICRO_FLOWS_BY_ROLE.md (T75, T76, T25 screen, T27 screen, T81, T83, AI Scribe, OCR), record a "gap", not a failure.

## 0. The mistake-capture standard (applies to every scenario)
Whenever a mistake or exception happens, the system should leave a record with:
1. What happened (type: wrong entry, missing entry, rule broken, override, cancellation, correction, duplicate, system error).
2. Who did it (name and role) and when (date and time).
3. Where (patient, visit, screen).
4. What was entered or attempted, and what the system did (blocked, warned, allowed with a reason, auto-corrected).
5. The reason, where the user must give one (overrides, cancellations, refunds, corrections, break-glass).
6. Who can see it afterwards (the person's supervisor or the admin) and where (audit log, alerts, queue exceptions, report).
For each scenario, after making the mistake, look for the record. Write down: was the user told at once? Was it recorded? Can an admin find it later? Could the user correct it, and was the correction recorded without erasing the original?

Test data: use the same patients and values as in SCENARIO_TESTS.md section 2. Sign-off PIN is 4821.

## What the research says (why these scenarios)
- Indian outpatient studies show the patient's visit is mostly waiting: in one North India study total time from arrival to consultation was about 260 minutes while the consultation was about 13 minutes, with delays traced to registration counters, missing guidance and multi-stop pharmacies. So queue, token and hand-off scenarios matter. Source: IJCMPH study.
- Outpatient safety reviews list wrong-patient errors (many traced to registration), mislabelled specimens, prescribing errors, lost or unacknowledged test results and missed follow-up. One figure cited is that abnormal results are not followed up about 7.7 percent of the time (an older figure). Sources: AHRQ PSNet, ECRI, ACP.
- Practice-software guides stress: search before creating a chart (duplicates), verify coverage at check-in, queue handling for walk-ins, reminders for no-shows, and test partial, duplicate, reversed and corrected payments. These are vendor guides, so treat the figures as guidance, not proof.

---

## A. Arrival, identity and queue

### RT-01 Normal booked patient, full visit (the baseline)
Basis: standard OPD flow (arrival, registration, token, triage, consultation, pharmacy, billing, exit).
Flows: T17, T18, T20, T21, T22, T28, T82, T30, T33, T36, T37, T73.
Needs on screen:
- Front desk: today's bookings with time, patient name, phone, doctor, status; fee due; consent status; token number to give.
- Nurse: checked-in list in queue order; patient age, allergy flag, reason for visit; vitals form with units and normal ranges.
- Doctor: called patient with vitals, allergies, past visits and files in one place; diagnosis search; medicine search with dose, route, frequency, days; advice and follow-up date; sign button with PIN.
- Pharmacy: signed prescription, stock by batch and expiry, substitute option, patient allergy shown.
- Billing: consultation, procedure and medicine charges in one bill; payment modes; balance; print.
Steps: front desk checks in with fee and consent; nurse triages; doctor consults, prescribes, signs; pharmacy dispenses; billing closes and prints; front desk books follow-up.
Mistakes to inject: wrong phone digit at check-in (then correct it); nurse enters weight in pounds; doctor signs before adding the diagnosis; pharmacy dispenses 10 instead of 15 tablets; billing applies the wrong discount.
System must capture: each correction with old value, new value, who and when; the unit warning; sign blocked or flagged without a diagnosis; dispense quantity differences against the prescription; discount with reason and approver.
Pass if: the patient moves through every stage without anyone retyping data, every correction is visible in a history, and the home of each role shows the patient in the right stage at every moment.

### RT-02 Walk-in patient with no booking at a busy time
Basis: walk-ins break systems built only for booked slots.
Flows: T19, T21, T72.
Needs: front desk quick-register (minimal fields), token, estimated wait; doctor queue showing booked and walk-in mixed fairly; nurse sees walk-in vitals.
Steps: register walk-in; fee; check-in; join queue; see doctor; checkout.
Mistakes to inject: register without mobile number; register the same person twice in five minutes; give a token then cancel it; walk-in arrives while the doctor is already full.
System must capture: missing mandatory data blocked or flagged "incomplete"; duplicate warning; cancelled token with reason in queue exceptions; queue order changes logged.
Pass if: walk-ins and bookings share one queue with clear order, and exceptions are listed for the admin.

### RT-03 Existing patient arrives with a different spelling or new phone number (duplicate risk)
Basis: duplicate and wrong-patient records start at registration.
Flows: T19, T47.
Needs: front desk search that tolerates spelling, shows age, locality and last visit to tell people apart; merge tool for the admin.
Steps: search "Ravi Kumar", "Ravikumar", by phone and by patient ID; choose the existing record; or create a new one by mistake; admin merges later.
Mistakes to inject: create a second chart for Ravi Kumar with a new phone; two different patients with the same name and age.
System must capture: duplicate-suspect warning at creation; the admin Duplicates list; merge record (which chart was kept, what moved, who merged, when); no loss of past visits after merge; a warning when two patients share a name (wrong-patient risk) at the doctor and pharmacy screens.
Pass if: duplicates are caught or listed, merging keeps all history, and similar names are visibly distinguished.

### RT-04 No-show, late arrival and rebooking
Basis: no-shows cost clinics; reminders reduce them (vendor claim).
Flows: T17, T18, T72, T76 (online booking not built: gap).
Needs: front desk list of today's bookings by status (booked, arrived, late, no-show); rebooking in two clicks; reminder status.
Steps: book 5 patients; one arrives late; one never arrives; one cancels in advance; rebook two.
Mistakes to inject: book the same slot twice; book in the past; book a doctor on leave; rebook without cancelling the old booking.
System must capture: double-booking blocked; past date blocked; doctor-on-leave warning from the rota; no-show status with time; cancellation reason.
Pass if: the day's list always matches reality and the no-show count appears in the admin report.

### RT-05 Child and elderly patient (guardian, consent, age rules)
Basis: consent and identity rules differ for minors and for patients who cannot consent.
Flows: T19, T22, T28.
Needs: guardian name and relationship fields; consent captured from the guardian; paediatric dose by weight; elderly fall-risk or mobility note.
Steps: register a 6-year-old with a guardian; triage with weight; doctor prescribes by weight; pharmacy dispenses.
Mistakes to inject: child registered with no guardian; adult dose prescribed to the child; consent taken from a person not on the guardian list.
System must capture: registration blocked or flagged without guardian; dose-range warning; consent record showing who consented.
Pass if: minors cannot proceed without a guardian consent and dosing mistakes are flagged.

---

## B. Clinical

### RT-06 Triage finds an urgent patient in the queue
Basis: urgent patients must jump the queue; rule-based triage at registration does not adapt as the patient changes.
Flows: T22, T23, T71, T72.
Needs: nurse vitals form with automatic abnormal flags; one-click escalate to doctor; the doctor's alert showing the reason and who raised it; queue reorder with reason.
Steps: patient waits as normal; nurse records BP 190/120, SpO2 86%; escalates; doctor sees alert and takes the patient next.
Mistakes to inject: nurse enters impossible values (BP 80/120, SpO2 120); nurse forgets to escalate an abnormal reading; two patients escalated at once.
System must capture: impossible value rejected; abnormal value flagged; unescalated abnormal vital shown as an open alert; queue jump logged with reason.
Pass if: no abnormal reading can be saved silently and the doctor cannot miss an escalation.

### RT-07 Allergy and drug safety at prescribing
Basis: prescribing errors are a leading outpatient safety problem.
Flows: T28, T82, T30, T33.
Needs: doctor sees allergy list on the prescribing screen; warnings for allergy, duplicate drug, dose out of range; override requires a reason; pharmacist sees the same warning and the override.
Steps: patient with Penicillin allergy; doctor prescribes Amoxicillin; warning; doctor overrides with a reason, or changes the drug; pharmacy sees the flag.
Mistakes to inject: same medicine added twice; dose 0 or 10 times the normal; duration negative; a medicine written as free text with no code.
System must capture: each warning shown, the doctor's choice, the override reason; the pharmacist's view of the override; the blocked entries.
Pass if: no unsafe prescription can be signed without a visible, recorded decision.

### RT-08 Doctor signs, then needs to correct
Basis: records must be correctable without destroying the original.
Flows: T28, T30.
Needs: sign with PIN; locked record; addendum or unlock-with-reason; both versions visible.
Steps: sign a consultation; notice a wrong diagnosis; correct it.
Mistakes to inject: wrong PIN (three times); edit a signed record directly; sign for another doctor.
System must capture: failed PIN attempts and lockout; the correction as an addendum with reason, time and doctor; original text preserved; sign by another doctor blocked.
Pass if: nothing signed can be changed silently.

### RT-09 Observation and deterioration
Basis: patients kept under observation can deteriorate between checks.
Flows: T25 (screen not built: gap), T23, T27.
Needs: observation list with times of the next check; chart of repeated vitals; escalation to the doctor; emergency cart checklist.
Steps: keep a patient 2 hours; record vitals every 30 minutes; one reading worsens; escalate.
Mistakes to inject: skip a scheduled check; enter a reading in the wrong patient; delete an entry.
System must capture: overdue check alert; wrong-patient entry correction trail; deletion blocked or recorded with reason.
Pass if: missed checks and worsening trends are visible without searching.

### RT-10 Nurse handover at shift change (SBAR)
Basis: information is lost in hand-offs.
Flows: T23, T77, T78.
Needs: SBAR note per patient; acknowledgement by the receiving nurse; list of unacknowledged handovers.
Steps: outgoing nurse writes SBAR for two patients; incoming nurse acknowledges one and forgets the other.
Mistakes to inject: send a handover with the Recommendation left empty; handover for a discharged patient.
System must capture: unacknowledged handover alert to the admin; empty mandatory part blocked; who acknowledged and when.
Pass if: no handover can disappear without acknowledgement.

---

## C. Tests and results

### RT-11 Lab order, specimen, result and abnormal flag
Basis: mislabelled specimens and unacknowledged results are classic errors; abnormal results not followed up.
Flows: T29, T26, T43, T44, T45, T31 (in-house lab is a later release: expect a gap if the switch is off).
Needs: doctor order with patient name, age and test; nurse specimen label with patient ID, time and collector; lab result entry with reference range and flag; doctor results inbox with unread and abnormal marked; patient informed.
Steps: doctor orders; nurse collects and labels; lab enters result; doctor reviews and acts.
Mistakes to inject: specimen labelled for the wrong patient; result entered against the wrong order; abnormal result left unread for two days; result amended after release.
System must capture: label mismatch warning; wrong-patient correction trail; unacknowledged abnormal result alert after a set time (to the doctor and admin); amendment with old value, new value and reason.
Pass if: every result is acknowledged by a named person and abnormal results cannot sit unseen.

### RT-12 Result arrives after the patient has gone (follow-up loop)
Basis: tests pending at discharge are not followed up.
Flows: T31, T28.
Needs: doctor inbox of pending and returned results by patient; a follow-up task with a date; patient contact details.
Steps: patient leaves with a test pending; result returns abnormal next day; doctor must act and record it.
Mistakes to inject: doctor does not open the result; follow-up date passes.
System must capture: overdue result task; escalation to the admin; record of the action taken.
Pass if: the pending-results list is complete and nothing is closed without an action.

---

## D. Pharmacy

### RT-13 Dispense: full, partial, out of stock and substitute
Basis: stock-outs and substitutions happen daily.
Flows: T33, T87, T34, T35, T89.
Needs: pharmacist sees prescription, allergy, stock by batch and expiry, price, substitute list; controlled medicines register.
Steps: dispense Paracetamol in full; Amoxicillin only partly in stock; one item out of stock with a substitute; a restricted medicine.
Mistakes to inject: dispense an expired batch; dispense a substitute without telling the doctor; wrong strength; dispense a restricted medicine without the register entry; return a medicine after the patient has left.
System must capture: expired batch blocked; substitution recorded and the doctor informed; strength mismatch flagged; restricted register entry required; return with reason and stock effect.
Pass if: stock, bill and register always agree with what was handed over.

### RT-14 Stock receipt, purchase order, waste
Basis: stock errors cause stock-outs and losses.
Flows: T35, T57, T58, T80.
Needs: supplier list, purchase order, goods receipt against the order with batch and expiry; waste and damaged stock entry with reason.
Steps: create a purchase order; receive part of it; record waste.
Mistakes to inject: receive more than ordered; receive an already-expired batch; waste entry without a reason.
System must capture: over-receipt warning; expired batch blocked; waste reason mandatory; stock adjustments with who and when.
Pass if: stock counts match every movement.

---

## E. Billing and money

### RT-15 Standard bill and payment (cash, UPI, card)
Basis: billing must cover consultation, tests and medicines in one bill.
Flows: T36, T37, T38, T73, T86 (UPI QR image not built: gap).
Needs: one itemised bill; payment mode; amount received and balance; receipt print; day-end figure.
Steps: bill the visit; take part payment; take the balance by another mode; print.
Mistakes to inject: amount 0, negative or huge; pay twice by pressing Pay twice; wrong mode chosen; item added after payment.
System must capture: invalid amount blocked; duplicate payment prevented or flagged; mode correction with reason; post-payment item as an amendment, not a silent change.
Pass if: the total received equals the sum of payments and every change is traceable.

### RT-16 Discount, refund and write-off with approval (maker-checker)
Basis: money rules need two people.
Flows: T39, T40, T73.
Needs: request with reason; approver's queue showing amount, requester and reason; decision with comment; status visible to the requester.
Steps: front desk requests a discount above the limit and a refund; admin approves one and rejects one.
Mistakes to inject: requester tries to approve their own request; refund larger than the payment; refund on an unpaid bill; second refund on the same payment.
System must capture: self-approval blocked; amount checks; duplicate refund blocked; approval and rejection with who, time and reason.
Pass if: no money leaves without a second person and a reason.

### RT-17 Insurance or corporate patient, claim rejected
Basis: claims fail on coding errors, missing authorisation or eligibility mismatch; coverage should be verified at check-in.
Flows: T36, T37 (credit record and insurance details noted as missing in the build notes).
Needs: check-in field for insurer, policy, authorisation; bill split between insurer and patient; claim status.
Steps: register an insured patient; verify at check-in; bill; claim rejected; collect from the patient.
Mistakes to inject: wrong policy number; expired policy; claim rejected for a missing code.
System must capture: eligibility check result; rejection reason; balance moved to the patient with a record; claim status history.
Pass if: a rejected claim leaves a clear trail and the patient balance is correct.

### RT-18 Day open, day close and cash reconciliation
Basis: the day's cash must match the system.
Flows: T74, T40.
Needs: opening float, all payments by mode, refunds, expected cash, entered cash, difference.
Steps: open the day; run three visits; close with a count that is Rs 50 short.
Mistakes to inject: close with open bills; close twice; count entered wrongly.
System must capture: unresolved bills block close or are listed; the difference with reason; close recorded with who and time; reopening needs approval.
Pass if: any difference is explained in the record.

---

## F. Emergency and exceptions

### RT-19 Emergency walk-in (registration after treatment starts)
Basis: emergencies cannot wait for forms.
Flows: T71, T46, T23, T27.
Needs: one-tap emergency entry with minimal identity; nurse and doctor access immediately; crash cart checklist; later completion of identity and consent.
Steps: unknown patient arrives; emergency entry; stabilise; complete registration later.
Mistakes to inject: emergency entry left incomplete; the same person later registered again as new; access to a record without a reason.
System must capture: emergency flag with time; open-incomplete list for the front desk; merge prompt when completed; emergency or break-glass access with reason and a review task.
Pass if: care is never blocked and every shortcut is later reviewed.

### RT-20 Break-glass: a doctor opens a record they should not
Basis: privacy rules require control and audit of emergency access.
Flows: T46, T48.
Needs: warning screen requiring a reason; audit entry; admin review list.
Steps: doctor from another branch opens a patient; chooses emergency access; gives a reason.
Mistakes to inject: access with no reason; repeated access to the same patient.
System must capture: reason, time, user, patient; repeated-access alert; admin review.
Pass if: no restricted record is opened without a traceable reason.

### RT-21 Doctor leaves early or is absent (queue exception)
Basis: real queues change during the day.
Flows: T72, T32, T17.
Needs: rota and leave; queue with reassign and reschedule; message to patients.
Steps: the doctor leaves with 4 patients waiting; reassign two, reschedule two.
Mistakes to inject: reassign to a doctor on leave; patient moved without telling them; leave applied that clashes with booked patients.
System must capture: clash warning; reassignment and reschedule log with reason; patient notice sent or recorded.
Pass if: no waiting patient is lost.

### RT-22 Power cut or internet loss (offline)
Basis: connectivity fails in real clinics.
Flows: offline mode (simulation).
Needs: clear Offline indicator; list of actions waiting to sync; safe sync.
Steps: go offline; register, check in, book; return online; sync.
Mistakes to inject: edit the same patient offline and online; close the browser while offline.
System must capture: waiting count; conflict on sync with both versions shown; no silent overwrite.
Pass if: nothing is lost or silently overwritten, and the screen is honest that this is a simulation.

---

## G. Clinic admin and setup

### RT-23 New clinic setup to go-live (admin)
Basis: the clinic must be correctly configured before it treats patients.
Flows: T08, C6, C11, C14, C15, C16, T04.
Needs: 13 stages with clear status, reasons for blockers, dependencies, templates, legal details with expiry dates, roles and who-does-what, payment setup.
Steps: complete setup; request go-live; platform owner reviews; go live.
Mistakes to inject: invalid phone, email and GSTIN; licence expired; no doctor role; a stage completed then an earlier stage changed; go-live requested with a blocker.
System must capture: field errors beside the field; stage blocked with reason; change after done flagged for re-check; go-live blocked with a list of blockers; the request and decision logged.
Pass if: a clinic cannot go live in a broken configuration.

### RT-24 Staff joins, changes role and leaves
Basis: access must follow the person's job.
Flows: T09, T10, C15.
Needs: invite, role, activity matrix, shift pattern; deactivation.
Steps: add a nurse; give extra rights; remove them.
Mistakes to inject: give a front desk user doctor rights; leave a deactivated user in a duty roster; invite the same email twice.
System must capture: role change with who and when; deactivated user removed from duties; duplicate invite blocked.
Pass if: a removed person has no access and no duties.

### RT-25 Configuration change changes the visit
Basis: the product is configuration-driven.
Flows: C6, C14, C13.
Steps: switch off triage; switch on consent; add a nurse role; run a visit.
Mistakes to inject: switch off a step while patients are in it; conflicting choices (triage on, no nurse).
System must capture: warning with the number of patients affected; conflict message; patients not stuck.
Pass if: every role's menu and every patient's path match the new setup.

### RT-26 Patient data rights request and consent withdrawal
Basis: data-protection rules give patients rights to access, correct and erase.
Flows: T14, C12.
Needs: request register with due date, identity check, decision and response record; consent screen.
Steps: a patient asks for a copy of their record; another withdraws consent.
Mistakes to inject: respond to the wrong person; ignore a request past its due date.
System must capture: request logged with due date; overdue alert; identity check recorded; consent withdrawal time and effect on later visits.
Pass if: no request can be forgotten and withdrawals take effect.

---

## H. Platform owner

### RT-27 Platform: new clinic, trial, payment and suspension
Flows: T01 to T07.
Needs: lead, clinic creation, owner invite, plan and payment, go-live review, suspend and reactivate, maker-checker, audit log.
Mistakes to inject: same person approving their own payment; suspend a live clinic by mistake; payment reference reused.
System must capture: maker-checker block; confirmation before suspension and the affected users; duplicate reference warning; all actions in the audit log.
Pass if: high-impact platform actions need a second person or a confirmation and are always logged.

### RT-28 Release, feature switch and security incident
Flows: T49 to T53, T70.
Needs: flags, rollout percentage, pause, disable, release log; services, backups, incidents; alerts, freeze and restore.
Mistakes to inject: roll a feature to 100 percent by a slip of the slider; freeze all clinics; restore without a reason.
System must capture: confirmation with what it affects; who, when and why; one-step rollback.
Pass if: a slip cannot silently affect every clinic.

---

## I. Whole-day simulation (the best single test)
### RT-29 A busy day in the group clinic
Run RT-01, RT-02, RT-03, RT-06, RT-07, RT-11, RT-13, RT-15 and RT-16 in one session with four roles working in parallel on eight patients: 3 booked, 2 walk-ins, 1 duplicate, 1 urgent, 1 insured. Inject at least one mistake per role. At the end check: every role's home counts match the lists; the admin report equals what happened (patients seen, money, stock used); every mistake appears in a log or alert; no patient is stuck; no data was retyped.

---

# PART 2: Extended scenarios (RT-30 to RT-172)
Same rules as above. Each entry is short: the situation, the mistakes to inject, and what the system must capture (see section 0). Run each end to end across every role named in it, and check that each role has what it needs on screen without retyping. Entries ending "(gap)" depend on something the build notes say is not built: record "Not built", not a failure.

## K. Registration and identity corners
- **RT-30 Wrong or partial Aadhaar / ABHA number.** Front desk. Inject: 11 digits, letters, number belonging to another patient, same number on two charts. Capture: format error beside the field, duplicate-ID warning, no ID stored in plain view for roles that do not need it.
- **RT-31 ABHA create or link fails halfway.** Front desk. Inject: link interrupted, patient has no mobile for OTP, wrong OTP three times. Capture: partial state shown as "not linked", retry path, OTP lockout and its log.
- **RT-32 Unusual name formats.** Initials first (R. Kumar), single name, Tamil script, 80-character name, name with apostrophe. Capture: saved exactly as typed, searchable, prints correctly, no truncation on the token or label.
- **RT-33 Gender and sex-linked fields.** Inject: male with a pregnancy flag, "other" gender, gender changed later. Capture: illogical combination blocked or questioned, change recorded with reason.
- **RT-34 Family shares one phone number.** Four patients, one mobile. Capture: search shows all four with age to tell them apart, reminders and results go to the right person, no cross-viewing.
- **RT-35 Patient with no phone (uses a relative's).** Capture: contact-person field with relationship, consent for contacting that person.
- **RT-36 Patient changes phone, address or name (after marriage).** Capture: change history with old value and who changed it, old visits stay linked, search finds the old name.
- **RT-37 Patient refuses consent or refuses to show ID.** Capture: refusal recorded with time and staff name, what care is still allowed, who can override and why.
- **RT-38 Interpreter, language preference and disability needs.** Capture: preferred language and need flags shown to nurse and doctor, interpreter name recorded.
- **RT-39 Confidential (VIP or sensitive) patient.** Inject: unrelated staff try to open the chart. Capture: restricted marker, access only with reason, every view logged and reviewable.
- **RT-40 Medico-legal case registration.** Capture: MLC flag, mandatory extra fields, record cannot be edited after sign, copy handling rules.
- **RT-41 Patient registered at the wrong branch / transfers branch.** Group clinic. Capture: one patient across branches, transfer logged, no second chart, branch-wise billing stays correct.
- **RT-42 Child turns 18, or guardian consent expires.** Capture: prompt to take the patient's own consent, old guardian access ends and is logged.
- **RT-43 Patient dies or record must be marked deceased.** Inject: future appointments still active, reminders still sent. Capture: status change with date and who, bookings cancelled, no reminders, record stays readable.

## L. Appointments and queue corners
- **RT-44 Overbooking beyond slot capacity.** Capture: block or warn, override with reason, daily overbooking count.
- **RT-45 Slot held for emergencies and then used.** Capture: held slot shown separately, release rule, who used it.
- **RT-46 Same patient booked with two doctors the same day.** Capture: clash warning, order of visits, one bill or two.
- **RT-47 Recurring follow-up series (every 2 weeks, 6 times).** Inject: cancel one, move one onto a holiday. Capture: series stays consistent, holiday blocked, changes logged.
- **RT-48 Appointment moved three times.** Capture: full move history, reason, notice to the patient each time.
- **RT-49 Priority rules (senior citizen, pregnant, disabled, child).** Capture: priority flag with reason, queue order change recorded, no silent queue jumping by staff.
- **RT-50 Token skipped because the patient stepped out, then returns.** Capture: skipped status, recall, how long a token stays valid.
- **RT-51 Patient leaves without seeing the doctor.** Capture: "left without being seen" status with time and stage, fee handling (refund or keep), count in the report.
- **RT-52 Patient returns the same day for a second problem.** Capture: new visit versus same visit rule, no double fee unless the rules say so, linked records.
- **RT-53 Waiting display privacy.** Capture: only token or first name shown, no diagnosis or phone on public screens.
- **RT-54 Long wait escalation.** Inject: patient waiting past the limit. Capture: alert to front desk and admin, reason noted, wait times in the report.
- **RT-55 Doctor running late.** Capture: delay noted, waiting patients informed, option to reassign or reschedule.
- **RT-56 Booking on a holiday, closed day or outside doctor timing.** Capture: blocked, nearest slots suggested, clinic calendar respected.
- **RT-57 Booking made at the wrong branch or department; online booking (gap).** Capture: move to the correct place without losing details; online booking recorded as not built.

## M. Triage and nursing corners
- **RT-58 Child vitals ranges.** Inject: adult normal values on a 2-year-old. Capture: age-specific flags, weight-based dosing prompt.
- **RT-59 Pregnancy status at triage.** Capture: pregnancy flag visible to doctor and pharmacy, drug warnings follow.
- **RT-60 Infection control (fever with rash, cough over 2 weeks).** Capture: isolation flag, separate waiting guidance, notifiable-disease prompt.
- **RT-61 Fall risk for the elderly.** Capture: risk flag shown to all roles, assistance note.
- **RT-62 Wrong unit entered (Celsius vs Fahrenheit, pounds vs kg, mmHg).** Capture: unit shown beside every field, implausible value challenged, correction logged.
- **RT-63 Repeat vitals after treatment.** Capture: both sets kept with times, trend shown, latest does not erase earlier.
- **RT-64 Nurse procedure (injection, dressing, nebulisation) with consumables.** Capture: order matched, consumables reduce stock, procedure charge reaches billing, consent where needed.
- **RT-65 Vaccination with batch, expiry and next due date.** Capture: batch and expiry recorded, expired vial blocked, next-due reminder, adverse-reaction note.
- **RT-66 Patient refuses vitals or a procedure.** Capture: refusal documented with time, doctor informed.
- **RT-67 Patient collapses in the waiting area.** Capture: one-tap emergency, crash cart check, doctor alert, who responded and when, later completion of record.
- **RT-68 Specimen collected by nurse (labelling).** Inject: label printed for the wrong patient, collected without the order. Capture: two-identifier check, mismatch blocked, collector and time recorded.
- **RT-69 Nurse gives medicine under the doctor's order.** Inject: wrong dose, wrong time, wrong patient, no order. Capture: order required, dose check, administration record with who and when, deviations flagged.
- **RT-70 Pain score and escalation.** Capture: score recorded, high score prompts escalation, reassessment time.

## N. Doctor consultation corners
- **RT-71 Wrong chart opened (similar names).** Capture: age, photo or ID cue and last visit on the header, "are you sure" for same-name patients, a wrong-chart correction route that moves entries.
- **RT-72 Notes copied forward from the last visit.** Capture: copied text marked, date of origin, doctor must confirm.
- **RT-73 Template used with fields left default.** Capture: unfilled template fields flagged before sign.
- **RT-74 Free-text versus coded diagnosis; diagnosis changed later.** Capture: code and text both kept, change history, report by code works.
- **RT-75 Several diagnoses and a problem list.** Capture: primary and secondary marked, chronic list persists across visits.
- **RT-76 Chronic follow-up with trends (BP, sugar).** Capture: previous values on screen, trend, overdue-review alert.
- **RT-77 Pregnancy and drug safety.** Capture: warning for unsafe drugs in pregnancy, override reason.
- **RT-78 Kidney or liver dose adjustment.** Capture: prompt when results show impairment, dose change recorded.
- **RT-79 Drug-drug interaction.** Capture: interaction shown to doctor and pharmacist with severity, choice and reason recorded.
- **RT-80 Controlled or restricted drug prescription.** Capture: extra fields, register entry on dispense, quantity limits, audit.
- **RT-81 Verbal order during a procedure, documented later.** Capture: marked as verbal, read-back confirmation, time of order and time of entry.
- **RT-82 Another doctor (locum) continues the consultation.** Capture: handover note, both doctors named, sign by the right one.
- **RT-83 Consultation interrupted; two patients open at once.** Capture: unsaved work kept, clear which patient is active, no entries crossing over.
- **RT-84 Referral to a specialist or outside clinic.** Capture: referral letter with summary, status tracked, reply attached.
- **RT-85 Medical or fitness certificate with dates.** Inject: backdated, dates overlapping, wrong name. Capture: backdating needs a reason, certificate numbered, copy kept.
- **RT-86 Minor procedure in the clinic with consent.** Capture: consent before the procedure, consumables, procedure note, charge.
- **RT-87 Telemedicine consultation.** Build notes say only consent wording exists. Capture: consent recorded; everything else recorded as not built (gap).
- **RT-88 Second opinion or the patient asks for a copy of the record.** Capture: request logged, identity checked, what was shared, when.
- **RT-89 Follow-up reminder set, then missed.** Capture: reminder list, overdue follow-ups visible to doctor and admin.
- **RT-90 Patient advised admission or sent to hospital.** Capture: transfer note, time, who accompanied, visit closed correctly, bill settled.
- **RT-91 Paper prescription or scanned document brought by the patient.** AI and OCR on hold (gap). Capture: manual attachment works, labelled and dated.
- **RT-92 Orders changed or cancelled after sending.** Capture: old order kept, cancellation reason, lab or pharmacy informed, no charge for a cancelled test.

## O. Lab and diagnostics corners
- **RT-93 Outsourced lab: sample sent and report returned.** Capture: sample tracking, receipt, report matched to the right patient and order.
- **RT-94 Critical value by phone.** Capture: who was told, when, read-back, doctor acknowledgement.
- **RT-95 Sample rejected (haemolysed, too little).** Capture: rejection reason, recollection order, patient informed, no duplicate charge.
- **RT-96 Duplicate or repeat order the same day.** Capture: duplicate warning, repeat allowed with reason.
- **RT-97 Unit mismatch, reference ranges by age and sex.** Capture: correct range per patient, unit check, flag logic.
- **RT-98 Report attachment (PDF or image).** Capture: attached to the right visit, viewable by the doctor, opens on tablet.
- **RT-99 Stat (urgent) test.** Capture: priority shown, turnaround timer, alert if late.
- **RT-100 Order cancelled after collection.** Capture: specimen status, charge reversal, reason.
- **RT-101 Partial panel result.** Capture: released parts marked partial, final result replaces, doctor told.
- **RT-102 Turnaround delay.** Capture: overdue alert, owner, reason.

## P. Pharmacy and stock corners
- **RT-103 Near-expiry alert and first-expiry-first-out.** Capture: alert list, older batch offered first, expired batch blocked.
- **RT-104 Batch recall.** Capture: find all patients who received the batch, notice list, stock quarantined, action recorded.
- **RT-105 Look-alike, sound-alike drugs.** Inject: select the wrong one. Capture: tall-man or warning display, confirmation, dispense check against the prescription.
- **RT-106 Restricted-drug register reconciliation.** Capture: opening, issued, closing balance; any difference flagged with reason.
- **RT-107 Counter sale without a prescription (OTC).** Capture: allowed only for permitted items, restricted items blocked, sale billed.
- **RT-108 Old or expired prescription presented.** Capture: validity rule, doctor contacted, decision recorded.
- **RT-109 Loose tablets and split packs.** Capture: unit conversion right, price per unit, stock in the correct unit.
- **RT-110 Wrong patient's medicine bag; counselling.** Capture: name check at hand-over, counselling noted, hand-over confirmed.
- **RT-111 Stock count differs from system.** Capture: variance with reason, adjustment approval, who counted.
- **RT-112 Supplier invoice does not match goods received.** Capture: mismatch shown, hold payment, credit note.
- **RT-113 Negative stock and reorder level.** Capture: dispense blocked or warned at zero, reorder alert.
- **RT-114 Transfer between branches (group clinic).** Capture: out and in entries match, in-transit status, discrepancy alert.
- **RT-115 Price or GST rate changes.** Capture: old bills unchanged, new rate from the effective date, change logged.
- **RT-116 Cold-chain item (vaccines, insulin).** Capture: temperature log or note, breach alert, affected batches.

## Q. Billing and finance corners
- **RT-117 Package or bundled price (health check).** Capture: components, discounts inside the package, partial use handled.
- **RT-118 Advance payment and adjustment.** Capture: advance receipt, adjusted against the bill, balance refund.
- **RT-119 Credit (dues) and reminders.** Capture: due recorded with due date, reminder, who approved credit.
- **RT-120 Bill edited after payment, or cancelled.** Capture: edit only by authorised role, reason, original preserved, difference handled.
- **RT-121 Credit note and GST invoice correction.** Capture: linked to the original invoice, numbering continuous, tax figures right.
- **RT-122 Partial refund; refund to a different payment mode.** Capture: refund limit equals what was paid, mode rule, approver.
- **RT-123 UPI payment pending, failed or duplicated.** Capture: status shown, reference stored, duplicate detected, no bill marked paid without confirmation.
- **RT-124 Cash short or over; cheque received.** Capture: day-close difference with reason, cheque details and clearance status.
- **RT-125 Corporate patient billing.** Capture: employer, contract rates, one monthly invoice.
- **RT-126 Insurance pre-authorisation and short settlement by the TPA.** Capture: pre-auth amount, approved amount, shortfall moved to the patient, status history.
- **RT-127 Waiver, charity case and senior-citizen discount rules.** Capture: rule-based eligibility, approver, reason, monthly total of waivers.
- **RT-128 Price list changed mid-day.** Capture: bills before and after the change keep their own prices, effective time logged.
- **RT-129 Doctor share and monthly settlement.** Capture: share rule applied correctly, cancelled and refunded bills excluded.
- **RT-130 Multi-branch consolidated figures.** Capture: branch totals add to the clinic total, inter-branch items not double counted.
- **RT-131 Bad-debt write-off.** Capture: approval, reason, effect on reports, cannot be done by the same person who raised the credit.
- **RT-132 Receipt reprint and invoice number gaps.** Capture: reprint marked "duplicate", numbers continuous, any gap explained.

## R. Admin, compliance and operations corners
- **RT-133 Rota leaves minimum cover short.** Capture: warning naming the missing role, approval to proceed, effect on bookings.
- **RT-134 Leave requests clash with each other and with bookings.** Capture: clash list, decision with reason, affected patients rescheduled.
- **RT-135 Licence expiry (clinic, doctor, pharmacist) approaching or passed.** Capture: alert days before, action blocked after expiry where required, renewal recorded.
- **RT-136 Audit log and periodic user-access review.** Capture: log searchable by user, patient, date; review sign-off; stale accounts found.
- **RT-137 Password reset, OTP lockout, shared login.** Capture: lockout after limit, reset trail, two people on one account detected or prohibited.
- **RT-138 Consent form wording changes (new version).** Capture: version stored with each consent, old consents stay valid for their version, re-consent when required.
- **RT-139 Data export and retention.** Capture: who exported what and when, retention rule, archived records still retrievable.
- **RT-140 Patient complaint.** Capture: logged, owner, due date, outcome, shown in admin report.
- **RT-141 Incident or near-miss report (wrong patient nearly treated).** Capture: report form, severity, linked patient and staff, review and follow-up, no blame wording required.
- **RT-142 Infection control and biomedical waste log.** Capture: daily log, missed entries, signature.
- **RT-143 Equipment maintenance and calibration.** Capture: due dates, overdue alert, equipment taken out of service.
- **RT-144 Backup and restore drill.** Capture: last backup time, restore test result, who did it.
- **RT-145 Report accuracy (daily and monthly).** Inject: known test data. Capture: counts, money and stock figures equal the test data exactly, filters and dates correct.
- **RT-146 Add a service, test or price to the catalogue.** Capture: new item appears for ordering and billing, tax, who added it, effect on old bills none.
- **RT-147 Change a form or template.** Capture: old records keep their old form, new version applies from the change time.
- **RT-148 Add a branch or a department.** Capture: roles, rota, stock and billing set up for the new place, nothing leaks from other branches.

## S. Platform and security corners
- **RT-149 Clinic A user tries to see clinic B data.** Inject: edit identifiers in the address, search for patients of another clinic. Capture: blocked, attempt logged, alert to platform security.
- **RT-150 Suspended clinic.** Capture: sign-in blocked with a clear message, data safe, reactivation restores everything, events logged.
- **RT-151 Trial expiry, plan upgrade and downgrade.** Capture: warning before expiry, features limited per plan, data kept, billing effect.
- **RT-152 Platform invoice and renewal (LD1).** Capture: invoice, payment reference verification, renewal date, maker-checker.
- **RT-153 Support access session.** Build notes say not built (gap). Capture: if present, patient data access needs clinic consent, time-limited, logged.
- **RT-154 Data import with errors (gap).** Not built (FR-039). Record as not built; if any import exists, check bad rows are rejected with a report.
- **RT-155 Release rollback.** Capture: rollback in one step, who and why, clinics affected.
- **RT-156 Notices to clinics.** Capture: sent to the right clinics, acknowledgement, history.
- **RT-157 Platform role levels and maker-checker.** Capture: junior cannot do senior actions, same person cannot approve own change.
- **RT-158 Security alert handling (repeated failed logins, odd-hour sign-in).** Capture: alert, user locked, review, closure note.

## T. Technical and interface corners
- **RT-159 Session times out in the middle of a form.** Capture: warning before timeout, typed data kept or clearly lost, safe return to the same place.
- **RT-160 Two users edit the same patient at once; same user in two tabs.** Capture: conflict message, no silent overwrite, both changes visible.
- **RT-161 Refresh or Back during payment or sign.** Capture: no double charge, no half-signed record, correct state after reload.
- **RT-162 Double submit (double click, Enter twice).** Capture: one record only, button disabled while saving.
- **RT-163 Slow network or a failed save.** Capture: clear message, data not lost, retry works, no false "saved".
- **RT-164 Dates, times and formats.** Inject: dd-mm versus mm-dd, midnight, 29 February, 12-hour clock. Capture: one consistent format, correct age, correct ordering.
- **RT-165 Large lists.** Load hundreds of patients and bills. Capture: pages or scroll work, search stays fast, counts correct.
- **RT-166 Zoom 200 percent, keyboard-only use, screen reader labels.** Capture: nothing hidden at zoom, logical Tab order, visible focus, labelled fields.
- **RT-167 Print layouts (bill, prescription, certificate, file, report).** Capture: fits the page, clinic name and number, no buttons, readable on black and white.
- **RT-168 Mixed English and Tamil text.** Capture: no cut-off words, search works with Tamil text, printing keeps the script.
- **RT-169 Copy-paste and browser autofill.** Inject: paste text with hidden spaces, autofill someone else's details. Capture: trimmed, validated, no wrong data saved silently.
- **RT-170 Device clock changed.** Capture: server time used for records, odd times flagged.
- **RT-171 Special characters and code in text boxes.** Capture: shown as plain text, nothing executes, exports and prints stay safe.
- **RT-172 Different browsers and devices.** Chrome, Edge, a tablet and a phone size. Capture: same behaviour, nothing unusable, touch targets large enough.

---

# PART 3: Whole-application simulations with simulated real users (E2E-01 to E2E-16)

These are not by role, by module or by clinic. Each one is a complete journey that crosses every role and module it touches, from the first event to the last, played by a cast of simulated people who behave like real staff and patients (they hurry, skip optional fields, mistype, press Back, forget things). The aim is to find what is MISSING in the journey and what is FAULTY.

## P3.1 The cast (play each one literally)
| Simulated user | Role | Habit that creates mistakes |
|---|---|---|
| Dr. Anitha | Clinic owner and admin | Approves many requests quickly without reading; wants figures on her phone |
| Priya | Front desk, experienced | Types fast, skips optional fields, uses nicknames and short forms |
| Mohan | Front desk, new | Afraid of errors, presses Back often, creates a second chart rather than searching |
| Kavitha | Nurse, careful | Double-checks everything and notes any screen where information is missing |
| Raju | Nurse, always rushing | Enters wrong units, forgets to escalate, skips the allergy question |
| Dr. Suresh | Senior doctor | Wants the fewest clicks, copies notes forward, signs several at once |
| Dr. Latha | Thorough doctor | Reads warnings and overrides with reasons, writes long notes, orders many tests |
| Dr. Imran | Locum doctor, first day | Does not know the clinic's setup, opens wrong screens, asks "where is this?" |
| Selvi | Pharmacist | Substitutes drugs, watches stock, questions unclear prescriptions |
| Arun | Billing | Gives discounts, handles refunds and day close, makes data-entry slips |
| Divya | Lab technician | Enters results, amends them, labels specimens |
| Vijay | Platform admin | Creates clinics, reviews go-live, suspends, rolls back |
| Neha | Platform finance | Verifies payments, second approver for money |

Patients: **Ravi** (routine visit), **Meena** (diabetic, insured, comes every month), **Aarav** (6-year-old with guardian Mr. Babu), **Lakshmi** (78, no phone, relative accompanies), **Karthik** (urgent walk-in, unconscious on arrival), **"Ravikumar"** (the same Ravi, spelled differently, new phone), **Mrs. Fathima** (unhappy, wants a refund), **Mr. Gopal** (corporate employee).

## P3.2 Five questions to answer at EVERY step of every journey
1. **Carried over?** Does everything the previous person entered show here, without retyping?
2. **Reachable?** Can this person do their next action in a few clicks? Count them.
3. **Wrong move?** What if they do it wrongly (wrong patient, wrong value, skipped step)? Is it blocked, warned or silently accepted?
4. **Missing?** Is anything this person needs absent (a field, a document, a button, a list, a status, a message to the next person)?
5. **Recorded?** Is who, what, when and why recorded and visible later (section 0)?
Write a step as a FAULT if it behaves wrongly, and as a MISSING ITEM if something needed is not there at all.

## P3.3 How to run a journey
- Run each journey as ONE continuous session, switching persona at each step. Do not restart between steps.
- Use the real browser. Note the clicks and the approximate time at each hand-off.
- Inject the listed faults at the listed steps, and also let each persona's habit cause its own mistakes.
- At the end of each journey do the "End check": the figures in every report, list and counter must equal what happened.

---

## E2E-01 Clinic lifecycle: from lead to a working clinic
1. [Vijay] Creates a demo lead with contact details and source. Needs: lead list, status, owner of the lead, next action date.
2. [Vijay] Moves the lead to a trial: trial dates, plan, payment terms. Needs: reminders before trial ends.
3. [Vijay] Creates the clinic and invites the owner. Needs: invite by email or phone, expiry of the invite.
4. [Dr. Anitha] Opens the invite, sets a password, signs in with OTP. Needs: clear sign-in, OTP resend, forgot-password route.
5. [Dr. Anitha] Setup stages 1 to 13: clinic profile, branches, legal details (licences with expiry), roles, who does each step, payments, templates, catalogue. Needs: each stage opens from name and button; clear status; dependency reasons.
6. [Dr. Anitha] Adds staff: nurse, front desk, doctors, pharmacist. Needs: invite per person, role, shift pattern.
7. [Each new staff] Accepts invite, sets password. Needs: role-specific home on first sign-in.
8. [Dr. Anitha] Switches features on and off (triage, consent, pharmacy, lab, billing) and sees the visit steps change.
9. [Dr. Anitha] Requests go-live. Needs: list of blockers, each linking to the stage to fix.
10. [Vijay] Reviews the request, asks for a correction once, then approves. Needs: reason box, history.
11. [All staff] First day: each opens their home and finds what to do.
12. [Priya, Kavitha, Dr. Suresh, Selvi, Arun] Run the first patient through (E2E-02 in short).
13. [Dr. Anitha] First week: looks at reports and queue exceptions.
14. [Neha] Trial converts to paid: payment reference verified by a second person.
15. [Vijay] Month end: invoice, renewal reminder; later suspends for non-payment; reactivates.
Faults to inject: invalid phone, email and GSTIN in setup; licence already expired; go-live with no doctor role; owner invite used twice; trial expired mid-visit; payment reference reused; owner suspended by mistake.
End check: every action above appears in the platform audit log with who and when; the clinic's state at each point matches what each screen shows; nothing a suspended clinic did after suspension.

## E2E-02 Patient lifecycle: first call to follow-up (acute illness)
1. [Ravi] Calls the clinic. [Priya] checks existing records by name and phone, finds none, books by phone. Needs: slot list by doctor, reminder option.
2. [System] Sends a reminder (or records that it did not). Needs: reminder status on the booking.
3. [Ravi] Arrives late. [Priya] finds the booking, marks arrival. Needs: late status, queue effect.
4. [Priya] Registers (new patient). Needs: required fields marked, duplicate check, ID, photo or ID proof where the setup asks.
5. [Priya] Verifies identity and takes consent. Needs: consent wording, who consented.
6. [Priya] Collects the fee. Needs: amount, mode, receipt, balance.
7. [Priya] Checks in; gives a token. Needs: queue number, estimated wait.
8. [Ravi] Waits. [System] Waiting display shows token only; long-wait alert if over the limit.
9. [Kavitha] Calls him; records vitals and allergy. Needs: units, ranges, allergy question, flags.
10. [Kavitha] Abnormal fever: escalates. Needs: one-click escalate, reason.
11. [Dr. Suresh] Sees the alert and takes him next. Needs: history, allergies, vitals, previous visits in one place.
12. [Dr. Suresh] Writes complaint, examination and diagnosis; orders a blood test. Needs: coded diagnosis search, order screen.
13. [Kavitha] Collects the specimen with a patient-labelled tube. Needs: label with ID, time, collector.
14. [Divya] Receives the specimen, enters results, flags abnormal. Needs: reference ranges, units.
15. [Dr. Suresh] Reviews results; prescribes medicines with dose, frequency and days. Needs: allergy warnings, interaction check.
16. [Dr. Suresh] Signs with PIN. Needs: record locks; correction route.
17. [Selvi] Sees the signed prescription; dispenses; one item is out of stock, substitutes. Needs: stock by batch and expiry, substitute list, doctor informed.
18. [Arun] Prepares one bill (consultation, test, medicines) and takes payment. Needs: itemised bill, payment modes, GST if on.
19. [Priya] Checks out; books a follow-up in 5 days. Needs: follow-up slot, reminder.
20. [System] Follow-up reminder; Ravi comes back; the doctor sees the earlier visit and the result trend.
21. [Dr. Suresh] Closes the problem; visit closed.
Faults to inject: register the same person again as "Ravikumar" with a new phone (step 4); wrong units (step 9); specimen tube labelled for another patient (13); amend a released result (14); Amoxicillin with a Penicillin allergy (15); wrong PIN (16); expired batch offered (17); a discount above the limit (18); payment pressed twice (18).
End check: the patient appears in the right stage on every role's home at every step; one chart only; the bill equals the sum of items; stock reduced by what was dispensed; the follow-up shows in the doctor's list.

## E2E-03 Chronic patient over six months (Meena, diabetes, insured)
1. Month 1: registration, insurance details, baseline tests, first prescription.
2. Month 2: review with blood sugar trend; dose changed; pharmacy refill.
3. Month 3: misses the follow-up; reminder fires; she returns a week late.
4. Month 4: new complaint; a different doctor (Dr. Imran) sees her. Needs: full history, medication list, last results.
5. Month 5: lab shows kidney value worsening; dose adjusted; referral to a specialist; letter and reply tracked.
6. Month 6: insurance claim for the specialist visit is part-paid; balance moved to the patient.
7. At any point she asks for a copy of her record and later withdraws consent for reminders.
Faults to inject: the other doctor opens the wrong Meena (similar name); old medicine still active after a dose change; insurance expired in month 5; result for a repeat test attached to the first order; reminders still sent after consent withdrawal.
End check: medication list equals the latest prescriptions; trend charts show all values; no duplicate chart; consent withdrawal respected; the claim ledger balances.

## E2E-04 One full clinic day, open to close (the master test)
Timeline with eight to twelve patients, all roles working at the same time.
- 08:30 [Arun] Opens the day with the float. 08:45 [Priya] Today's bookings load; two doctors present, one on leave (rota warning).
- 09:00 Routine bookings arrive (Ravi, Meena). 09:20 Mohan registers "Ravikumar" (duplicate) and is warned.
- 09:40 Aarav with guardian: consent, weight-based dosing. 10:15 Lakshmi with a relative and no phone.
- 10:45 A walk-in arrives and joins the shared queue. 11:15 Power or internet cut for 10 minutes (offline), then sync.
- 11:40 Abnormal vitals escalate; doctor takes the urgent patient. 12:10 Lab sample rejected (haemolysed), recollected.
- 12:40 Karthik arrives unconscious (emergency flow, identity completed later). 13:00 Lunch break: doctor away, queue and display handle it.
- 14:00 Pharmacy runs out of one drug; substitution and doctor informed. 14:30 Mrs. Fathima asks for a refund (approval by Dr. Anitha).
- 15:00 One doctor leaves early; patients reassigned or rescheduled. 16:00 Mr. Gopal (corporate) billed to the employer.
- 17:00 Insurance patient pre-authorisation; 18:00 results arrive after a patient has left (follow-up task).
- 19:30 Stock check; waste entry. 20:00 [Arun] Day close with a cash difference of 50 rupees; [Dr. Anitha] reviews exceptions.
Faults to inject: at least two per persona, drawn from their habit in the cast table.
End check (reconcile everything): patients seen = visits closed; money by mode = receipts minus refunds; cash difference explained; stock used = items dispensed + waste; every escalation, override, refund, duplicate and exception appears in a log; no patient left in a stage without an owner; every role's counters equal their lists.

## E2E-05 Emergency walk-in to hospital transfer (Karthik)
1. [Priya] One-tap emergency entry. 2. [Kavitha, Dr. Latha] Immediate access; crash cart opened and signed. 3. [Dr. Latha] Orders and verbal orders documented afterwards. 4. [Kavitha] Observation chart every 15 minutes; worsening. 5. [Dr. Latha] Advises transfer; referral note and ambulance time. 6. [Priya] Completes identity from a relative's documents; merge prompt if he already exists. 7. [Arun] Bill for care given; charity or deferred payment rules. 8. [Dr. Anitha] Reviews the emergency, break-glass entries and incident.
Faults to inject: record left incomplete; same person registered again; a verbal order never documented; a vital check missed; access to the record without a reason.
End check: nothing blocked care; every shortcut has a later review item; timeline of events is complete and ordered.

## E2E-06 Insurance or corporate claim lifecycle (Mr. Gopal and Meena)
1. Coverage checked at check-in. 2. Services delivered. 3. Pre-authorisation requested and approved for an amount. 4. Bill split between insurer and patient. 5. Claim submitted. 6. Claim returned for a missing code or short-paid. 7. Patient asked to pay the balance. 8. Final settlement; partial write-off approved by a second person. 9. Monthly corporate invoice.
Faults to inject: expired policy; wrong policy number; claim over the pre-authorised amount; the same person raising and approving the write-off.
End check: for each claim, billed = insurer paid + patient paid + written off; status history complete.

## E2E-07 Medication safety chain
1. Allergy recorded at triage. 2. Doctor prescribes a conflicting drug and gets a warning. 3. Doctor overrides with a reason. 4. Pharmacist sees the override and the warning, calls the doctor, changes the drug. 5. Patient later reports a rash (adverse reaction). 6. Nurse records it; doctor reviews. 7. Incident report created; admin reviews; allergy list updated for all future visits.
Faults to inject: allergy not asked by Raju; pharmacist dispenses without seeing the override; adverse reaction recorded against the wrong patient.
End check: the allergy appears on every screen of the next visit; the incident links back to the exact prescription, dispense and warning.

## E2E-08 Result follow-up chain
1. Order test. 2. Specimen collected and labelled. 3. Result abnormal and critical. 4. Lab phones the doctor; read-back recorded. 5. Doctor is in another consultation; result stays unread; reminder; escalation to the admin. 6. Doctor acts; patient called; follow-up booked. 7. Patient does not come; second attempt; closure with reason.
Faults to inject: result against the wrong order; critical value not communicated; patient phone wrong.
End check: no result is closed without a named person acting; overdue list is accurate.

## E2E-09 Patient data rights and consent lifecycle
1. Consent taken at registration (version 1). 2. Consent wording updated (version 2). 3. Patient returns: re-consent where required. 4. Patient asks for a copy of the record; identity verified; copy provided. 5. Patient asks for a correction. 6. Patient withdraws consent for reminders and later for processing. 7. Admin reviews the request register for overdue items.
Faults to inject: copy sent to the wrong person; request ignored past its due date; reminders sent after withdrawal.
End check: each request has an owner, due date, outcome and proof; consent version stored with each visit.

## E2E-10 Staff lifecycle
1. Hire: invite, role, licence details, shift pattern. 2. First sign-in; training or acknowledgement. 3. Works: audit trail shows their actions. 4. Role change (front desk to billing): old rights removed. 5. Leave applied and approved; rota cover checked. 6. Licence nears expiry: alerts. 7. Resigns: access ended the same day; duties reassigned; past records still show their name.
Faults to inject: leaver still in the rota; old rights remain after a role change; licence expired but the person still prescribes.
End check: a former staff member cannot sign in and has no open tasks; history intact.

## E2E-11 Month-end close
1. Stock count and variances. 2. Purchase orders received against invoices. 3. Supplier payments. 4. Refunds, write-offs and waivers reviewed. 5. Doctor share calculation. 6. GST summary. 7. Platform invoice to the clinic. 8. Audit review of overrides and break-glass. 9. Reports and export.
Faults to inject: supplier invoice differs from goods received; a refunded bill still counted in the doctor share; a price changed mid-month.
End check: stock value, sales, payments and tax figures reconcile to the day-by-day records.

## E2E-12 The clinic grows (minimal to group) while patients are being seen
1. Minimal clinic running with a few roles. 2. Add a nurse role and triage. 3. Switch on the in-house lab and pharmacy. 4. Add a second branch and move one doctor. 5. Change a form template.
Faults to inject: change made while patients are mid-visit; switch off a step that has patients in it; conflicting choices (triage on, no nurse).
End check: patients in progress are not stuck; menus and duties match the new setup; old records keep their old forms; branch data does not leak.

## E2E-13 Platform incident across clinics
1. A release goes to 25 percent of clinics. 2. A clinic reports billing errors. 3. Vijay checks services and the release log. 4. Rolls back. 5. Notice to affected clinics. 6. Security alert for odd sign-ins at the same time. 7. Post-incident review.
Faults to inject: slider slipped to 100 percent; rollback by one person without a reason; notice sent to the wrong clinics; a clinic's user tries to see another clinic's data.
End check: who, when, why for every action; one-step rollback works; no clinic saw another's data.

## E2E-14 Patient across two branches (group clinic)
1. Visit at branch A. 2. Follow-up at branch B; history visible. 3. Medicine transferred between branches. 4. Bill split by branch. 5. Admin sees combined and branch-wise reports.
Faults to inject: a second chart created at branch B; stock transfer received short; an invoice raised at the wrong branch.
End check: one chart; transfer in equals transfer out; branch totals add to the clinic total.

## E2E-15 A day with poor connectivity
1. Normal start. 2. Connection drops for 20 minutes. 3. Registration, check-in, vitals, billing continue. 4. Connection returns; sync. 5. Two people edited the same patient. 6. End of day check.
Faults to inject: browser closed while offline; the same patient changed in two places; a payment taken twice because the first looked unsaved.
End check: no lost or duplicated record; conflict shown with both versions; the screen is honest about what is saved (this is a simulation, so note exactly what it claims).

## E2E-16 Unhappy patient: complaint, refund and review
1. Mrs. Fathima waited 90 minutes, was charged for a test not done, and the medicine was substituted without being told. 2. She complains at the desk. 3. Priya records the complaint. 4. Arun checks the bill; the test was cancelled after collection. 5. Refund requested; Dr. Anitha approves. 6. Complaint owner called back; outcome recorded. 7. Admin sees the complaint in the report with the waiting time and the substitution record.
Faults to inject: refund larger than the amount paid; refund requested by the person who approves; complaint without an owner.
End check: each claim by the patient can be checked against system records (wait time, cancelled test, substitution) and the refund is traceable.

## P3.4 What to hand back
Write one list of issues only (section Z format), with two extra fields: "Journey and step" (for example E2E-02 step 17) and "Type" (FAULT or MISSING ITEM). At the end, add one short table with the 16 journeys and for each: steps completed, steps blocked, faults found, missing items found, and the clicks and approximate time of the longest hand-off.

---

## Z. How to report what you find
For every scenario, list only the mistakes found (not the passes), in one file, using: ID, severity, clinic and role, screen and address, exact steps and data, what happened, what should have happened (use "System must capture" and "Pass if" above), and a one-line fix. Add "Not built" for steps that depend on features the build notes say are not built.

## Sources
- Indian OPD time and motion study (IJCMPH): https://www.ijcmph.com/index.php/ijcmph/article/view/16572
- AHRQ PSNet, outpatient patient safety: https://psnet.ahrq.gov/node/33684/psn-pdf and https://psnet.ahrq.gov/web-mm/urine-tough-position
- ECRI, wrong-patient errors in ambulatory care: https://www.ecri.org/search-results/member-preview/hrcalerts/pages/hrcalerts012716_wrong/
- ACP, outpatient safety: https://immattersacp.org/archives/2010/05/safety.htm
- Practice management guides (vendor material): https://certifyhealth.com/blog/medical-practice-management-software-the-complete-guide-for-2026 and https://www.mindbowser.com/urgent-care-rcm-guide/
