# GhostSync

Control a desktop coding environment from Telegram

Tools · GitHub release · 2026

## What it is

GhostSync is a Windows app that lets you drive the Antigravity IDE on your PC from Telegram. You message a bot from your phone, the app pastes your prompt into Antigravity's chat, waits for the screen to settle and sends back a screenshot.

If the work starts a local dev server, GhostSync opens a Cloudflare tunnel to it and adds the public link to the reply, so you can open the result on your phone.

## What it does

- **Prompts from your phone.** Send `/start`, then a project folder path. GhostSync opens that folder in Antigravity, sends a screenshot and asks you to confirm. After `yes`, every text message is treated as a prompt.
- **Types into the IDE for you.** It brings the Antigravity window to the front, presses Ctrl+I, clicks the chat input, pastes the prompt from the clipboard and presses Enter.
- **Knows when the work has stopped.** It takes a screenshot every second and replies once the screen has not changed for three seconds, or after three minutes at most.
- **A reply with a picture.** Each reply is a screenshot of the PC screen with a caption: up to 1,000 characters copied from the IDE, plus any links. The screenshot file is deleted after it is sent.
- **Public link to your dev server.** It looks for a port in the copied text, or checks ports 3000, 3001, 3002, 5173, 5174, 8000 and 8080, then starts `cloudflared` and sends you the `trycloudflare.com` address.
- **Clicks Accept for you.** While waiting, it scans the right half of the screen for a green patch and a red patch, treats them as Accept and Deny buttons, and clicks the green one.
- **Limits who and how often.** With your Telegram user ID saved, text from any other account is ignored. Prompts are capped at 10 a minute.
- **Desktop window.** A CustomTkinter app with Home, Terminal and Settings views: a connect button, a live log, fields for the bot token and user ID, and a start-with-Windows switch.

## Run it

Windows 10 or 11, the Antigravity IDE installed in its default location, and a Telegram account.

1. Download the `.exe` from the releases page and run it.
2. In Telegram, create a bot with @BotFather (`/newbot`) and copy its token. Get your numeric user ID from @userinfobot.
3. In Settings, paste the bot token and the user ID, then click Save Configuration.
4. On Home, click CONNECT SERVER. Message your bot `/start`, send a project folder path, reply `yes`, then send prompts.

From source, in PowerShell

```
git clone https://github.com/vasu-devs/GhostSync.git
cd GhostSync/backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python ghostsync_gui.py
```

`build_production.bat` packages it into one `.exe` with PyInstaller.

## Under the hood

There is no IDE plugin and no API behind this. GhostSync works the way a person would: it finds the Antigravity window, clicks and types with PyAutoGUI, and reads the result back with select-all and copy. That ties it to the window layout: the chat input is clicked at a fixed spot, 75% across and 85% down the window.

- Bot: python-telegram-bot with polling; each user moves through three states: waiting for a path, waiting for confirmation, ready for prompts
- Window control: Win32 calls through ctypes: EnumWindows, SetForegroundWindow, GetWindowRect
- Input: PyAutoGUI for clicks and keys, pyperclip for the clipboard
- Done detection: Pillow's `ImageChops.difference` between one screenshot and the next
- Tunnel: `cloudflared tunnel --url`, with the address read from its output; the binary is downloaded on first use if it is missing
- Window: CustomTkinter; the bot runs in a background thread
- Settings: the bot token and user ID are kept in a `.env` file in a `.ghostsync` folder in your user profile
- Build: PyInstaller with `GhostSync.spec`

Tools and techniques · Python, API Integration, Desktop Application, Automation, Cloudflare Tunnel, Desktop Automation

## What changed

- [2026-01-31 · Telegram bridge](https://github.com/vasu-devs/GhostSync/commit/658ac5fa9efcc63e090e3b276071a4b994dd94f9)
- [2026-01-31 · Executable packaging](https://github.com/vasu-devs/GhostSync/commit/2e445f88cc0671100a712da428a7f2adc0daddd5)
- [2026-01-31 · Release executable](https://github.com/vasu-devs/GhostSync/commit/74b04a50220ab697b20e14b618ffc0b119fa3ca9)

## Releases

- [v1.0.0 · 2026-01-31](https://github.com/vasu-devs/GhostSync/releases/tag/v1.0.0)

## Where it stands

One release, v1.0.0, on 31 January 2026: a single Windows executable. MIT licensed.

Know the limits before you run it, because this hands a Telegram chat your keyboard and mouse. If no user ID is saved, the bot does not filter senders, and `/start` is answered for anyone. Accept prompts are always accepted; they are never passed to you to decide. Disconnect changes the status in the window but does not stop the bot; a comment in the code says a real stop needs a restart. You get one screenshot per reply, not a live stream.

## Links

- [Download](https://github.com/vasu-devs/GhostSync/releases)
- [Source · GhostSync · MIT](https://github.com/vasu-devs/GhostSync)
- [Reviewed revision · 74b04a50](https://github.com/vasu-devs/GhostSync/commit/74b04a50220ab697b20e14b618ffc0b119fa3ca9)
