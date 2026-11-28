# DoctoHeal clinic app prototype: build notes (23 Nov 2026)

Link (private until shared): https://claude.ai/artifact/LBRxeccVAfvHmhH5QS33FC
Files: common\prototype\clinic-app (index.html, css, js: engine, data, ui, setup, daily). Local check: node static server on port 5055.

## Built in this step (approach steps 1 to 3, plus parts of 4 and 5)
- Engine: ClinicConfig, derive() (visit steps, roles and duties, navigation per role, catalogue sections, licences, documents, queues), readiness check, impact diff, visit engine with blockers (consent, fee, vitals, signing, critical hold, payment, desk closed) and fan-out at signing.
- Four sample clinics (group hybrid, solo walk-in, multi-branch with in-house lab, minimal) with mock patients at different stages.
- New client journey: request, support lead, trial clinic, invite, set password, setup, go-live request, staff four-gate approval, live.
- Setup wizard: all 13 stages, dependency blocking, reorder, Needs review, impact preview, commit, readiness, go-live.
- Daily roles: front desk, nurse, doctor, lab, pharmacist, billing; patient workspace; registration, emergency, consent, fee, check-in, triage with thresholds, consultation and plan with routing options, orders, results, dispensing, billing, check-out, day close; waiting-room display.
- Clinic admin console (5 entries) with many modules; staff console with leads, clinics, go-live and summary views.

## Verified
Node harness with a simulated page: 258 screen renders and a complete patient journey and a complete new-clinic-to-live run without errors. Loaded once in a browser: landing and front desk home render, no console errors. Not clicked through by a person.

## Not yet built (next steps)
Patient portal (website and WhatsApp booking, pre-registration, kiosk, payment screen), ABDM-ready FHIR record preview, Tamil and English switch, offline queue, drag-and-drop reordering (buttons used), form builder detail, rota editing, purchase orders, observation, insurance, super admin finance, release, DevOps and security depth, charts beyond simple bars.
## Update 2 (23 Nov 2026): design system, patient screens, ABDM preview, field fixes
- Design system (js/ds.js, page at #/ds): colour roles, type, spacing, icons, status language, alert levels, form rules, KPI tiles with sparklines, bar, line, stacked and gauge charts, empty states, confirm-with-reason dialog, page header, navigation rules, and the free clinical apps studied (OpenMRS 3, Bahmni, OpenEMR, Medplum; from general knowledge, none installed).
- KPI tiles and charts on admin home and on front desk, doctor, nurse and pharmacist homes.
- Patient screens (js/patient.js, route #/patient/<clinic>/<screen>): website booking with OTP and slot hold, WhatsApp bot with staff takeover, pre-registration, kiosk, UPI payment screen with five states, message templates in English and Tamil. Each shows "Not offered by this clinic" when the channel is off. Bookings flow to the front desk feed.
- ABDM-ready record preview (js/fhir.js): OP consult, prescription, diagnostic report and invoice shaped for the ABDM FHIR IG 6.5.0; ICD-10, LOINC, UCUM; shown only when ABDM is on and the note is signed; marked not validated or certified.
- Registration: search before create, full field set (name, mobile, age or date of birth, gender, address, attendant, alternate phone, occupation and marital status when comprehensive, ABHA when ABDM on, tier, reason, doctor), inline errors, duplicate guard.
- Verified with the simulated-page harness: 292 renders, journey, new-client run, portal actions, FHIR bundle, validation. Not clicked through by a person.

## Still to build for the full prototype
Tamil and English switch across all staff screens; offline queue; drag-and-drop for setup order and visit steps; deeper forms for booking by phone (RC.4 to RC.6), merge flow, refunds and approvals, rota editing, purchase orders and waste logs; super admin finance, releases, DevOps, security depth; role-by-role inline validation on every form (done for registration and portal only); print layouts.

## Step 4 (23 Nov 2026) - js/extras.js
Built: Tamil/English switch (label dictionary, about 120 terms; needs a clinical translator review), offline mode with a waiting-to-sync list, drag to reorder setup stages (dependency rules still apply), phone bookings with validation and reschedule/cancel, duplicate merge with PIN, approvals queue, refunds, overdue actions, expenses, rota grid with cover check, leave and swap with cover warning, purchase orders, biomedical waste log, DPDP data requests.
Still to build: print layouts, deeper super-admin finance/releases/DevOps/security, inline validation on remaining setup forms, observation and crash cart screens, patient detail screen, full Tamil coverage of long sentences.
Tested: Node harness 316 renders, 0 failures; browser check of new screens.

## Steps 5-7 (23 Nov 2026) - js/extras2.js, extras3.js
Built: patient files (search, profile, visit history, pulse trend), observation chart with red/amber flags and escalation, emergency cart daily check, real SBAR handover with acknowledge, print button and print styles, staff console depth (finance UTR verify and maker-checker grace, release flags with rollout and pause/disable, infrastructure services, backups, maintenance, incidents, security alerts and freeze/restore), setup stage 2 inline validation, admin counters drill into filtered queues and open the patient workspace read through admin.
Not built (honest list): drag to reorder visit steps (engine order is fixed by derive), validation on setup stages other than 2, real FHIR validation, real Tamil review, anything needing the AI Scribe or OCR APIs (on hold), real offline storage, real payments or SMS.
Tested: Node harness 338 renders 0 failures; browser checks of every new screen.
