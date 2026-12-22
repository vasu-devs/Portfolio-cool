# RickPay

Skip a bill in your browser or offer to pay it for someone else

Creative · Prototype · 2026

## What it is

RickPay is a prototype for posting a bill someone else can offer to cover. Swipe left and the card disappears for you alone. Mark it paid and it leaves everyone’s deck.

## What it does

- **Post a bill.** Enter a first name, description and amount in US dollars. Newest unpaid bills appear first.
- **Pass.** A left swipe saves the bill’s identifier in this browser.
- **Offer to pay.** With payments configured, a right swipe starts checkout. The server checks the returned session’s payment status.

## How it is used

1. In demo mode, add a sample bill and pass on it in one browser.
2. Open the same deck in another browser. The card is still available there. Swipe right to simulate payment and refresh the deck.

## Under the hood

- Browser: A Next.js card deck keeps skipped identifiers in local storage.
- Shared state: SQLite stores the amount in cents and the time a bill was marked paid. The deck queries bills without a payment time.

## Where it stands

Demo payments only update a record. No money moves. Even a successful checkout can’t confirm the intended recipient received the funds.

## Availability

The source is not public.
