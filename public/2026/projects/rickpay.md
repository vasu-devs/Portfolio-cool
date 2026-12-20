# RickPay

Swipe through unpaid bills and offer to cover one

Creative · Prototype · 2026

## What it is

RickPay is a prototype where one person posts a bill and another can choose to pay it. A swipe left is a personal decision. A completed payment changes the shared list.

## What it does

- **Post a bill.** Enter a first name, a description and an amount in US dollars. The deck shows unpaid bills with the newest first.
- **Pass on a card.** A left swipe saves the bill’s identifier in this browser. Other visitors can still see it.
- **Offer to pay.** A right swipe starts checkout when payments are configured. The server checks the returned session’s payment status.

## How it is used

1. In demo mode, add a sample bill and pass on it in one browser.
2. Open the same deck in another browser. The card is still available there. Swipe right to simulate payment and refresh the deck.

## Under the hood

- Browser: A Next.js card deck keeps skipped identifiers in local storage.
- Shared state: SQLite stores the amount in cents and the time a bill was marked paid. The deck queries bills without a payment time.

## Where it stands

Demo mode marks the record paid without moving money. A checkout status alone does not establish that a bill reached its intended recipient.

## Availability

The source is not public.
