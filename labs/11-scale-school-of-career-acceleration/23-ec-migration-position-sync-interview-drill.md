# SCALE — Employee Central Migration: Effective-Dated Manager and Position Sync Validation

**Track:** School of Career Acceleration (SCALE)  
**Target Role:** IBM Package Consultant — SAP SuccessFactors Core HR  
**Practice format:** STAR + technical follow-up probes, 30–60 seconds  
**Case type:** Illustrative interview simulation — not verified personal project history  
**Date:** 27 November 2026

> **Evidence integrity:** Adapt this scenario to an actual project and do not claim unverified production results. Configuration, import sequencing, validation facilities, and Position-to-Job Information sync behavior must be checked against the specific tenant.

## Interview scenario

**Interviewer:** Tell me about a time Employee Central data migration ran into trouble. What went wrong, and how did you fix it before go-live?

### STAR — one line each

- **Situation:** During an Employee Central migration, Job Information history contained conflicting supervisor assignments, effective-dating errors, and inconsistent position references.
- **Task:** My responsibility was to identify the actual source of the reporting-line mismatch, correct the migration payload, and demonstrate historical and current data integrity before cutover.
- **Action:** I reconciled effective-dated Job Information against position hierarchy and manager employment history, corrected the approved source records and key/date sequencing, reloaded dependencies in the correct order, and performed repeatable post-load checks.
- **Result:** The intended result was a reconciled dataset and documented business acceptance before go-live; report actual numbers and outcomes only where evidenced.

## Technical probe 1 — What was the specific fix?

**Interviewer:** When managers overlapped in Job Information, what did you check in the position hierarchy and effective-dated records, and how did you correct the data before reloading?

### 30-second answer

> I identified a temporal mismatch between the manager assignment in Job Information and the employee’s effective-dated position hierarchy. I compared the employee’s position, parent position, parent-position incumbent, and supervisor ID **as of each relevant effective date**, including same-day sequence numbers. I corrected invalid duplicate business keys and the approved supervisor relationships, confirmed the manager employment records were valid for those dates, and reloaded the corrected dataset in dependency order. Finally, I checked the position synchronization rules so that the correct history would not be overwritten.

### What to inspect

| Layer | Key checks | Expected evidence |
| --- | --- | --- |
| Job Information | Employee/user key, effective start date, sequence number, position, supervisor, department, event reason | Unique technical keys; approved historical change sequence; expected values as-of the target date |
| Position records | Position external code, effective-dated parent position, position status, incumbency, department and job classification | Correct parent-child relationship and valid effective-dated position values |
| Reporting line | Expected manager, relevant parent position's incumbent, manager employment/user identifiers, manager effective dates | Resolves the intended supervisor on each sampled as-of date |
| Sync configuration | Position-to-Job Information field mappings, relevant sync triggers/rules, overwrite behavior, exceptions | Expected mapped fields synchronize for the tested transaction |
| Load dependencies | Foundation data, positions, persons/employments, and dependent Job Information payloads | Required referenced objects/records are available before dependent loads |

**Important distinction:** An overlapping *business* period or different supervisor in an adjacent effective-dated row is not automatically a technical duplicate. Multiple Job Information rows on one effective date can be legitimate when their sequence numbers differ. Do not delete valid history simply because a date repeats.

## Technical probe 2 — How did you verify the corrected load?

**Interviewer:** After the reload, how did you confirm Position-to-Job Information sync was correct, and ensure no other effective-dated records retained duplicate dates?

### 30-second answer

> After reloading, I reconciled effective-dated Position and Job Information records for position code, department, job classification, and supervisor as of each relevant date. I then performed a controlled position change to confirm the configured sync updated only the intended Job Information fields. Finally, I exported the Job Information history through an approved reporting or API method and checked **User ID + Effective Start Date + Sequence Number** for duplicate keys, while reviewing adjacent effective-dated intervals and unexpected same-day changes. I tested historical, current, and future-dated cases and obtained evidence-based reconciliation sign-off.

### Practical validation protocol

1. **Confirm import outcome:** Inspect import job results and error logs, but do not treat a successful job status as proof of correct business data.
2. **Reconcile as-of values:** Compare position and Job Information attributes for the same employee and the same effective date, not merely the latest record. Identify expected exceptions explicitly.
3. **Validate hierarchy:** Check effective-dated parent position and incumbent, and confirm the supervisor maintained in Job Information matches the agreed business rule. A vacant or shared parent position requires separate business treatment.
4. **Verify sync behavior:** In a non-production or approved controlled environment, change a mapped position field and verify the resultant Job Information record, effective date, and untouched fields. Confirm the rule does not unintentionally replace valid history.
5. **Check technical uniqueness:** Group exported Job Information rows by the configured technical key, including employee identifier, effective start date, and sequence number; investigate groups with count > 1. Account for entity-specific keys and tenant configuration.
6. **Check temporal integrity:** Sort records per employee by effective date and sequence, detect unexpected sequencing, gaps/overlaps where applicable to the export/model, invalid manager/position references, and unauthorized retroactive modifications.
7. **Check scenarios:** Sample a retroactive correction, same-day multiple changes, current-dated transfer, future-dated transfer, and an employee with a subsequent promotion or transfer.
8. **Close with evidence:** Preserve pre-/post-load counts, exception register, cross-object mismatch report, sample history screenshots or authorized extracts, defects resolved, and HR/data-owner approval.

### Illustrative anomaly checks (pseudocode)

```sql
-- The physical export may not have this schema. Normalize the export first.
SELECT user_id, effective_start_date, sequence_number, COUNT(*) AS row_count
FROM job_information_export
GROUP BY user_id, effective_start_date, sequence_number
HAVING COUNT(*) > 1;
```

**Do not flag every repeated effective start date as a defect.** Same-day rows with distinct sequence numbers may be valid. In addition to duplicates, compare chronologically ordered rows for unexpected supervisor transitions, invalid referenced positions, and sync mismatches using a consistent as-of date.

## Interviewer challenge — How do you know sync caused or fixed the issue?

> I would not assume that the position hierarchy itself caused the defect. I would distinguish three hypotheses: **(1)** the source migration file contained the wrong supervisor/date/sequence, **(2)** an effective-dated position or parent-incumbent reference was wrong, or **(3)** a configured position-sync rule overwrote a valid Job Information value. I would compare the source payload, post-import Job Information history, position history, and sync configuration; then reproduce one controlled transaction. Only after proving the specific layer would I change the data or configuration.

## Strong closing line

**“A green import status proves technical processing; an as-of reconciliation plus controlled sync testing proves business correctness and historical integrity.”**

## Practice rubric

| Dimension | Strong answer demonstrates |
| --- | --- |
| Root cause | Separates bad source data, invalid reference data, and sync overwrite |
| Effective dating | Considers as-of date, same-day sequence, and successive historical/future rows |
| Position management | Traces position → parent position → incumbent → supervisor |
| Reload safety | Honors dependencies and avoids indiscriminate deletion of history |
| Validation | Uses controlled sync test, full-history duplicate checks, and reconciliation evidence |
| Interview integrity | Does not invent deployment outcomes or defect counts |

## Related SCALE guides

- [11 — Data Migration & Imports](11-data-migration-imports.md)
- [12 — Data Quality & Reconciliation](12-data-quality-reconciliation.md)
- [08 — Position Management & Organizational Structure](08-position-management-organizational-structure.md)
- [13 — Core HR Effective Dating & Transaction Integrity](13-core-hr-effective-dating-event-reasons-transaction-integrity.md)
