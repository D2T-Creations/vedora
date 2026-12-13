# Data schema — Gita Reels

**Status:** Logical schema proposal; migrations not yet created.

## Principles
- Support multiple scriptures and languages from day one.
- Keep immutable canonical identifiers and unique chapter/verse ordering.
- Separate source text from translations and commentary.
- Record attribution, license and provenance for every content asset.
- User data is private and protected by Supabase RLS.

## Core entities

### scriptures
`id uuid PK`, `slug text UNIQUE`, `title text`, `description text`, `tradition text NULL`, `created_at timestamptz`.

### chapters
`id uuid PK`, `scripture_id uuid FK`, `chapter_number int`, `title_sanskrit text NULL`, `title_hindi text NULL`, `title_english text NULL`, `summary text NULL`, `UNIQUE(scripture_id, chapter_number)`.

### verses
`id uuid PK`, `chapter_id uuid FK`, `verse_number int`, `sanskrit_text text`, `transliteration text NULL`, `sequence_number int`, `UNIQUE(chapter_id, verse_number)`, `UNIQUE(chapter_id, sequence_number)`.

### verse_translations
`id uuid PK`, `verse_id uuid FK`, `language_code text`, `translation text`, `translator text NULL`, `source_id uuid FK`, `UNIQUE(verse_id, language_code, source_id)`.

### verse_word_meanings
`id uuid PK`, `verse_id uuid FK`, `language_code text`, `word_order int`, `sanskrit_word text`, `transliteration text NULL`, `meaning text`, `source_id uuid FK`.

### verse_commentaries
`id uuid PK`, `verse_id uuid FK`, `language_code text`, `commentary_type text` (summary/commentary/practical_application), `content text`, `author text NULL`, `source_id uuid FK`.

### content_sources
`id uuid PK`, `title text`, `author_or_translator text NULL`, `publisher text NULL`, `source_url text NULL`, `license_name text`, `license_url text NULL`, `attribution_text text`, `review_status text`, `reviewed_at timestamptz NULL`.

### media_assets
`id uuid PK`, `verse_id uuid FK NULL`, `asset_type text` (artwork/audio), `storage_path text`, `language_code text NULL`, `duration_ms int NULL`, `width int NULL`, `height int NULL`, `source_id uuid FK`, `created_at timestamptz`.

### topics / verse_topics
`topics(id, slug, title, language_code)` and `verse_topics(verse_id, topic_id)` with composite primary key.

### user_profiles
`id uuid PK references auth.users`, `display_name text NULL`, `preferred_language text`, `created_at timestamptz`.

### user_verse_states
`user_id uuid FK`, `verse_id uuid FK`, `is_liked bool`, `is_bookmarked bool`, `updated_at timestamptz`, composite PK `(user_id, verse_id)`.

### user_reading_progress
`user_id uuid FK`, `scripture_id uuid FK`, `last_verse_id uuid FK NULL`, `completed_verse_count int`, `updated_at timestamptz`, composite PK `(user_id, scripture_id)`.

### daily_verses
`id uuid PK`, `verse_id uuid FK`, `publish_date date`, `editorial_note text NULL`, `UNIQUE(publish_date)`.

### user_reflections (later)
`id uuid PK`, `user_id uuid FK`, `verse_id uuid FK`, `reflection text`, `created_at timestamptz`.

### ai_conversations / ai_messages (later)
Conversation ownership references `auth.users`; messages store role, content, timestamps and source verse references. Never treat model output as canonical scripture.

## Indexes
- `chapters(scripture_id, chapter_number)`
- `verses(chapter_id, verse_number)` and `verses(sequence_number)`
- `verse_translations(verse_id, language_code)`
- `user_verse_states(user_id, is_bookmarked)`
- `daily_verses(publish_date)`
- GIN/full-text indexes for approved translation/commentary search when implemented.

## RLS policy intent
- Public read for published scripture, translations, topics and approved media metadata.
- Only trusted service/admin role can create or update canonical content.
- Authenticated users can select/insert/update/delete only their own profile, verse states, progress, reflections and AI conversations.
- Never ship Supabase service-role credentials in the app.

## Seed and validation rules
- Bhagavad Gita has 18 chapters and 700 verses in the selected canonical edition.
- Validate chapter verse counts against the approved source dataset before import.
- Do not assume all editions/commentarial traditions have identical editorial conventions.
- Store content provenance and license before publishing each translation/audio asset.