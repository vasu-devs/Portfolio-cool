# TradeBot

Paper trading simulator for Indian ETFs

Learning · Local work · 2026

## What it is

TradeBot is a paper-trading simulator for a monthly investment plan in Indian exchange-traded funds. A fixed deposit goes in each month; the program moves it between four NSE ETFs by momentum, holds cash when nothing is trending, and writes HTML reports on how the simulated portfolio did.

It is for someone who wants to test a rule-based plan with pretend money before using real money. There is no broker connection in the code: every trade is simulated, with Indian transaction costs applied.

## What it does

- **Dual-momentum rotation.** Each month it ranks the ETFs (Nifty 50, Nifty Next 50, gold and Nasdaq-100) by their average return over 3, 6 and 12 months and holds the top two, at most 60% in one fund.
- **Steps aside to cash.** A fund is held only if its score beats what cash would have earned over the same windows. If none does, the whole portfolio stays in cash, which accrues an assumed yield.
- **Drawdown kill-switch.** If the portfolio falls 20% from its peak it sells everything and sits out one monthly cycle. It also refuses to trade when the newest price is more than 7 days old.
- **Indian costs on every trade.** Securities transaction tax, exchange and SEBI charges, stamp duty, GST, a flat depository charge on each sell and 0.1% slippage. Adjustments worth less than ₹2,000 are skipped because the flat charge makes small sells expensive; a full exit always goes through.
- **One code path for backtest and paper.** The backtest and the daily paper step call the same strategy, cost and risk functions, with whole units only. The benchmark is the same monthly deposit put into the Nifty 50 ETF and held, with the same costs.
- **Everything is inspectable.** The paper portfolio lives in plain files: a JSON state file, a CSV of every fill with its costs and reason, and a daily equity CSV that the reports are built from.
- **An options sleeve, also on paper.** A tenth of each deposit can go to two weekly Nifty option books: a hedged put spread that trades only when the cash covers its margin, and a bought out-of-the-money call with a weekly budget. Premiums are modelled with Black-Scholes from India VIX, and each book locks itself after losing 30% of what was put in.

## How it is used

A Python package run from the command line, needing pandas, NumPy, yfinance, PyYAML and matplotlib. Amounts, the fund list, the risk limits and the cost rates are set in `config.yaml`.

```
python -m tradebot backtest          # historical simulation against the plain monthly ETF purchase
python -m tradebot run               # one paper-trading step; meant to be run once a day
python -m tradebot status            # current holdings and profit or loss
python -m tradebot report            # writes reports/paper.html
python -m tradebot deposit 5000      # an extra one-off paper deposit
python -m tradebot options-run       # one paper step for the options sleeve
python -m tradebot options-backtest --pretend   # the sleeve, seeded with enough capital for a spread
```

`run` credits the monthly deposit on its first run of a new month and rebalances then. `--no-refresh` on either backtest uses the cached prices only.

## Under the hood

Prices are daily adjusted closes from Yahoo Finance, cached as CSV and topped up on each run. A repair step rescales any day whose price jumps by a near-whole factor of two or more, which is how a mis-scaled ETF unit split shows up in that feed.

- strategy.py: the momentum score, the cash hurdle and the target weights
- risk.py: the drawdown kill-switch, measured on a time-weighted return index, and its halt counter
- costs.py: the cash-segment cost model and the slippage on each fill
- portfolio.py: cash, holdings and order generation: sells first, a 5-point drift band, whole units
- backtest.py: the day-by-day historical loop, for the strategy and for the benchmark
- engine.py: the daily paper step and the state files
- report.py: money-weighted return (XIRR by bisection), time-weighted growth, worst drawdown and Sharpe ratio against cash, with a matplotlib equity chart embedded in one HTML file
- options/: Black-Scholes pricing, a margin and cost model for index options, and the weekly two-book simulator

## Simulated backtest

- 15.62%: money-weighted annual return (XIRR), momentum strategy
- 11.74%: XIRR for the same deposits held in the Nifty 50 ETF
- -25.2%: worst drawdown; the benchmark's was -35.9%
- 194: simulated trades; the benchmark made 44
- 2: kill-switch sell-offs, in November 2018 and May 2022

One recorded run, saved as an HTML report on 3 July 2026: 175 monthly deposits of ₹10,000 from January 2012, Yahoo Finance daily prices, net of the modelled costs and slippage, before capital-gains tax, with idle cash credited an assumed 6% a year. It is a simulation of the past, not a forecast, and the report says it is not investment advice. The data loader and the config file carry later timestamps than the report.

## Where it stands

A local project from July 2026. It trades on paper only: connecting a broker is described in the README as a later step and is not written. The paper log on file covers its first two days, so there is no paper track record, and no options backtest output is saved.

Capital-gains tax is not modelled. Option premiums are modelled, not taken from real option-chain history, and the README says to treat any modelled options profit as optimistic. The README also warns that monthly momentum does poorly in choppy, trendless markets, and that the cost rates in the config should be re-checked before any real use.

## Availability

The source is not public.
