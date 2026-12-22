# Fable Companion

Let ChatGPT choose a 3D avatar’s expression and guide it through a reply

Creative · Source on file · 2026

## What it is

Fable Companion adds a 3D avatar to ChatGPT and asks the model to choose the expression it wears after each reply. The Chrome extension appends an instruction to your message requesting a tag such as `[emotion: curious]`.

The avatar blinks and breathes while waiting, moves its mouth as words arrive and reacts when the reply ends. The instruction and tag disappear from view.

## What it does

- **Read the mood.** Nine moods combine VRM expression weights, a head pose and a badge. They range from excited and curious to confused, apologetic and sad.
- **Follow a presentation.** A second hidden line directs up to five stops per reply. The avatar walks to code blocks, lists, headings or quotes, outlines each section, comments in a bubble and walks home.
- **Fill in missing directions.** Without a script the extension picks up to three sections and uses stock remarks.
- **Move the widget.** Drag, resize or collapse it to a circle. Chrome syncs those choices and restores them on reload.
- **Control playback.** Click the avatar to advance or press Esc to stop. The popup switches the extension, instruction and presenter mode independently.

## How it is used

The only install route is to build the extension and load it unpacked in Chrome.

```
npm install
npm run build        # bundles to dist/ with esbuild
npm test             # unit tests (vitest)
npm run test:e2e     # Playwright against a mock page
```

1. Open `chrome://extensions` and turn on Developer mode.
2. Choose Load unpacked and select the `dist/` folder.
3. Open chatgpt.com. The avatar appears in the bottom-right corner.

## Under the hood

A Manifest V3 content script runs only on chatgpt.com with `storage` permission. It needs no background worker or server.

- Composer: `src/content/composer.ts` catches Enter and send clicks before submission, skips IME composition and adds the instruction once.
- Stream: A MutationObserver in `src/content/observer.ts` checks the tail of the reply for tags. After 1.5 seconds without changes it treats the stream as complete.
- Parsing: `tag.ts` and `script-tag.ts` hide the tags. A malformed step invalidates the entire script.
- Avatar: Three.js and `@pixiv/three-vrm` render expressions, blinking and speech.
- Widget: A Shadow DOM host captures the pointer and keeps dragging within the viewport.
- Selectors: `src/content/selectors.ts` centralises ChatGPT selectors.
- Checks: Eleven vitest unit files use jsdom. Playwright drives a mock chat.

## Where it stands

Private version 0.1.0, 51 commits in June 2026. The bundled three-vrm sample model is copyright pixiv Inc., licensed under MIT. Estimated unpacked size is about 12 MB.

OpenAI’s conversation history retains both the instruction and tags. Selectors checked in June 2026 can silently break after a redesign. Live checks are manual only. Other chat sites, voice and custom models remain plans.

## Availability

The source is not public.
