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

## Attribution and rights

The source research page states that the Sanskrit text is public domain and that the Trust's Hindi and English translations may be quoted, taught from, and built on with credit to **Hansi Gita Bhawan Trust** and a link to its research page. Preserve this attribution in the app and any redistributed content export. Re-check the source terms before release or material changes to the corpus.

Required attribution:

> Hansi Gita Bhawan Trust, *The Bhagavad Gita: 700 verses, Sanskrit with English and Hindi translation*. https://gitabhawan.org.in/gita/research

This permission note records the source's stated terms; it is not a legal opinion. Verify all content and redistribution rights before commercial publication. Audio, commentary, fonts, and artwork require separate source and rights records.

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