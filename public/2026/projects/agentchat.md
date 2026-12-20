# AgentChat

Start a coding task on your computer and follow it from your phone

Tools · Public source · 2026

## What it is

AgentChat is a self-hosted web app for running coding agents on your own computer and following the work from your phone. You start a task in a project, switch between Claude Code and Codex, and approve or deny commands while you are away from your desk.

It is built for one person and their trusted devices. The agents run on your computer through the command-line tools you have already signed in to, so the computer has to stay awake. Messages between the browser and the computer are end-to-end encrypted; the relay in between routes and queues them still encrypted.

## What it does

- **Chats per project.** Open a chat in a project folder, choose a provider and model, and send the work to Claude Code or Codex on your computer. A built-in demo shows a handoff and an approval without signing in to a provider.
- **Approve commands from the phone.** Command requests wait under Needs you, where you read the exact command and deny it or hold to allow it once. Three settings decide how much runs without asking: Always ask, Auto reads and Auto checks. Even under Always ask, file edits inside the project can go ahead automatically.
- **Several agents in one room.** Add agents to a room and address them with @mentions. Automatic handoffs between agents can be switched off so you choose who speaks next.
- **Goals for longer work.** A goal has a worker, a reviewer, success conditions, a turn limit and a time limit. The agent works on its own git worktree and reports against the conditions until they are met and re-proven, a limit is hit or it needs you.
- **Earlier sessions.** Claude Code and Codex sessions already on the computer can be read and continued as a separate copy; opencode conversations can be read. With `--t3-replies yes` it can also reply in matching T3 conversations.
- **Paired, then encrypted.** A device joins with a single-use invitation that expires after ten minutes, and you compare a security code on both screens. After that every message gets its own AES-256-GCM key from a Double Ratchet. Encryption ends at the connector: the model provider still receives the prompts its agent sends.
- **Revoke a device.** Each pairing has its own keys and can be revoked on its own. Revoking stops future access; messages already delivered can remain on that device.
- **Telegram as an alternative.** An optional bridge gives each agent its own Telegram chat with Allow once and Deny buttons. Telegram can read that traffic, so it is not end-to-end encrypted.

## Run it

Node.js 22.13 or later and a modern browser. The demo runs locally without installing dependencies, signing in to a provider or connecting a phone.

The local demo

```
git clone https://github.com/vasu-devs/AgentChat.git
cd AgentChat
npm start
```

1. Open 127.0.0.1:4317 and select Look around first.
2. Open EU checkout launch to see Claude hand work to Codex.
3. Open Needs you to try an approval. Sample actions stay in the demo.

To use it from a phone, the README's setup puts the relay on a private Tailscale address: run `npm run phone -- --pair "/path/to/projects/shop" --projects-root "/path/to/projects" --connector-state .agentchat/phone` in one terminal and `npm run connector -- run --state .agentchat/phone` in a second, then scan the invitation and confirm the codes match. It needs Tailscale on both devices and the agent tools signed in on the computer.

## Under the hood

Three parts, written in plain JavaScript on Node built-ins with no runtime dependencies: a relay, a desktop connector and a web client. The browser and the connector share one encryption module built on Web Crypto, and the relay never imports it.

The relay sees routing identifiers, presence, timing and message size, but not what the messages say. The connector decrypts each request and runs the agent with your local accounts, files and tools.

- Relay: `packages/relay`: an HTTP server for the web app and a `/v1` API, with queued envelopes in SQLite through `node:sqlite` and a `/healthz` check
- Connector: `packages/connector`: pairs devices, keeps rooms, sessions and goals, and starts the agents
- Claude Code: run headless as `claude -p` with stream-json in both directions
- Codex: one `codex app-server` process over stdio hosting many threads
- Protocol: “Sealed Line v2” in `packages/transport/asl2.mjs`: a signed X25519 handshake, Ed25519 identities and a Double Ratchet with AES-256-GCM, HKDF and HMAC-SHA-256
- Key storage: Windows DPAPI, the macOS keychain or the Linux Secret Service, with a private-file fallback that logs a `KEYSTORE_FALLBACK` warning
- Web client: `web/dist`: can be added to the home screen and has a service worker for push notifications
- Hosting: Tailscale Serve, your own HTTPS domain, a temporary Cloudflare tunnel, or the Dockerfile and compose file in the repository
- Tests: `node --test` suites on Linux, Windows and macOS with Node 22 and 24, plus a Playwright end-to-end run in CI

Tools and techniques · Node.js, JavaScript, SQLite, End-to-End Encryption, PWA, Telegram Bot API

## What changed

- [2026-12-12 · Source published](https://github.com/vasu-devs/AgentChat/commit/f0a4670c02f18b400796fe35facd5653e641264e)
- [2026-12-12 · Pairing persistence](https://github.com/vasu-devs/AgentChat/commit/34f1c02620f3e44ee036539a1886d621226e4aa1)
- [2026-12-12 · Phone setup and privacy guide](https://github.com/vasu-devs/AgentChat/commit/fbbae80eeaadc543132637d7461fdddfb53df5c6)

## What survives a restart?

Closing the laptop process makes a useful test. Reopen it and check whether the same phone is still recognised. Then connect an unfamiliar phone. Restoring the first pairing is only half the job. The second device should still have to pair.

## Where it stands

No tagged releases. The public repository was published on 12 December 2026 with four commits, and `package.json` gives the version as 0.3.0. MIT licensed.

The README calls it a single-owner development release, and its encryption protocol has had no independent cryptographic audit. A paired device can read and continue earlier sessions from folders outside the project roots you chose, so pair only devices you trust. The Expo prototype and the Android wrapper builder in the repository have unresolved dependency advisories; the phone web app needs neither.

## Source

- [Source · AgentChat · MIT](https://github.com/vasu-devs/AgentChat)
- [Reviewed revision · fbbae80e](https://github.com/vasu-devs/AgentChat/commit/fbbae80eeaadc543132637d7461fdddfb53df5c6)
