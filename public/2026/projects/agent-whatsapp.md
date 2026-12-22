# Agent WhatsApp

A WhatsApp bridge designed for coding agents to text only their owner

Tools · Source on file · 2026

## What it is

Agent WhatsApp gives local coding agents a way to ask a question on your phone. The send tool has no recipient field. A single Node process takes the destination from your settings and offers agents two MCP tools over loopback.

## What it does

- **Send a text.** `whatsapp_send(text)` accepts 1 to 4,000 characters. A limit of 30 sends per hour caps the damage from a looping agent.
- **Read replies.** `whatsapp_read(limit)` returns the latest 20 messages by default, up to 100, oldest first. Each includes direction, time and text.
- **Check the sender.** Only direct messages from the owner qualify. If WhatsApp supplies an opaque ID, the bridge checks the alternate address and discards unmatched messages without logging their contents.
- **Stop for setup.** A missing owner number, unlinked account or logout triggers exit code 78. The service won’t restart automatically.

## How it is used

Scan the login QR code yourself. It’s a credential that agents must never see.

1. Copy `config.example.json` to `config.json`. Set `owner` to your number including country code, digits only.
2. Register the agent account on a spare SIM. Never link your personal account.
3. Run `npm run login` and scan the code under Linked devices.
4. Start the systemd user unit after installing it from `deploy/`.
5. Register the MCP endpoint.

```
claude mcp add --transport http --scope user whatsapp http://127.0.0.1:8791/mcp
```

`npm test` runs the five tests of the safety rules.

## Under the hood

The rules in `gate.js` run without I/O so `gate.test.js` can check them separately.

- Session: Baileys acts as a linked device with full history sync and the online marker disabled.
- Server: The official MCP SDK creates a server per request over streamable HTTP on 127.0.0.1, port 8791.
- History: The bridge keeps messages in memory and writes one JSON line per message to an owner-only file. The message ID prevents duplicates.
- Reconnect: The service waits for initial linking. A dropped connection retries after three seconds unless the device has logged out.

## Where it stands

One commit on 30 November 2026. Only the five safety tests are on record. The bridge had never connected to WhatsApp, started as a service or been registered with an agent. The unofficial client puts the number at risk of a ban.

Calls and messages to other people are future work. Incoming messages must never start a run, and only the owner can give instructions.

## Availability

The source is not public.
