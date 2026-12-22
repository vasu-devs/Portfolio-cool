# BookBuddy

Keep page notes for physical books and imported text in an iPhone journal

Tools · Source on file · 2026

## What it is

BookBuddy is an iPhone reading journal that keeps your notes with the book and page they came from. Add a physical book by hand, then match it to a catalogue record later without losing your notes or your place.

## What it does

- **Build a shelf.** Set a reading status, rating, edition length and collections. Search or sort by title in a list or grid.
- **Find a cover.** Open Library returns up to twelve matches with covers, without ebook text.
- **Log progress.** Use shortcuts to record the page you reached against the edition’s page count.
- **Write an entry.** Pick Reflection, Lesson, Quotation or Another reading. Drafts survive closing the editor. Edit entries, confirm deletions or export the journal as Markdown.
- **Bring your own text.** Paste text or import up to ten DRM-free EPUB or TXT files at once. The phone reads EPUB metadata and reading order, stripping scripts and markup.
- **Read and annotate.** Adjust the type size, resume at your saved position or start an entry from the current page.
- **Track a yearly goal.** Only books with a known finish date in that year count towards the goal.
- **Ask about a passage.** An optional development server can send Gemini a question and up to 16,000 characters through the current page. It rejects answers that quote text outside the excerpt.

## How it is used

Use Node 22 for the browser preview or Expo on a phone.

```
npm ci
npm run web        # browser preview
npm start          # Expo, for a phone on the same network
npm run typecheck
npm test
```

`node scripts/preview.mjs` serves an exported build locally on port 8082 for one hour. `npm run api` starts the explanation server on loopback only.

## Under the hood

The screens share a single state object on the device. The journal and import logic can run independently of the interface.

- App: Expo SDK 54, React Native 0.81 and TypeScript. `App.tsx` manages navigation and state.
- Storage: AsyncStorage holds JSON. `safeState` and `journalState` migrate older libraries.
- EPUB: `src/lib/epub.mjs` uses fflate and @xmldom/xmldom. It rejects XML entity declarations, paths outside the archive, over 2,000 files or nesting beyond 100 levels.
- Catalogue: `src/lib/book-search.mjs` requests records and covers from Open Library.
- Journal: `src/lib/journal.mjs` handles entries, totals and export.
- Explanations: `server/index.mjs` checks origins on port 8787 and allows 15 requests a minute, two at a time. `server/assistant.mjs` checks quotations.
- Recording: An EAS build hook runs `simctl io recordVideo` with sample data isolated from normal storage.
- Tests: 24 Node tests cover imports, EPUB parsing, journal, catalogue, demo isolation and server.

## Recorded

- 42.6 s: native walkthrough recorded on an iPhone 16 Pro simulator running iOS 26.0
- 8: screens captured during that recording
- 2,648: modules in the exported iOS bundle, a 4.43 MB Hermes file

A scripted simulator tour on 22 September 2026 used sample data. No person operated the app.

## Where it stands

Early private prototype with one commit on 22 September 2026. A system dialog obscured every scene in the first recording. A later Xcode 26.0 simulator build on a cloud Mac produced the walkthrough. No signed device build, TestFlight build or App Store release. A physical iPhone, native file picker and VoiceOver remain untested. No provider key was configured, so Gemini has never returned a real answer.

Text only, with no EPUB images or layout, PDF, encrypted or DRM-protected books. Limits are 10 MB per file, 1 million characters per book and 2 million per library. No account, sync, social feed or app-level encryption. Markdown preserves only the journal.

## Availability

The source is not public.
