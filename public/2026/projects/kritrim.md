# Kritrim

Get a transcript of a Telegram voice note in the same chat

Learning · Prototype · 2026

## What it is

Kritrim is a Telegram bot prototype designed to reply to a voice note with its transcript. Text messages skip transcription and come straight back as an echo.

## What a message triggers

1. Send text to trigger an echo.
2. Send a voice note to trigger a download from Telegram and transcription by Sarvam AI. The reply starts with “You said”.

## Under the hood

The first FastAPI webhook handled WhatsApp. The switch to Telegram came before voice downloads and transcription.

- App: `GET /` answers “Kritrim is alive”.
- Webhook: `POST /webhook` separates voice updates from text.
- Telegram: httpx handles `getFile`, the audio download and `sendMessage`.
- Transcription: The `sarvamai` SDK calls `saaras:v3` in transcribe mode.
- Settings: pydantic-settings loads Telegram and Sarvam credentials.

Languages in the public source · Python

## What changed

- [2026-03-04 · FastAPI foundation](https://github.com/vasu-devs/Kritrim/commit/13bdc1130db5cb4fedc444d1288612656ff90a64)
- [2026-03-04 · Telegram webhook](https://github.com/vasu-devs/Kritrim/commit/69c18f3650de0a98d3a08b91aea9d5eb2553813f)
- [2026-03-04 · Voice downloads](https://github.com/vasu-devs/Kritrim/commit/89121304c4894d59e1cf078415210214bf181477)
- [2026-03-04 · Transcription service](https://github.com/vasu-devs/Kritrim/commit/1fd37cf56bf8976c64740fa2af090b6a0a7a4010)

## Where it stands

Six commits on 4 March 2026. No bot connection guide, automated tests or recorded end-to-end exchange.

## Source

- [Source · Kritrim · MIT](https://github.com/vasu-devs/Kritrim)
- [Reviewed revision · 668a2bf8](https://github.com/vasu-devs/Kritrim/commit/668a2bf83e6d3b3893b7ada4294d6484400d5c1f)
