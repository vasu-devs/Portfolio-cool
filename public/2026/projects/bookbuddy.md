# BookBuddy

Private reading journal and EPUB library

Tools · Source on file · 2026

## What it is

BookBuddy is a private reading journal for iPhone that is organised around the book: a shelf of what you are reading, your page progress, and notes filed under the book they came from. It is one Expo and React Native app, and the same code runs in a browser as a preview.

Everything is kept on the device. There is no account, no sync and no social feed. The README calls it an early working prototype, not an App Store release.

## What it does

- **A shelf for physical books.** Add a book by hand with a status (Want to read, Reading or Finished), a rating, the edition's page count and named collections. The shelf can be searched, sorted by title and shown as a grid or a list.
- **Catalogue search with covers.** A search of Open Library returns up to twelve records with cover images. Matching a hand-made book to a catalogue record keeps its journal and progress. Catalogue records carry no ebook text.
- **Quick page logging.** A progress sheet records the page you reached against the edition's total, with shortcut buttons.
- **A journal with four kinds of entry.** Reflection, Lesson, Quotation and Another reading. Entries can be edited and deleted after a confirmation, an unfinished draft survives closing the editor, and the whole journal exports as Markdown.
- **EPUB and text import on the device.** Import up to ten DRM-free EPUB or TXT files at once, or paste text. The EPUB's metadata and reading order are parsed locally, scripts and markup are removed, and encrypted books are refused. Limits: 10 MB per file, 1 million characters per book and 2 million per library.
- **A reader.** Imported text opens in a reader with adjustable type size and a saved position, with a direct way into a journal entry for the page you are on.
- **A reading profile from real counts.** A name, a short biography and a yearly goal, with totals counted from saved records. A book with no known finish date is not counted as finished this year.
- **Optional passage explanations.** A development-only server can send the current page, the pages before it and a question to Gemini. It rejects any answer whose quoted evidence does not appear in the text that was sent. No provider key was configured, so this path has never returned a real answer.

## How it is used

It runs from source with Node 22, as a browser preview or through Expo on a phone:

```
npm ci
npm run web        # browser preview
npm start          # Expo, for a phone on the same network
npm run typecheck
npm test
```

`node scripts/preview.mjs` serves an exported build on port 8082 of the local machine and stops by itself after one hour. `npm run api` starts the optional explanation server, which listens only on the loopback address.

## Under the hood

The domain logic lives in small plain modules that are tested without the app. The interface is a set of screens over a single state object saved on the device.

- App: Expo SDK 54, React Native 0.81 and TypeScript; `App.tsx` holds the shell, navigation and state, with the screens in `src/screens/`
- Storage: AsyncStorage holding one JSON state; `safeState` and `journalState` carry older saved libraries forward
- EPUB import: `src/lib/epub.mjs`: fflate unzips and @xmldom/xmldom parses; it refuses XML entity declarations, paths that leave the archive, more than 2,000 files and markup nested deeper than 100 levels
- Catalogue: `src/lib/book-search.mjs` calls the Open Library search API and its cover service
- Journal: `src/lib/journal.mjs`: shelf records, entry saving, yearly totals and the Markdown export
- Explanation server: `server/index.mjs`: Node's http module on port 8787, an origin allow-list, 15 requests a minute and two at a time; `server/assistant.mjs` builds the prompt with a JSON schema and checks the quoted evidence
- Demo recording: an EAS build profile compiles a simulator build on a cloud Mac, and a build hook, `scripts/record-ios-demo.mjs`, records a timed tour with `simctl io recordVideo` using sample data that never touches normal storage
- Tests: five files and 24 tests on Node's built-in runner: import, EPUB parsing, journal, catalogue, demo isolation and the local server

## Recorded

- 42.6 s: native walkthrough recorded on an iPhone 16 Pro simulator running iOS 26.0
- 8: screens captured during that recording
- 2,648: modules in the exported iOS bundle, a 4.43 MB Hermes file

From the project's validation notes and recording report of 22 September 2026. The recording is a scripted tour with sample data, not a person using the app.

## Where it stands

One commit, dated 22 September 2026, in a private repository. A simulator build compiled with Xcode 26.0 on a cloud Mac and produced the recorded walkthrough; an earlier recording was rejected because a system dialog covered every scene. There is no signed device build, no TestFlight build and no App Store release.

The project's notes list what was never checked: a physical iPhone, the native file picker, VoiceOver, and a real answer from the AI provider. Imports are text only, so EPUB images and layout are lost, and PDF and DRM-protected books are not supported. The app does not encrypt its own storage, and the Markdown export is a copy of the journal, not a full backup of the library.

## Availability

The source is not public.
