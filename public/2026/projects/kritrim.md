# Kritrim

A Telegram voice transcription prototype

Learning · Prototype · 2026

## What it is

Kritrim is the start of a Telegram bot, written as a FastAPI service. It receives Telegram updates on a webhook. When someone sends a voice message it downloads the audio, has Sarvam AI's speech-to-text transcribe it and replies “You said:” followed by the transcript. A text message is echoed back the same way.

That is all it does so far. The repository has no README, and its `agents`, `models`, `utils` and `tests` packages hold only empty `__init__.py` files.

## Under the hood

By its commit titles, six commits on 4 March 2026 built it in this order: a FastAPI skeleton with a WhatsApp webhook, a switch from WhatsApp to Telegram, voice download, then transcription.

- App: `app/main.py`: FastAPI; `GET /` answers “Kritrim is alive”
- Webhook: `app/api/webhook.py`: `POST /webhook` reads the Telegram update and branches on voice or text
- Telegram: `app/services/telegram.py`: httpx calls to the Bot API's `getFile` and `sendMessage`, plus the file download
- Transcription: `app/services/sarvam.py`: the `sarvamai` SDK with model `saaras:v3` in transcribe mode
- Settings: `app/config.py`: pydantic-settings reads `telegram_bot_token` and `sarvam_api_key` from the environment or a `.env` file

Languages in the public source · Python

## What changed

- [2026-03-04 · FastAPI foundation](https://github.com/vasu-devs/Kritrim/commit/13bdc1130db5cb4fedc444d1288612656ff90a64)
- [2026-03-04 · Telegram webhook](https://github.com/vasu-devs/Kritrim/commit/69c18f3650de0a98d3a08b91aea9d5eb2553813f)
- [2026-03-04 · Voice downloads](https://github.com/vasu-devs/Kritrim/commit/89121304c4894d59e1cf078415210214bf181477)
- [2026-03-04 · Transcription service](https://github.com/vasu-devs/Kritrim/commit/1fd37cf56bf8976c64740fa2af090b6a0a7a4010)

## Where it stands

Early and unfinished. There are no releases, no licence file, no README and no tests, and every commit is from the one day.

Nothing in the repository starts the server or registers the webhook with Telegram. `uvicorn` and `ngrok` are listed in `requirements.txt`, but no script uses them, so there are no run instructions to give here.

## Source

- [Source · Kritrim](https://github.com/vasu-devs/Kritrim)
- [Reviewed revision · 668a2bf8](https://github.com/vasu-devs/Kritrim/commit/668a2bf83e6d3b3893b7ada4294d6484400d5c1f)
