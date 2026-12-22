# TradeBot

Simulate monthly ETF purchases and compare momentum with holding the Nifty 50

Learning · Local work · 2026

## What it is

TradeBot tests whether switching between four Indian exchange-traded funds would have beaten putting the same monthly deposits into a Nifty 50 ETF. Cash competes with the funds. If none beats its assumed return, the simulated portfolio stays entirely in cash.

## What it does

- **Rank funds.** Average returns over 3, 6 and 12 months for Nifty 50, Nifty Next 50, gold and Nasdaq-100. Select up to two above the cash hurdle with a 60% cap per fund.
- **Pause trading.** A 20% fall from peak triggers a full exit and a monthly pause. Prices older than 7 days block trades.
- **Charge costs.** Costs include transaction tax, exchange and SEBI charges, stamp duty, GST, a flat depository fee per sale and 0.1% slippage. Skip adjustments under ₹2,000 except full exits.
- **Compare like for like.** Historical and daily paper runs share strategy, cost and risk functions. The benchmark uses identical deposits and costs. Orders use whole units.
- **Inspect trades.** JSON holds portfolio state. CSV logs record fills, reasons, costs and daily equity.
- **Simulate options.** A tenth of each deposit can fund weekly Nifty trades in a hedged put spread with a cash margin check and an out-of-the-money call with a weekly budget. Each book locks after losing 30% of contributions.

## How it is used

Python needs pandas, NumPy, yfinance, PyYAML and matplotlib. Set funds, amounts, costs and risk limits in `config.yaml`.

```
python -m tradebot backtest      # compare monthly plans
python -m tradebot run           # daily paper step
python -m tradebot status        # holdings and profit
python -m tradebot report        # reports/paper.html
python -m tradebot deposit 5000  # extra paper deposit
python -m tradebot options-run   # options step
python -m tradebot options-backtest --pretend
```

The first `run` each month credits the deposit and rebalances. Use `--no-refresh` for cached backtests. `--pretend` supplies enough starting capital for a spread.

## Under the hood

Yahoo Finance adjusted closes feed a CSV cache. A repair pass rescales jumps near whole multiples of two or more to handle mis-scaled ETF splits.

- strategy.py: Momentum, cash hurdle and weights.
- risk.py: Time-weighted drawdown and pause counter.
- costs.py: Trading costs and slippage per fill.
- portfolio.py: Sell first and allow a 5-point drift band.
- backtest.py: Daily strategy and benchmark comparison.
- engine.py: Daily paper trades and saved state.
- report.py: HTML equity chart, XIRR by bisection, time-weighted growth, worst drawdown and Sharpe ratio against cash.
- options/: Black-Scholes premiums from India VIX, margins and weekly trades.

## Simulated backtest

- 15.62%: money-weighted annual return (XIRR), momentum strategy
- 11.74%: XIRR for the same deposits held in the Nifty 50 ETF
- -25.2%: worst drawdown compared with -35.9% for the benchmark
- 194: simulated trades compared with 44 for the benchmark
- 2: kill-switch sell-offs, in November 2018 and May 2022

One simulation saved on 3 July 2026 covers 175 monthly deposits of ₹10,000 after modelled costs and slippage. Current settings start in January 2012 and credit cash at 6% annually. Both the settings and price loader postdate the report.

## Where it stands

Local project from July 2026. Broker integration is planned only. Two days of paper logs don’t establish a track record. No options backtest output is on record. Simulated returns are historical, with no forecast or investment advice intended.

Capital-gains tax is excluded. Option premiums use a model in place of historical option chains, so simulated profits may be optimistic. Monthly momentum can struggle without a clear trend. Cost rates need checking before real use.

## Availability

The source is not public.
