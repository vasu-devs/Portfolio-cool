# AgentChat

Approve Claude Code and Codex commands from your phone

Tools · Public source · 2026

## What it is

With AgentChat you can read and approve a coding agent’s next command on your phone while Claude Code or Codex runs on your computer.

The computer stays awake and uses the accounts you’ve signed in to locally. A relay queues encrypted messages between the browser and the desktop connector. It can see who’s online, routing identifiers, timing and message sizes.

## What it does

- **Choose a project.** Open a chat in a project folder and select a provider and model.
- **Review a command.** Under Needs you, deny the command or hold to allow it once. Choose Always ask, Auto reads or Auto checks.
- **Share a room.** Address agents with @mentions. Switch off automatic handoffs to choose who speaks next.
- **Set a goal.** Choose a worker, reviewer, success conditions and limits on turns and time. Work continues in a separate git worktree until the conditions are met and proven again, a limit intervenes or the agent needs you.
- **Resume a session.** Continue a copy of a Claude Code or Codex session. Read opencode conversations or enable replies in matching T3 conversations with `--t3-replies yes`.
- **Pair a device.** Compare the security codes on both screens. Each invitation works once and expires after ten minutes. Each pairing has separate keys.
- **Remove access.** Revoke a pairing independently. The device can keep messages it’s already received.
- **Use Telegram.** An optional bridge gives each agent a chat with Allow once and Deny buttons.

## Run it

The local demo needs Node.js 22.13 or later and a modern browser. Skip dependency installation, provider sign-in and phone pairing.

The local demo

```
git clone https://github.com/vasu-devs/AgentChat.git
cd AgentChat
npm start
```

1. Open 127.0.0.1:4317 and choose Look around first.
2. Watch Claude hand work to Codex in EU checkout launch.
3. Try a sample approval in Needs you. It stays in the demo.

For phone access, install Tailscale on both devices and sign in to the agents on the computer. Start the private relay with `npm run phone -- --pair "/path/to/projects/shop" --projects-root "/path/to/projects" --connector-state .agentchat/phone`. In another terminal run `npm run connector -- run --state .agentchat/phone`. Scan the invitation and compare codes.

## Under the hood

The self-hosted app uses plain JavaScript and Node built-ins with no runtime dependencies. Only the browser and connector load the shared Web Crypto module.

- Relay: `packages/relay` serves the app and `/v1` API over HTTP. It queues encrypted envelopes through `node:sqlite` and exposes `/healthz`.
- Connector: `packages/connector` decrypts requests, manages pairings, rooms, sessions and goals, and starts agents.
- Claude Code: `claude -p` with stream-json in both directions
- Codex: One `codex app-server` process hosts many threads over stdio.
- Sealed Line v2: `packages/transport/asl2.mjs` uses a signed X25519 handshake and Ed25519 identities. A Double Ratchet with HKDF and HMAC-SHA-256 gives each message its own AES-256-GCM key.
- Key storage: Windows DPAPI, macOS keychain or Linux Secret Service. Falling back to a private file logs `KEYSTORE_FALLBACK`.
- Browser: Add the app to the home screen. A service worker handles push notifications.
- Hosting: Tailscale Serve, your own HTTPS domain, a temporary Cloudflare tunnel or Dockerfile and compose setup
- CI: `node --test` on Linux, Windows and macOS with Node 22 and 24, plus Playwright

Tools and techniques · Node.js, JavaScript, SQLite, End-to-End Encryption, PWA, Telegram Bot API

## What changed

- [2026-12-12 · Source published](https://github.com/vasu-devs/AgentChat/commit/f0a4670c02f18b400796fe35facd5653e641264e)
- [2026-12-12 · Pairing persistence](https://github.com/vasu-devs/AgentChat/commit/34f1c02620f3e44ee036539a1886d621226e4aa1)
- [2026-12-12 · Phone setup and privacy guide](https://github.com/vasu-devs/AgentChat/commit/fbbae80eeaadc543132637d7461fdddfb53df5c6)

## What survives a restart?

Closing the laptop process makes a useful test. Reopen it and check whether the same phone is still recognised. Then connect an unfamiliar phone. Restoring the first pairing is only half the job. The second device should still have to pair.

## Where it stands

Single-owner development version 0.3.0, published under MIT on 12 December 2026 with four commits and no tagged releases. The optional Expo prototype and Android wrapper builder have unresolved dependency advisories. The web app needs neither.

Pair only trusted devices. They can read and continue sessions outside your chosen project roots. Even Always ask permits automatic edits inside a project. The protocol has had no independent cryptographic audit. End-to-end encryption stops at the connector. Providers receive prompts, and Telegram can read bridge chats.

## Source

- [Source · AgentChat · MIT](https://github.com/vasu-devs/AgentChat)
- [Reviewed revision · fbbae80e](https://github.com/vasu-devs/AgentChat/commit/fbbae80eeaadc543132637d7461fdddfb53df5c6)
