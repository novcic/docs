# Deployment and monitoring

The [public sandbox](https://novcic.nk.ax/) uses simulated assets and a persistent local Ethereum chain. Only the HTTPS web gateway is public. Use operator-managed test funding. Never send mainnet funds.

## Request paths

| Origin | Destination | Responsibility |
| --- | --- | --- |
| Browser | Nginx and API | REST requests and SignalR revision notifications |
| API | Matching | Idempotent financial commands and market snapshots |
| Matching | PostgreSQL | Locked atomic journal, positions, receipts and valuations |
| Matching | Bybit | Spot prints, index history and option volatility |
| Custody | Local Anvil and Matching | Confirmation tracking and wallet settlement |

The dev release runs tests, builds four container images and sends their immutable digests to a restricted deployment command. The server preserves the database and chain. A failed health check reactivates the previous compatible image set. Back up chain data, database, contract manifest and protected configuration together before schema changes.

## Measure latency

The private load deployment uses separate volumes and funded test identities. Follow the [load generator guide](https://github.com/novcic/novcic-loadtest/tree/dev) for commands and reports. Compare external request time with the API histogram, financial command duration, writer wait and commit time. Client queue delay is reported separately. Monitor host memory, CPU, disk and errors before increasing load. Public users cannot reach the metrics endpoints through the exchange gateway.
