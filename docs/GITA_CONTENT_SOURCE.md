# Bhagavad Gita content source

## Canonical bundled corpus

The initial app corpus is copied from the existing GitaLock project dataset:

- App file: `app/src/data/gita/corpus.json`
- Original file: `~/Tushar/lock-screen/hindu/app/assets/data/gita_corpus.json`
- Publisher/source: Hansi Gita Bhawan Trust
- Source and terms: https://gitabhawan.org.in/gita/research
- Corpus snapshot generated: 2026-09-17
- Copied into this repository: 2026-12-14
- SHA-256: `d95a8a26af966374a637c86c22849cb0335702a5158357f01e9b4aa7f4a01183`

The snapshot contains 18 chapters and 700 uniquely referenced verses. Each verse includes Sanskrit Devanagari, IAST transliteration, Hindi and English translations, speaker, topic terms, and a source URL.

## Attribution and rights review — 2026-12-14

The Trust's research page states that:

- The Sanskrit text is public domain. The Trust says it transcribed the text from published editions and cross-checked it against other editions.
- The English and Hindi translations are the Trust's own copyrighted work.
- The translations may be quoted, taught from, and built on freely when attributed to **Hansi Gita Bhawan Trust** with a link to the research page.

This wording supports using the attributed translations as part of this learning app. However, the page does not identify an OSI-style open-source licence or expressly spell out blanket permission for republishing the complete raw translation dataset, sublicensing it, or distributing it as a standalone corpus. Do not describe the corpus as CC-licensed, public domain in its entirety, or unrestricted. Obtain written confirmation from the Trust before offering corpus downloads, sublicensing the translations, or relying on broader commercial redistribution rights.

Preserve attribution in the app and any content export. Re-check the Trust's terms before release and whenever the corpus changes. This is a source-terms review, not legal advice.

Required attribution:

> Hansi Gita Bhawan Trust, *The Bhagavad Gita: 700 verses, Sanskrit with English and Hindi translation*. https://gitabhawan.org.in/gita/research

Audio, commentary, fonts, and artwork require separate source and rights records. Keep a copy of the source terms and any written permission received from the Trust with release records.

### Release gates

- [x] Record publisher, source URL, corpus snapshot date and checksum.
- [x] Show publisher and source attribution on individual verse screens.
- [ ] Confirm with the Trust whether bundling all translations in a downloadable/commercial app is covered by its permission, and whether any additional notice is required.
- [ ] Do not provide standalone corpus exports until redistribution terms are confirmed in writing.
- [ ] Recheck rights for every non-scripture asset before release.

## Data rules

- Treat `ref` (`chapter.verse`) as the stable verse identifier.
- Preserve source text exactly; edits or alternate translations must be stored as separately attributed editions.
- Do not mix verse numbering from other editions without an explicit mapping.
- Keep editorial topic tags separate from scripture text; tags are not an official theological classification.
- Do not present generated explanations as scripture or as a published translation.

## Validation baseline

- 700 verses, 18 chapters, 700 unique references.
- All records contain reference, chapter, verse, speaker, Sanskrit, IAST, English, Hindi, terms, and source URL.
- Verse records are ordered by chapter and verse.

Run the app typecheck after changing the corpus or its TypeScript model. Add a dedicated corpus validation test before content updates become routine.