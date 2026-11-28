# DoctoHeal Prototype Review: Prompt Pack

How to use this file: paste the prompts into the Claude / Cline chat **one at a time, in order**. Wait for each one to finish before pasting the next. Each prompt is inside a grey box. Copy only what is inside the box.

Folder to have open in VS Code: `C:\Users\USER\DoctoHeal-Review`

Mode: if you use Cline, use **Plan** mode for reading. Switch to **Act** mode only when a prompt tells the reviewer to write files, and then only into the `review-output` folder.

---

## PART A: Before you start (5-minute checklist)

1. The prototype link must be shared with the reviewer's account, or the reviewer can only read code and cannot click through screens. Ask the owner to use the Share menu on the artifact page.
2. If the reviewer's tool has no browser, run the local copy: open `prototype\clinic-app\index.html` in Chrome. Fonts may differ slightly, which is fine.
3. Test PIN for sign-off screens: **4821**.
4. Make a folder called `review-output` inside `DoctoHeal-Review`. All findings go only there.
5. Nothing under `prototype`, `flows`, `Documents` or the other copied folders should be edited during the review.
6. Keep a note of the spend shown in the tool. Prompt 7 (hands-on testing) costs the most.

---

## PART B: The prompts

### Prompt 0: Introduce the project and set the rules

```
You are acting as three people at once:
(1) a senior healthcare product architect who knows how clinics in India really run,
(2) a senior UI/UX designer who has designed hospital and clinic software, and
(3) a careful software QA tester.

PROJECT
DoctoHeal is a configuration-driven clinic management application sold as a service (SaaS). "Configuration-driven" means: each clinic answers a set of setup questions (what roles it has, which steps a patient goes through, which features are switched on), and the application builds its own menus, roles, duties and patient stages from those answers. So two clinics can look quite different. This is intended, not a bug.

What I have given you in the open folder:
- prototype/clinic-app: a working interactive prototype (HTML, CSS and JavaScript). It has sample clinics with fake data, and a "Start as a new client" journey (lead, trial, setup, go-live).
- prototype/BUILD_NOTES.md: what has been built, how it is built, and an honest list of what is NOT built.
- flows/: the process flows, user flows and task flows. The FINAL version is V3 (folders flows/miro_v3 and flows/miro_all_flows/final_v3). Older versions (Original, V1, V2) are history only. Ignore them unless I tell you otherwise.
- flows/FLOW_INDEX.md, flows/FR_FLOW_MAP.md, flows/MICRO_FLOWS_BY_ROLE.md and flows/MIRO_ALIGNMENT.md: indexes that connect flows to requirements.
- Documents/Requirements&Specifications and the other folders in Documents: the FRD (functional requirements) and related project documents.
- Development Flow Analysis: the application blueprint with 13 setup stages, feature switches, templates and screens.
- Interview insights, MVP Scope Analysis, Solution Exlploration, Standards and Compliance, Application Plan: supporting material (role interviews, MVP scope, workflow validation, the standards list, plans).

YOUR JOB
Review the prototype against the documents and against real clinic practice. Find every mistake, gap, inconsistency and usability problem. Then write them down clearly so the product owner can decide what to fix. You are NOT here to fix anything and NOT here to redesign the product.

GROUND RULES (these are strict)
1. Do NOT create, edit, rename or delete any file in prototype/, flows/, Documents/ or any other existing folder. You may write ONLY inside a folder called review-output/ (create it if it does not exist).
2. Do not redesign the application. Do not remove or rename existing modules. Report problems and suggest corrections only.
3. AI Scribe (voice-to-notes) and OCR (document reading) are deliberately ON HOLD because the AI service will be connected later. Do not report them as missing. You may mention where they are expected to plug in.
4. Be honest about evidence. Label every finding as one of:
   - "TESTED": you ran the prototype and saw it yourself.
   - "READ ONLY": you found it by reading code or documents but did not run it.
   - "NOT TESTABLE": it cannot be tested because it is not built or needs a real backend.
   Never write that something works unless you actually tested it.
5. Separate real problems from optional ideas. Mark a suggestion as "Idea" if the prototype is not wrong but could be better.
6. The prototype is a demonstration, not production software. Do not report as defects: sample data being fake; data resetting on page reload; the offline mode being a simulation; the language switch being a label dictionary that needs a clinical translator; the FHIR preview being unvalidated. These are already listed in BUILD_NOTES.md. Do report if BUILD_NOTES.md says something is built and it is not, or the reverse.
7. Brand colours are navy #0F2A70 and teal #00B09C (teal is for fills; teal text is #007A6C for readability). Do not report these colours as wrong. Do report text that is hard to read.
8. If something in the documents contradicts something else in the documents, say so. Do not silently pick one. Prefer the V3 flows over older versions, and tell me when you did.
9. If you are unsure, say you are unsure. Do not guess and present the guess as fact.
10. Write in plain, simple English. A non-technical product owner must be able to understand every finding.

SEVERITY SCALE (use exactly this)
- Critical: a main flow cannot be completed, data is lost or wrong, a patient-safety or consent rule is bypassed, or the page breaks.
- High: a main flow can be completed only with a workaround, or a required step in the flows/FRD is missing.
- Medium: confusing, inconsistent or slow, but the user can still finish the task.
- Low: small visual, wording or polish issues.
- Idea: optional improvement, not a defect.

ID SCHEME
Number every finding DH-001, DH-002, DH-003 ... continuously across ALL prompts in this review. Keep a running counter in review-output/_counter.txt so numbers never repeat.

FIRST TASK (do nothing else yet)
1. List the files and folders you can see, at the top two levels.
2. Read prototype/BUILD_NOTES.md fully.
3. Read flows/FLOW_INDEX.md and flows/FR_FLOW_MAP.md.
4. Tell me, in no more than 15 lines and plain words: what the product is, how the prototype is organised, what the V3 flows contain, and what you plan to do.
5. List anything you could not open or read (for example Word or PDF files), and tell me what you did instead.
Then stop and wait for my go-ahead.
```

---

### Prompt 1: Make an inventory of every document and screen

```
Before testing, build a complete map. Write it to review-output/00_inventory.md.

PART 1: Document inventory
For each of these, list file names and one line about what each contains:
- flows/ (final V3 only, plus indexes)
- Documents/Requirements&Specifications
- Documents/Design&Implementation
- Documents/Testing&Quality-Assurance
- Documents/Cross-Cutting&Compliance
- Development Flow Analysis (the blueprint)
- Interview insights
- Standards and Compliance
- MVP Scope Analysis
If a Word or PDF file cannot be read by your tools, say so and list it under "Could not read".

PART 2: Requirement inventory
From the FRD, list every functional requirement with its ID, a short title and its module. If the FRD has no IDs, use the row number. Tell me the total count.

PART 3: Prototype screen inventory
Read the prototype code (index.html and the files in js/ and css/) and list:
- Every route (the part after # in the address) and what screen it shows.
- Every role the app knows (for example front desk, nurse, doctor, pharmacy, admin, platform owner) and the menu items each role gets.
- Every setup stage (stages 1 to 13) and what each stage asks for.
- Every sub-screen under admin and platform owner (for example approvals, refunds, expenses, rota, leave, purchase orders, waste, consent, finance, releases, devops, security).
- Every patient stage in the visit pipeline (for example registered, verified, checked in, triage, with doctor, in consultation, orders, results, pharmacy, checkout) and what moves a patient from one stage to the next.
- The four sample clinics and how they differ.
- The "Start as a new client" journey and each step.
- Special features: offline mode, language switch, print, phone booking, patient files, observation, emergency cart, SBAR handover, duplicate patients, maker-checker approvals.

PART 4: Honest gaps
List what BUILD_NOTES.md says is not built. Then list anything else you notice that is clearly not built, such as buttons that do nothing.

Do not change any files except writing review-output/00_inventory.md. Do not start testing yet. Tell me the totals when done: number of documents read, requirements found, routes found, roles found.
```

---

### Prompt 2: Requirements-to-prototype coverage (FRD check)

```
Now check, requirement by requirement, whether the prototype covers the FRD.

Use the requirement list you made earlier and flows/FR_FLOW_MAP.md. For EVERY requirement, decide one of:
- COVERED: the prototype has it and it works (you tested or traced it).
- PARTIAL: some of it exists, some is missing or wrong.
- NOT BUILT: it is not in the prototype. Check BUILD_NOTES.md to see whether this was already declared.
- ON HOLD: AI Scribe or OCR related. Do not count as a failure.
- NOT FOR PROTOTYPE: the requirement needs a real backend, real integrations or real hardware and cannot be shown in a prototype.

Write review-output/01_frd_coverage.md with:
1. A summary at the top: how many requirements are COVERED, PARTIAL, NOT BUILT, ON HOLD and NOT FOR PROTOTYPE, as numbers and percentages.
2. A table with columns: Requirement ID, Module, Requirement in plain words, Status, Where in the prototype (route or file), Evidence, Gap in plain words, Severity, Tested/Read only.
3. A separate list of the PARTIAL and NOT BUILT requirements sorted by severity, because I will decide which to build next.
4. A list of requirements that conflict with each other or with the V3 flows.
5. A list of requirements that are too vague to test, with a suggestion for how to make each one testable.

Work module by module and tell me when you finish each module so I can follow progress. Do not change any file other than writing the review-output file. Give each gap a DH-number.
```

---

### Prompt 3: Process flows (M1 and M2)

```
Now check the PROCESS FLOWS in the final V3 version.

Files to use:
- flows/miro_v3/ for M1 (clinic reaches us to clinic live, steps P1 to P11) and M2 (clinic operations, steps Q1 to Q7 plus the payment block).
- flows/miro_all_flows/final_v3/ and flows/miro_all_flows/diagrams/ for supporting diagrams.
- flows/MIRO_ALIGNMENT.md for known alignment notes.

For M1 (clinic reaches us to clinic live):
- Walk through each step P1 to P11 in the prototype using the "Start as a new client" journey. Open the prototype and do it, do not just read code.
- For each step, say: what the flow says should happen, what the prototype does, who does it (clinic or DoctoHeal team), what decision or approval happens, what data is captured, and what the next step is.
- Check that the journey stages (lead, trial, setup, go-live) match the flow.
- Check that the 13 setup stages match the blueprint in "Development Flow Analysis": names, order, dependencies (a stage that needs another stage first), required fields, and what happens when a stage is skipped.
- Check that a stage name opens that stage's page (click each of the 13 stage names on the setup home page and each "Open" button). Report any that do not open or open the wrong page.
- Check go-live: what blocks it, whether the blockers are clear, and whether requesting go-live changes the clinic's state.
- Check that the validation messages on setup stages are understandable, and report which stages have no validation at all.

For M2 (clinic operations Q1 to Q7 and the payment block):
- Walk a patient through the prototype for each step and compare with the flow. Identify every point where the flow shows a decision, branch, hold, escalation or loop, and check whether the prototype handles each branch.
- For the payment block: check each payment path (cash, UPI or card, insurance, refund, write-off or approval) in the flow against what the prototype offers. Check rules such as approvals needed above a limit, who can approve, and whether the person who requests cannot also approve (maker-checker).
- Check the "cream boxes hold" items: the V3 diagrams use cream-coloured boxes for items on hold. Report any on-hold item that the prototype built anyway or anything it should show as on hold but does not.

For both:
- Mark every flow step with: MATCHES, DIFFERS, MISSING or EXTRA (the prototype does something the flow does not mention).
- For each difference, say which is probably right: the flow, the FRD, or the prototype, and why. If you cannot tell, say "Needs product owner decision".

Write results to review-output/02_process_flows.md as a step-by-step table with columns: Flow, Step, What the flow says, What the prototype does, Result, Severity, Tested/Read only, Suggested correction. Continue the DH-numbers. Do not change any file other than the review-output file.
```

---

### Prompt 4: User flows by role

```
Now check the USER FLOWS BY ROLE in the final V3 version.

Files to use: flows/miro_v3/ (the "User flows by role" file), flows/MICRO_FLOWS_BY_ROLE.md, and the role interviews in "Interview insights".

For EACH role in the flows (include at least: front desk or registration, nurse, doctor, pharmacy, lab or diagnostics if present, billing or cashier if present, clinic admin or owner, and DoctoHeal platform owner), do all of this:

1. Switch to that role in the prototype and write down the exact home screen: what the person sees first, what the menu items are, and what the first thing to do is.
2. List every task the user flow says that role does. Check each task exists in the prototype, can be reached within a reasonable number of clicks (say how many), and does what the flow says.
3. Check what the role should NOT be able to see or do (for example a front desk person should not see doctor-only clinical notes; a nurse should not approve refunds). Try to reach restricted screens by changing the address in the browser (the part after #). Report any role that can see or do something it should not. This is important.
4. Check handovers between roles. For each handover (front desk to nurse, nurse to doctor, doctor to pharmacy, doctor to billing, and so on), confirm that the next role actually sees the patient and sees the information the previous role entered, without typing it again.
5. Check the home screen of each role: it should list patients by their stage in that clinic's own pipeline (for example checked in, in consultation) according to the clinic setup, and stages that the clinic has turned off must not appear. Click every stage chip and every count and check that it opens the right list with the same number.
6. Compare what the role interview says people need (their complaints and wishes) with what the prototype gives them. List interview points that the prototype does not address.
7. Test the same role in at least two different sample clinics (for example the group clinic and the minimal clinic) and report any place where the same role behaves incorrectly because a feature is turned off. For example: a menu item that appears but leads to an empty or broken screen because the feature is off.

Write the results to review-output/03_user_flows_by_role.md. For each role, include a short section "What works well", a table of problems (Role, Task, Flow says, Prototype does, Clicks needed, Severity, Tested/Read only, Suggested correction), and a table of handover checks (From role, To role, Information that must pass, Passed? yes/no). Continue the DH-numbers. Do not change any file other than the review-output file.
```

---

### Prompt 5: Task and configuration flows

```
Now check the TASK AND CONFIGURATION FLOWS in the final V3 version.

Files: the "Task and configuration flows" file in flows/miro_v3/ and flows/miro_all_flows/final_v3/tasks/, the C10 "Workflow routing and clinical operation settings" diagrams, the Task ID and name diagram, and the 13-stage blueprint in "Development Flow Analysis".

These flows describe how a clinic's setup choices change how the application behaves. This is the core idea of the product, so test it carefully.

1. List every configuration choice (feature switch, role choice, step on or off, routing rule, template choice) described in these documents.
2. For each choice, change it in the prototype setup (use the "Start as a new client" journey, or a sample clinic's setup), and check the effects in the daily screens:
   - Does the menu change for the affected roles?
   - Does the patient pipeline change (a step appears or disappears)?
   - Does the patient's path through the visit follow the new pipeline without getting stuck?
   - Are the blockers sensible? For example, if consent is required, the patient should not be able to move on without it, and the message should say why.
   - Does anything break if two choices conflict? For example: no nurse role but triage switched on.
3. Try to break it: switch things on and off in unusual orders, leave required choices blank, and go back and change an earlier stage after a later one is done. Report whether the prototype warns, blocks or silently allows a broken setup.
4. Check the task IDs and names in the Task ID diagram: does each task exist in the prototype with the same name? List any task in the prototype that is not in the diagram, and any task in the diagram that is not in the prototype.
5. Check the stage dependency rules: a stage that depends on another should be blocked until its dependency is done. Verify for every stage from 1 to 13 and list any that can be completed out of order when they should not be.
6. Check that stages the user reorders (by dragging the handle on the setup home) still respect dependencies, and that nothing disappears or duplicates after dragging.
7. Check which setup stages have validation (required fields, valid formats, legal rules) and which do not. Produce a table: Stage, Validation present?, What it checks, What it should check according to the blueprint.
8. Check the visit steps order: the blueprint may describe visit steps that the clinic can reorder. BUILD_NOTES.md says this is not built. Confirm and describe what the user would expect.

Write the results to review-output/04_task_and_configuration.md. Include a "configuration test matrix" table: Choice, Setting tested, Expected effect, Actual effect, Pass/Fail. Continue the DH-numbers. Do not change any file other than the review-output file.
```

---

### Prompt 6: Standards, safety and compliance (at prototype level)

```
Now check how the prototype treats safety, privacy and healthcare standards. This is NOT a full legal audit. I want to know whether the prototype shows the right behaviours and whether it claims things it does not do.

Use the "Standards and Compliance" folder, Documents/Cross-Cutting&Compliance and the standards list mentioned in BUILD_NOTES.md.

Check each of these and report what the prototype does, what the documents require, and the gap:
1. Consent: is patient consent captured before it is needed? Can it be skipped? Is withdrawal of consent possible and recorded? Is there a place showing who consented to what and when?
2. Privacy and data rights (India DPDP Act): is there something for access, correction or erasure requests? Is there a privacy notice step? Are children's records handled differently?
3. Access control: who can see what? Is any clinical information visible to a role that should not see it? Are sensitive actions (refunds, write-offs, deleting a record, overriding a safety alert) restricted and logged?
4. Audit trail: when something important changes (an approval, a refund, a record edit, a go-live), is it recorded with who, when and why? Where can the user see it?
5. Maker-checker (two-person approval): is the same person able to request and approve? Does the rule apply everywhere the documents require it?
6. Clinical safety: are there warnings for allergies, drug interactions, duplicate patients, wrong-patient risk (two patients with similar names), and abnormal observations that need escalation? Check the observation, emergency cart and SBAR handover screens for correct behaviour.
7. Standards labels: the prototype mentions ICD-10, SNOMED CT, LOINC, UCUM, FHIR R4 and the ABDM FHIR profiles. For each, state whether the prototype really uses the standard (for example real codes in a picker) or only shows the name. Report any place where the screen implies a standard is fully supported when it is only a label or a sample. The FHIR preview is known to be unvalidated; do not report that again, but report anything else that overclaims.
8. Identity: ABHA or health ID handling, if mentioned in the documents. What exists, what does not.
9. Offline behaviour: the prototype simulates offline mode. Check that the screen is honest about this (for example "Waiting to sync" counts) and does not suggest data is safely stored when it is not.
10. Platform-owner screens (finance, releases, devops, security): check that actions that could harm clinics (disabling a service, a feature flag rollout to all clinics, a security freeze) need confirmation and are logged.

Label every finding Tested, Read only or Not testable. Do not give legal advice and do not say the product is "compliant" or "not compliant". Say what the prototype does and what the documents expect. Write the results to review-output/05_safety_and_compliance.md, with DH-numbers, severity, and a suggested correction in plain words. Do not change any file other than the review-output file.
```

---

### Prompt 7: Hands-on testing like real clinic staff (the long one)

```
Now run the prototype and use it the way real clinic staff would. Open the prototype in the browser (the shared link or the local index.html). Take screenshots where your tools allow, and save or describe them under review-output/screens/.

If you cannot open a browser, say so clearly at the start and then do this prompt by tracing the code, labelling every finding "READ ONLY".

Test every scenario below. For EACH scenario write: starting point; every click and entry you made (briefly); what you expected; what happened; clicks counted from start to finish; anything confusing, slow, broken or unclear; and whether the next person in the flow sees the right information.

SCENARIOS (run them in this order)

A. New client journey
 A1. Start as a new client with a fresh name. Move through lead, trial, setup and go-live.
 A2. In setup, complete all 13 stages with realistic values. Then repeat the journey once with deliberately wrong or empty values: invalid phone number, invalid email, missing registration number, impossible dates, a negative fee. Check each error message is clear and appears next to the field.
 A3. After setup, open each stage from the setup home page by clicking its NAME and by clicking "Open". Open the clinic profile page. Confirm each one opens the correct page and that you can come back.
 A4. Drag stages to reorder them using the handle. Check dependency rules still hold and nothing is lost.
 A5. Request go-live. Check what happens when something is incomplete, and what happens when everything is complete. Try the sign-off with the test PIN 4821, and with a wrong PIN.

B. Front desk
 B1. Register a brand new patient (all details), then search for that patient by name, by phone number and by a part of the name. Check the search finds them.
 B2. Register a patient who already exists (same name and phone). Check the duplicate warning and what the user can do about it.
 B3. Book a phone appointment, move it, and cancel it. Check the patient appears in the right list on the right day.
 B4. Walk-in patient: register, verify identity and consent, collect the fee, check in.
 B5. Check what the front desk sees at checkout: bill, payment mode, balance, print.
 B6. Open the patient's file from the front desk and confirm that clinical-only information is hidden.

C. Nurse
 C1. Open the nurse home. Check the stage board shows the correct stages for this clinic and the counts match the lists.
 C2. Do triage for a patient: enter vitals including abnormal values (very high blood pressure, low oxygen saturation, high fever). Check the app flags them and offers escalation.
 C3. Add an observation chart entry for a patient under observation, trigger an escalation, and check the doctor can see it.
 C4. Write an SBAR handover and have another user acknowledge it.
 C5. Open the emergency cart: check, sign, and note anything missing.

D. Doctor
 D1. Open the doctor home. See "called" and "in consultation" patients. Start a consultation and check the patient's history, allergies, previous visits and files are visible without extra navigation.
 D2. Write a complete consultation: complaint, examination, diagnosis (search a diagnosis code), prescription (search a medicine, set dose, route, frequency, duration), investigations or orders, advice and follow-up date.
 D3. Try to prescribe a medicine the patient is allergic to. Check for a warning.
 D4. Sign the consultation. Check it locks. Try editing after signing and check the rule.
 D5. Count the clicks from "patient called" to "consultation signed". Say whether that is reasonable for a busy clinic.
 D6. Check lab or other results arriving and being reviewed.

E. Pharmacy
 E1. See the prescription the doctor signed. Dispense it. Check stock reduces and the bill updates.
 E2. Try dispensing an item that is out of stock or expired, and a partial dispense.

F. Billing and checkout
 F1. Complete checkout for a normal visit, a visit with a discount, a visit with insurance, and a visit with a refund.
 F2. Request a refund and an expense that need approval. Check that the person who requested cannot also approve, and that an approver can approve or reject with a reason.
 F3. Print the bill and the prescription. Check the print layout is clean (no buttons or menus on paper).

G. Clinic admin
 G1. Open the admin home. Check the "Patients by stage" chart: every legend item should open the list for that stage and the numbers must match. Check all other charts and counters in the same way.
 G2. Open every admin sub-screen (duplicates, approvals, refunds, over-limit items, expenses, rota, leave, suppliers and purchase orders, waste, consent) and use each one for a realistic task.
 G3. Add a staff member, change their role, and check their menu changes. Remove or deactivate them.
 G4. Check reports or summaries for the day, and whether they match what you did in the other scenarios.

H. Platform owner
 H1. Open finance: verify a payment reference, maker-checker with two finance users, invoices.
 H2. Open releases: change a feature flag, a rollout percentage, pause and disable, and read the release log.
 H3. Open devops and security: check each screen, and try the freeze and restore actions. Check they ask for confirmation.

I. Cross-cutting checks
 I1. Switch between all four sample clinics and between roles many times. Look for stale information, a wrong clinic's name or data appearing, or menus that do not match the role.
 I2. Offline mode: switch to Offline, do three actions, check the "Waiting to sync" count, then go Online and sync.
 I3. Language switch to Tamil and back. Check that the layout does not break, that text is not cut off, and list the screens that are still mostly English.
 I4. Print any screen. Check it is readable.
 I5. Browser back and forward buttons, refreshing the page on a deep screen, and opening a copied address directly. Report any blank or broken page.
 I6. Type unusual input into fields: very long names, special characters, emoji, only spaces, numbers where text is expected. Report any crash or display problem.
 I7. Resize the window to tablet (about 768 pixels wide) and phone (about 375 pixels). Report anything cut off, overlapping or unusable.
 I8. Keyboard use: can you reach main buttons with the Tab key, and is the focus visible? Are form fields labelled?
 I9. Look for screens with no data and check that an empty state message appears (for example "No patients waiting") instead of a blank area.
 I10. Look for buttons or links that do nothing, items that look clickable but are not, and links that go to the wrong place.
 I11. Open the browser console and report any red error messages that appear while you use the app, with the action that caused them.

Also report GOOD things. For each scenario, add one line "What worked well" so the owner knows what not to change.

Write the results to review-output/06_hands_on_testing.md using one section per scenario, followed by a master table of problems with columns: ID, Scenario, Screen or route, What happened, What should happen, Severity, Tested/Read only, Screenshot file (if any), Suggested correction. Continue the DH-numbers. Do not change any file other than writing inside review-output/.

If you run out of time or budget, stop cleanly and write a list of the scenarios not yet done.
```

---

### Prompt 8: Design, wording and consistency review

```
Now review the design, wording and consistency of the whole prototype. Do not redesign it; find inconsistencies and problems, and suggest corrections.

1. NAVIGATION AND STRUCTURE
 - For each role, draw the menu as a tree (menu, then sub-items). Check names are plain and consistent, the order puts the most frequent task first, and nothing important is buried.
 - List screens that cannot be reached from any menu or link (dead ends), and screens with no way back.
 - List duplicated screens or duplicated information shown in two places that may disagree.
 - Check breadcrumbs or page titles always say where the user is.

2. HOME SCREENS AND CHARTS
 - For each role's home screen, check it answers: "What should I do now?" in the first few seconds.
 - Check the charts: is each chart the right type for its data (for example parts of a whole versus change over time)? Are labels, legends and numbers readable? Do all clickable parts lead somewhere useful? Do the numbers on a chart match the lists they open? Is colour the only way something is understood (a problem for colour-blind users)?
 - Report any place where a chart could be replaced by something clearer, and say why.

3. FORMS AND TABLES
 - Are required fields marked? Are error messages next to the field and in plain words? Are formats shown (date, phone)? Are long forms broken into sensible groups?
 - Do tables have sensible columns, sort, search and an empty state? Is any important information cut off?
 - Are buttons named by what they do ("Save and continue", not "Submit")? Is the main action obvious and are risky actions (delete, refund, go-live) clearly different and confirmed?

4. VISUAL CONSISTENCY
 - Colours, fonts, font sizes, spacing, button styles, icon use, alignment: list where the same thing looks different on different screens.
 - Check text contrast on every background colour used (teal text must use the darker teal). Report text that is hard to read.
 - Check dark or light backgrounds, shadows, and anything that looks unfinished.

5. WORDING
 - List jargon the clinic staff would not understand, and inconsistent names for the same thing (for example "visit", "encounter" and "consultation" used for the same idea; "patient" and "client").
 - Check spelling and grammar.
 - Check messages are specific ("Enter a 10-digit mobile number") not vague ("Invalid input").

6. LANGUAGE (TAMIL)
 - List screens or words that stay in English after switching to Tamil. Note clinical terms that need a professional translator to confirm. Do not translate anything yourself.

7. SPEED AND FEEL
 - Note screens that feel slow, flicker, jump, or lose your place when you act (for example scroll position resetting after a click).

8. TABLET AND SMALL SCREENS
 - Summarise the results of the tablet and phone checks and which roles most need tablet support (nurse and doctor at the bedside).

For every issue give: ID (continue DH-numbers), screen, problem, why it matters to a clinic user, suggested correction, and severity. Mark pure preferences as "Idea". Write to review-output/07_design_and_wording.md. Do not change any file other than the review-output file.
```

---

### Prompt 9: Combine, remove duplicates and package

```
Now combine everything into one issue register that the product owner can read, comment on, and hand back.

Use all files in review-output/ (00 to 07).

STEP 1: Clean the findings
- Merge duplicates: if the same problem appears in several files, keep one entry and list all the places it was seen.
- Check each finding again where you can. If something is marked "READ ONLY" and can be quickly tested, test it now and update the label.
- Remove anything that is already listed as a known limitation in prototype/BUILD_NOTES.md, but list those separately under "Known limitations confirmed".
- Make sure no finding is vague. Each must say what, where, and why it matters.

STEP 2: Create the register
Create review-output/ISSUE_REGISTER.csv (opens in Excel) and review-output/ISSUE_REGISTER.md with these columns, in this order:
 ID | Area (module) | Screen or route | Role affected | Problem | Why it matters | Expected behaviour | Suggested correction | Severity | Evidence label (Tested / Read only / Not testable) | Source (which review file) | Related requirement or flow step | Effort guess (Small / Medium / Large) | Decision (leave EMPTY) | Reviewer comment (leave EMPTY)
Sort by severity (Critical, High, Medium, Low, Idea), then by area.

STEP 3: Write the summary
Create review-output/00_SUMMARY.md, at most two pages, in plain words, containing:
 1. Overall verdict in 5 lines: is the prototype ready to show to clinics, and what stops it?
 2. Count of findings by severity and by area.
 3. The 10 most important problems to fix first, each in one sentence.
 4. The 5 things that work best and should not be changed.
 5. Requirements coverage: how many covered, partial, not built, on hold.
 6. What was NOT tested and why (for example no backend, no real devices, AI on hold).
 7. Questions that need a product owner decision (conflicts between documents, unclear rules).
 8. A suggested order of correction in 3 batches: Batch 1 (Critical and High), Batch 2 (Medium), Batch 3 (Low and Ideas).

STEP 4: Package
Create review-output/README.txt that explains each file in one line.
Then tell me the exact PowerShell command to zip the review-output folder, and confirm the folder contains: 00_SUMMARY.md, ISSUE_REGISTER.csv, ISSUE_REGISTER.md, README.txt, and the numbered review files. Do not create the zip yourself if your tool cannot run commands; just give me the command.

Do not change any file outside review-output/. Do not fix anything. When done, say: "Review complete. Please add your decisions in ISSUE_REGISTER.csv."
```

---

## PART C: After the review

1. Open `ISSUE_REGISTER.csv` in Excel.
2. For each row, fill **Decision** with one of: **Fix**, **Don't fix**, **Discuss**. Add anything useful in **Reviewer comment**.
3. Zip the folder:

```powershell
Compress-Archive -Path "C:\Users\USER\DoctoHeal-Review\review-output" -DestinationPath "C:\Users\USER\DoctoHeal-Review\review-output.zip" -Force
```

4. Give the zip to the Claude session that built the prototype and say: **"Apply the review."** That session reads the register, fixes every row marked Fix (Critical and High first), re-runs its test, republishes to the same link, and lists what changed and what remains.

## PART D: Optional second round (after fixes)

Paste this to the reviewer after the prototype has been updated, using the new files:

```
The prototype has been updated. Re-test ONLY the findings marked Fix in review-output/ISSUE_REGISTER.csv. For each one, open the prototype, repeat the original steps, and write: Retested OK, Still broken, or New problem found (with details). Also run a quick check on three main flows (new client journey, one patient visit from registration to checkout, and the admin home) to confirm that nothing that worked before is now broken. Write the results to review-output/08_retest.md and update the Status column. Do not change any file other than writing in review-output/.
```
