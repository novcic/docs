# Account analytics

Open **Analytics** after signing in. Select inclusive UTC dates or use the period buttons. Refresh to request a consistent account snapshot. The default window covers 30 days and the maximum is 366 days. [Account analytics](/reference/analytics) requires a browser session.

## Understand the figures

- Current equity includes both wallets, unsettled cash, marked derivatives, Earn claims, collateral less active debt, AMM shares, pending contribution assets and open Up/Down stakes at cost. USDT is valued at par. The latest reference index converts BTC. A missing required valuation produces a gap.
- Wallet BTC and USDT include reserved balances. Historical snapshots begin with deployment. Before that, ledger movements can reconstruct wallet quantities on activity days. Choose **BTC share** to see the BTC percentage of the combined BTC and USDT wallet value at each priced observation. The remainder is USDT. Move the slider to inspect each timestamp.
- Spot results use a weighted average of purchased BTC net of buyer fees. A sale deducts the cost of the sold quantity and the seller fee. Deposited coins have no verified purchase cost. Sales beyond tracked purchases are excluded. Internal transfers add no trading income.
- Closed contracts include signed exit minus entry notional, both fees and funding. An open option contributes its marked asset or liability to equity. Binary net income equals payout less stake.
- Earn income values outstanding supplier shares plus redemption receipts less subscriptions. AMM performance includes compounded fees, current value and net deposits. Avoid adding fee attribution twice.

Filter results by product and instrument. The cumulative line starts at zero at the beginning of the window. Drawdown measures the largest decline from a prior cumulative peak in USDT. Execution activity uses the selected instrument. It counts fills separately from completed position lifecycles.

## Export transactions

Search by asset, wallet, reason or reference. Export CSV includes every matching row across table pages, with UTC timestamp, reference ID and exact decimal changes to available and reserved balances. A reservation can change both columns while leaving the total unchanged. A transfer between your wallets produces two rows that cancel at account level.
