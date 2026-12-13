# Up/Down

Each position compares the BTCUSDT spot trade on Bybit at acceptance with the last trade at or before its own expiry. Open **Up/Down**, transfer demo USDT to Unified Trading, enter a stake and choose a direction. Confirm the maximum loss and total return. The price can change during confirmation.

Select an active ticket to see its strike, expiration time and countdown. Green means the selected direction is currently ahead. Red means it is behind. A tie, stale feed or pending settlement has a separate label. The result is final only after settlement.

| Stake | Outcome | Paid back | Net |
| --- | --- | --- | --- |
| 10 USDT | Correct | 19 | +9 |
| 10 USDT | Incorrect | 0 | -10 |
| 10 USDT | Tie or missing evidence after timeout | 10 | 0 |

## Integrate

1. Read [Bybit spot samples](/reference/binary/binary-market). The chart samples one print per second. The server uses individual Bybit trades for settlement. It looks for trades before and after expiry in one continuous WebSocket session or a single recent-trades REST response. Trades across disconnected sessions cannot establish the result.
2. Submit [a position](/reference/binary/post-binary) with a new UUID. Use the same key and body on retries. Positions last 300 seconds and cannot be closed early.
3. Refresh [your tickets](/reference/binary/get-binary). The active list includes overdue tickets awaiting evidence. Copy the returned next cursor to fetch older results.

Use a browser session or an explicitly authorized Binary key. Read scope permits history. Trade scope permits opening. Entry requires a trade no more than five seconds old and enough margin after the debit. Stakes range from 1 to 1,000 USDT with two decimals. Ten outstanding tickets per user are allowed.

The exchange holds the stake in escrow and reserves 90% of it in the sponsor pool. If the reserve is insufficient, the request fails before debit. A winning trade consumes that reserve. A loss credits the pool. Ties release both amounts.

If an outage spans expiry, the server checks the recent trade history for trades bracketing the boundary. Without that evidence the ticket remains pending and is refunded after 15 minutes. A restarted market price cannot replace an expired observation.
