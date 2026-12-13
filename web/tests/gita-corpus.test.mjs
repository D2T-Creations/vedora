// @ts-check
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

const corpusPath = fileURLToPath(
  new URL("../src/data/gita/corpus.json", import.meta.url),
);
const corpus = JSON.parse(await readFile(corpusPath, "utf8"));

const EXPECTED_CHAPTER_COUNTS = {
  1: 47, 2: 72, 3: 43, 4: 42, 5: 29, 6: 47, 7: 30, 8: 28, 9: 34,
  10: 42, 11: 55, 12: 20, 13: 34, 14: 27, 15: 20, 16: 24, 17: 28, 18: 78,
};

test("web corpus contains all 700 canonical verses", () => {
  assert.equal(corpus.verses.length, 700);
  assert.equal(corpus.counts.verses, 700);
});

test("web corpus contains all 18 chapters", () => {
  assert.equal(corpus.chapters.length, 18);
  assert.equal(corpus.counts.chapters, 18);
});

test("every verse ref matches chapter.verse and is unique", () => {
  const refs = corpus.verses.map(({ ref }) => ref);
  assert.equal(new Set(refs).size, refs.length);
  for (const verse of corpus.verses) {
    assert.equal(verse.ref, `${verse.chapter}.${verse.verse}`);
  }
});

test("every verse has non-empty Sanskrit, IAST, English and Hindi", () => {
  for (const verse of corpus.verses) {
    for (const field of ["sanskrit", "iast", "english", "hindi"]) {
      assert.equal(typeof verse[field], "string", `${verse.ref}: ${field} must be a string`);
      assert.ok(verse[field].trim().length > 0, `${verse.ref}: ${field} must not be empty`);
    }
    assert.ok(Array.isArray(verse.terms), `${verse.ref}: terms must be an array`);
    assert.ok(verse.url.startsWith("https://"), `${verse.ref}: url must be https`);
  }
});

test("chapter verse totals match EXPECTED_CHAPTER_COUNTS and corpus metadata", () => {
  for (const chapter of corpus.chapters) {
    const actual = corpus.verses.filter((v) => v.chapter === chapter.n).length;
    assert.equal(actual, EXPECTED_CHAPTER_COUNTS[chapter.n], `Chapter ${chapter.n} count`);
    assert.equal(actual, chapter.verses, `Chapter ${chapter.n} metadata count`);
  }
});

test("verses are in canonical chapter/verse order", () => {
  for (let i = 1; i < corpus.verses.length; i += 1) {
    const prev = corpus.verses[i - 1];
    const curr = corpus.verses[i];
    assert.ok(
      curr.chapter > prev.chapter ||
        (curr.chapter === prev.chapter && curr.verse > prev.verse),
      `${prev.ref} must come before ${curr.ref}`,
    );
  }
  assert.equal(corpus.verses[0].ref, "1.1");
  assert.equal(corpus.verses.at(-1).ref, "18.78");
});

test("glossary terms resolve and carry verse counts", () => {
  const slugs = new Set(corpus.terms.map((t) => t.slug));
  assert.equal(corpus.terms.length, 40);
  for (const verse of corpus.verses) {
    for (const slug of verse.terms) {
      assert.ok(slugs.has(slug), `${verse.ref}: unknown term slug ${slug}`);
    }
  }
  for (const term of corpus.terms) {
    const tagged = corpus.verses.filter((v) => v.terms.includes(term.slug)).length;
    assert.equal(tagged, term.verses, `Term ${term.slug} verse count`);
  }
});

test("corpus attribution metadata is present", () => {
  assert.ok(corpus.publisher.includes("Hansi Gita Bhawan"), "publisher attribution");
  assert.ok(corpus.url.startsWith("https://gitabhawan.org.in"), "source URL");
  assert.ok(corpus.name.includes("700 verses"), "corpus name");
});
