# Cross-grade teaching and learning-evidence completion plan

Prepared 2026-11-30 from current source and merged implementation history.

## Objective

Finish Grade 4 and Grade 5 Math as verified reference implementations, then apply the same teaching and evidence standard to Grades 1–3 and 6 and to Rainbow Math Academy. Preserve age-appropriate content and the existing learner, assessment, progress and parent reporting flows.

## Verified starting point

- Both grades have ten Math packages and five practice banks per package. Structural readiness and later pedagogical audits have different scopes.
- Grade 4 has a four-step guided-help implementation and question-level academic, task-demand and Genius opportunity mapping.
- Grade 5 has a visible Your Garvey Practice panel, optional learning moves and server-validated persistence of child selections.
- These different capabilities do not establish a measured completion percentage or final certification of either grade.
- Lessons 1–7 build ledger records remaining work on support attribution, delayed retrieval, subject-specific context and conceptual/procedural/transfer evidence. Lesson 8 remains the education bookmark.
- Existing audit documents are historical evidence. Current behavior must be checked before closing each acceptance row.

## Reference pages

Frontend origin is configured in server/index.js as https://garveyfrontend.onrender.com.

| Page | Route | Review purpose |
| --- | --- | --- |
| Grade 5 fraction addition/subtraction | /skill-world/G5M_FR_001 | Top Genius panel, fraction teaching, guided help and retry |
| Grade 5 patterns and expressions | /skill-world/G5M_OA_001 | Top Genius panel, learning moves and pattern feedback |
| Grade 4 fraction addition/subtraction | /skill-world/G4M_FR_002 | Four-step worked help and operand-accurate models |
| Grade 4 fraction equivalence | /skill-world/G4M_FR_001 | Comparison and equivalence help |
| Grade 5 fractions drill | /skill-world/G5M_FR_001/drill | Help, explicit answer reveal and all practice levels |

Live deployment and signed-in child readback remain unverified by this audit.

## Phase 1 — establish the current acceptance matrix

Create one row per Math package for all 20 Grade 4–5 packages. Record commit, checked modes and question families, pass/fail/blocker and evidence for each standard below. Inventory all grade manifests using the same columns before assigning relative completion percentages.

1. Discovery and continuity. Parent selects child, launches skill, resumes work and returns to the same dashboard.
2. Full mission. Story, lesson, watch, demo, practice, challenge, checkpoint, badge and profile function through normal entry points.
3. Instruction. Rule/formula, correct worked example, meaningful model and a check for understanding precede independent practice.
4. Help. Four individually understandable steps use a different example, match the question family, preserve current work and support narration.
5. Feedback. Wrong answers offer a useful cue and retry. Answer reveal requires an explicit choice and is recorded. Empty, equivalent, malformed and alternate valid responses behave correctly.
6. Models. Quantities, units and operations match the prompt. Touch/keyboard interaction changes meaningful mathematical state. Reset and question changes clear stale state. Pre-answer content is answer-safe.
7. Practice coverage. Four focused levels plus Mixed contain the expected real question counts and valid choices.
8. Evidence. Skill/task/content version, mode, attempt, outcome, hint/support, answer reveal and completion status remain traceable to the selected child. Guided work is distinguishable from independent work.
9. Genius and executive practice. Task mapping explains the opportunity and observable action. An invitation, selected move and demonstrated work retain distinct provenance. Labels in the top panel agree with the canonical mapping.
10. Parent reading. Saved observations appear in the existing parent report with support context and a relevant next step. Repeated saves, reload and child switching preserve correct attribution.
11. Learning over time. Conceptual, procedural and transfer tasks have defined roles. Delayed review records timing and prior evidence linkage.
12. Delivery. Relevant automated checks pass, deployment commit is confirmed and mobile visual checks are recorded.

## Phase 2 — finish two complete reference skills

Start with G5M_FR_001 and G4M_FR_002. For each, follow one unsupported answer, one hinted answer, a retry, an explicit answer reveal, an incomplete session, a resumed session and a second child through storage and parent readback.

Close actual defects found in this path before marking the skill accepted. Use focused regressions for scoring, support attribution and persistence failures. Reuse the shared Skill World renderer, canonical mappings and existing progress/evidence services.

## Phase 3 — complete both Math grades

Apply the reference acceptance matrix to the remaining 18 packages by question family. Prioritize shared defects that affect several packages, then package-specific mathematical errors. Review every bank including Mixed. Report accepted packages out of 20, with separate teaching, evidence and live-verification counts.

Do not copy Grade 5-only activation bindings to other grades until the corresponding server validation and canonical task mappings support them.

## Phase 4 — extend the standard

1. Grade 2 and Rainbow Math Academy, serving the immediate learner need.
2. Grades 1 and 3.
3. Grade 6.
4. Apply the same acceptance columns to English, preserving separate decoding, fluency, comprehension and writing skills.

Publish a per-grade matrix showing implemented, tested and live-verified capabilities. Percentages use this explicit denominator.

## Release sequence

For each bounded change, review code and existing callers, fix defects, run relevant checks, open or update the PR, review and merge under the user's standing Next authorization, confirm deployment and provide exact live verification links. Record remaining mobile or authenticated readback checks plainly.

## Sources

- docs/GRADE_4_MATH_STANDARD_AUDIT_2026-10-26.md
- docs/grade4-guided-math-hints-implementation.md
- docs/grade5-interactive-math-coverage-audit-20261019.md
- learning-science/BUILD_LEDGER_LESSONS_01_07.md
- public/gamehub/skill-world/index.html
- public/gamehub/skill-world/engine/genius-activation.js
- youth-development/content/grade4QuestionGeniusMap.js
- youth-development/content/grade5GeniusLearningLanes.js
- server/geniusEvidenceSummaryService.js
- PRs 906, 917, 918, 930, 931, 932 and 941

## Six-stage SDLC execution record

### 1. Planning
Reference scope is Grade 4 Math and Grade 5 Math, 20 packages. Start with G4M_FR_002 and G5M_FR_001, then the other 18. Package acceptance requires teaching, saved evidence and parent readback. Inventory the other grades before ranking relative completeness.

### 2. Requirements
| ID | Learner or caregiver outcome | Acceptance evidence |
| --- | --- | --- |
| R1 | Child resumes the selected skill under the correct profile | Reload and child-switch checks |
| R2 | Help teaches a different worked example while preserving current work | Mission and drill interaction |
| R3 | A wrong answer permits a meaningful retry | Wrong then corrected answer in both modes |
| R4 | A parent can distinguish supported success and independent success | Per-task support evidence and parent readback |
| R5 | Answer reveal is explicit and saved | Reveal then reload before another interaction |
| R6 | Models express the prompt accurately and can be operated accessibly | Mathematical recomputation and touch/keyboard check |
| R7 | Genius invitations, child choices and observed actions are traceable | Mapping-to-storage-to-report comparison |
| R8 | Retention and transfer have identified tasks and timing | Delayed observation linked to prior practice |

### 3. Design
Keep the existing SkillPackage, shared renderer, progress service, evidence store and selected-child parent dashboard. Trace task identity, support, mode, outcome and content version through each boundary. Maintain a single authoritative mapping for each meaning. A help count at mission level alone cannot answer whether one specific correct response used help.

### 4. Development
First source-confirmed defect: mission Help, drill Help and mission Show Answer update browser state without calling the existing progress save. Other submission handlers already call that save. Fix these three event paths first so closing the page immediately after these actions does not depend on a later answer to trigger a write.

Subsequent work must check mission retry behavior, per-task help attribution, historical snapshots and parent projection before claiming R3–R5 complete.

### 5. Testing
For the first persistence fix, execute the actual three handlers with mocked renderer and progress transport and confirm each triggers one save with the changed state. Check normal answer submission still saves once. Check inline script syntax. This is a targeted regression check; authenticated database readback remains a separate acceptance result.

For each reference skill, execute the twelve acceptance columns above, linking each result to a requirement. Report automated, deployed and user-verified results separately.

### 6. Deployment and maintenance
Review and merge the planning document, then review, fix and merge bounded implementation changes after their relevant checks pass. Confirm CI and deployment status through available integrations. When a service or authenticated session is unavailable, record the precise unverified acceptance item and continue independent work. Use the same change ledger for follow-up defects and rollout to the remaining grades.

### Current evidence
Planning and requirements are documented. Source inspection identified the three missing progress-save calls. Runtime regression checks, production deployment and child-specific parent readback for that fix are pending.
