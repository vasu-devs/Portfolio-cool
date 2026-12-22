# GhostSync

Send Antigravity prompts from Telegram and get a screenshot of your PC

Tools · GitHub release · 2026

## What it is

GhostSync sends prompts from Telegram on your phone to Antigravity on a Windows PC and replies with a screenshot. It drives the IDE through the mouse, keyboard and clipboard. If it finds a local development server, it can expose it through a public Cloudflare link.

## What it does

- **Choose a folder.** The bot opens the project in Antigravity and sends a screenshot for confirmation. After `yes`, text messages become prompts.
- **Enter a prompt.** GhostSync brings the IDE forward, presses Ctrl+I, clicks chat, pastes and presses Enter.
- **Watch the screen.** It compares screenshots every second and replies after three seconds without a change or a three-minute timeout.
- **Read the reply.** A full-screen capture comes with up to 1,000 characters copied from the IDE and any links. The local screenshot is deleted after sending.
- **Find a server.** It reads a port from the copied text or checks 3000, 3001, 3002, 5173, 5174, 8000 and 8080 before sending a `trycloudflare.com` link.
- **Detect buttons.** A green and a red patch on the right half of the screen count as Accept and Deny.
- **Limit messages.** Saving a Telegram user ID filters text from other accounts. Prompts are capped at 10 a minute.
- **Monitor the bot.** Home, Terminal and Settings provide connection controls, a live log and a start-with-Windows switch.

## Run it

You need Windows 10 or 11, Antigravity in its default location and a Telegram account.

1. Download and run the release `.exe`.
2. Send `/newbot` to @BotFather. Copy the token and get your numeric ID from @userinfobot.
3. Enter both in Settings and click Save Configuration.
4. Choose CONNECT SERVER on Home. Send `/start`, a project folder path, then `yes` to confirm before sending prompts.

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

Without an IDE plugin or API, GhostSync targets chat at 75% across and 85% down the window. It reads back text with select-all and copy.

- Bot: python-telegram-bot polls in a background thread behind CustomTkinter. Each user moves from path to confirmation to prompts.
- Window: Win32 through ctypes uses EnumWindows, SetForegroundWindow and GetWindowRect.
- Input: PyAutoGUI handles clicks and keys, pyperclip the clipboard.
- Comparison: Pillow’s `ImageChops.difference` compares successive captures.
- Tunnel: The app downloads a missing binary on first use and reads the address from `cloudflared tunnel --url` output.
- Settings: The bot token and user ID stay in a local `.env` file.
- Packaging: PyInstaller uses `GhostSync.spec`.

Tools and techniques · Python, API Integration, Desktop Application, Automation, Cloudflare Tunnel, Desktop Automation

## What changed

- [2026-01-31 · Telegram bridge](https://github.com/vasu-devs/GhostSync/commit/658ac5fa9efcc63e090e3b276071a4b994dd94f9)
- [2026-01-31 · Executable packaging](https://github.com/vasu-devs/GhostSync/commit/2e445f88cc0671100a712da428a7f2adc0daddd5)
- [2026-01-31 · Release executable](https://github.com/vasu-devs/GhostSync/commit/74b04a50220ab697b20e14b618ffc0b119fa3ca9)

## Releases

- [v1.0.0 · 2026-01-31](https://github.com/vasu-devs/GhostSync/releases/tag/v1.0.0)

## Where it stands

One Windows release under the MIT licence, v1.0.0 on 31 January 2026. It ships as a single executable.

The chat controls your keyboard and mouse. Without a saved user ID any sender can issue prompts. Anyone can use `/start`. GhostSync always clicks the green Accept target without asking you. Disconnect changes the displayed status only. Stopping the bot requires a restart. Each reply gives one screenshot with no live stream.

## Links

- [Download](https://github.com/vasu-devs/GhostSync/releases)
- [Source · GhostSync · MIT](https://github.com/vasu-devs/GhostSync)
- [Reviewed revision · 74b04a50](https://github.com/vasu-devs/GhostSync/commit/74b04a50220ab697b20e14b618ffc0b119fa3ca9)
