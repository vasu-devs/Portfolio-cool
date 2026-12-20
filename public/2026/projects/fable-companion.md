# Fable Companion

A floating 3D companion for ChatGPT

Creative · Source on file · 2026

## What it is

Fable Companion is a Chrome extension that puts a floating 3D avatar in the corner of chatgpt.com and makes it react to each reply. It breathes and blinks while idle, moves its mouth while a reply streams in, and then plays one of nine emotions that the model itself picked for that reply.

It works by adding a short instruction to each message you send, asking the model to end its reply with a tag such as `[emotion: curious]`. The extension reads the tag, removes it from the page and drives the avatar with it.

## What it does

- **Nine emotions chosen by the model.** happy, excited, thinking, curious, surprised, confused, apologetic, sad and neutral. Each maps to VRM expression weights and a head pose, with a mood badge on the widget.
- **Hides its own plumbing.** The instruction is stripped from your message bubble and the tag from the reply, so the conversation on screen reads normally. Both stay in the real conversation history on OpenAI's side.
- **Presenter mode.** When a reply has code blocks, lists, headings or quotes, the avatar walks to each one in turn, outlines it, shows a speech bubble with a short remark and walks home. The steps come from a second hidden line the model appends, at most five per reply.
- **A fallback when the model forgets.** If no script line arrives, the extension picks up to three sections from the reply itself and uses stock remarks.
- **A widget you can move.** Drag it, resize it or collapse it to a small circle. Position, size and collapsed state are saved in Chrome's synced storage and restored on the next page load.
- **Three switches.** The popup turns the whole extension, the prompt instruction and presenter mode on or off separately. During a presentation, clicking the avatar skips to the next step and Esc stops it.

## How it is used

The README's only install route is building it and loading it unpacked in Chrome's developer mode.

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

A Manifest V3 content script does everything; there is no background worker and no server. The only permission is `storage`, and the script runs only on chatgpt.com.

- Composer hook: `src/content/composer.ts` listens for Enter and send-button clicks in the capture phase and appends the instruction once, skipping IME composition
- Reply observer: `src/content/observer.ts` uses a MutationObserver to detect a new assistant message, find the tags near the end of the text and treat 1.5 seconds without changes as the end of the stream
- Tag parsers: `tag.ts` and `script-tag.ts`; a script line with any malformed step is ignored as a whole but still removed from view
- Avatar: Three.js with `@pixiv/three-vrm`, rendering the VRM model with expressions, blinking and a talking loop
- Widget: a Shadow DOM host with pointer-capture dragging, clamped to the viewport
- Selectors: every ChatGPT DOM selector sits in `src/content/selectors.ts`, so a site redesign means editing one file
- Build and tests: esbuild; eleven vitest unit files on jsdom and a Playwright spec that drives a mock chat page

## Where it stands

Version 0.1.0, built in June 2026 in 51 commits that start with a design spec and an implementation plan for each of the two features. The repository is private. The bundled avatar is a sample model from the three-vrm project, copyright pixiv Inc., under the MIT licence.

It depends on ChatGPT's page structure, which the selectors file records as checked in June 2026; a redesign can stop the instruction or the tag detection without any error. The automated end-to-end test runs against a mock page, and the live site is covered by a manual checklist in the README. The unpacked extension is about 12 MB by the README's figure, because the model is bundled. Support for other chat sites, voice and custom models is listed as a roadmap and is not built.

## Availability

The source is not public.
