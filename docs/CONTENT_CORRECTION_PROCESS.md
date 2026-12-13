# Content correction process

Vedora treats scripture text and translations as sourced editorial content. Corrections must be traceable and reviewed before release.

## What can be reported

- Sanskrit text, verse reference, or chapter ordering appears incorrect.
- IAST transliteration has a spelling or diacritic issue.
- English or Hindi meaning appears incomplete, mismatched, or incorrectly attributed.
- Source attribution or provenance is missing or inaccurate.
- A verse is duplicated, missing, or attached to the wrong reference.

## Required report details

Every report should include:

1. Exact verse reference (`chapter.verse`).
2. Field needing correction: Sanskrit, IAST, English, Hindi, reference, or attribution.
3. Current text and proposed correction.
4. A verifiable source citation, edition, page, or stable URL.
5. Explanation of the discrepancy.

Do not include personal, account, or other sensitive information in a report.

## Review workflow

1. **Triage:** Confirm the report identifies a specific verse and field. Mark incomplete reports as needing information.
2. **Verify:** Compare the claim against the documented source edition and at least one reliable reference where appropriate. Do not accept an unsourced change solely because it is more familiar.
3. **Rights check:** Confirm the proposed replacement can legally be used. A correction does not grant permission to reproduce a third-party translation or commentary.
4. **Review:** Have a second reviewer check material Sanskrit, transliteration, or translation changes before release.
5. **Test:** Update corpus validation or regression tests. Confirm verse references, chapter totals, ordering, and required fields remain valid.
6. **Document:** Record the affected reference, field, source, reviewer, date, and reason in the change or release notes. Avoid publishing reporter personal details.
7. **Release:** Include the correction in a versioned app/content release. Do not silently rewrite historical source attribution.

## Editorial safeguards

- Preserve the original source and attribution trail.
- Keep Sanskrit, transliteration, and translation changes separate where possible.
- Do not present an editorial interpretation as a literal translation.
- If reliable sources disagree, document the variant rather than silently choosing one.
- If rights are unclear, do not ship the proposed replacement until permission is confirmed.
- For urgent harmful or materially misleading content, temporarily hide the affected entry while review is underway.

## Current limitation

This document defines the internal workflow only. Vedora does not yet expose a public correction-reporting form or promise a response time. Add a public reporting channel before inviting user submissions.