# Agent WhatsApp

A private WhatsApp bridge to local agents

Tools · Source on file · 2026

## What it is

Agent WhatsApp is a small bridge that gives my local coding agents a WhatsApp number of their own. One Node process holds the WhatsApp session and offers it to agents as an MCP server on the loopback address, with two tools: send a text to the owner, and read the owner's recent replies.

It is for one person who wants an agent to reach them on the phone with a short status line or a question. The agents can message only the owner, and the README marks it as built but never yet connected to WhatsApp.

## What it does

- **Sends to one person only.** `whatsapp_send(text)` has no recipient field. The bridge builds the address from the owner number in its config, so an agent cannot message anyone else. A text is 1 to 4,000 characters.
- **Reads the owner's replies.** `whatsapp_read(limit)` returns the most recent messages between the owner and the agents' number, oldest first, 20 by default and at most 100. Each entry carries a direction, a timestamp and the text.
- **Drops everyone else.** A message is kept only if it is a one-to-one message from the owner's phone number. Anything from another sender is dropped without its content being stored or logged.
- **Fails closed on odd addresses.** WhatsApp can address a chat by an opaque id instead of a phone number. The check then looks at the alternate address field, and if neither is the owner's number the message is rejected.
- **Limits sending.** At most 30 sends in any hour. The README gives the reason: a looping agent must not be able to spam, which is also what gets a number banned.
- **Stops when it needs a person.** If the owner number is missing, the account has not been linked, or WhatsApp has logged the device out, the bridge exits with code 78 and the service unit is told not to restart it.

## How it is used

The setup in the README has five steps. Linking is done by a person in a terminal, because the QR code is a login credential and agents must not see it.

1. Copy `config.example.json` to `config.json` and put your own number in as `owner`, digits with the country code.
2. Register WhatsApp on a spare SIM. The README warns never to link a personal number.
3. Run `npm run login` yourself and scan the QR code from the agent account under Linked devices.
4. Install the systemd user unit from `deploy/` and start it.
5. Register the MCP endpoint with the agent:

```
claude mcp add --transport http --scope user whatsapp http://127.0.0.1:8791/mcp
```

`npm test` runs the five tests of the safety rules.

## Under the hood

Two source files. The safety rules have no I/O, so they are tested on their own; the bridge does the rest.

- WhatsApp session: the open-source Baileys library, logged in as a linked device like WhatsApp Web, with full history sync and the online marker switched off
- Safety rules: `gate.js`: the owner-number check, the sender check and the hourly send limit, covered by `gate.test.js`
- MCP server: the official MCP SDK over streamable HTTP, a fresh server per request, bound to 127.0.0.1 on port 8791
- History: one JSON line per message in an owner-only file, also held in memory and de-duplicated by message id
- Reconnect: a closed connection is retried after three seconds; a logged-out device is not retried
- Service: a systemd user unit that stays inactive until the account has been linked once

## Where it stands

One commit, dated 30 November 2026. The README's status on that date is "built, not proven": it had never connected to WhatsApp, the service had never been started, and it was not registered with any agent. Only the five safety-rule tests are on record.

It logs in as a linked device through an unofficial client library, so the README says to use a spare number and never a personal one. Messaging other people and phone calls are listed as later work, with the rule that an inbound message must never start an agent run or be trusted as an instruction from anyone but the owner.

## Availability

The source is not public.
