# Live Bybit spot reference

`GET /api/binary/market`

BTCUSDT recent trades sampled once per second for six minutes. Check serverTime against the newest point. Entries require data at most five seconds old.

## Authentication

No credentials required. See [authentication](/guides/authentication).

This endpoint does not use the financial command receipt mechanism.

## Parameters

No path, query or command headers required.

## Behavior

BTCUSDT recent trades sampled once per second for six minutes. Check serverTime against the newest point. Entries require data at most five seconds old.

## Request example

Set `NOVCIC_URL=http://127.0.0.1:8081`. Private examples use a current session access token. For commands, create and persist a UUID `REQUEST_ID` once per intent. Placeholder values below are illustrative.

```bash
curl -sS -X GET "$NOVCIC_URL/api/binary/market"
```

## Response

Response type: [BinaryMarket](/schemas/BinaryMarket). No envelope or `retCode` wrapper is added.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `symbol` | string | Yes | Display symbol; perpetual BTCUSDT is distinct from the spot ID BTCUSDT. |
| `duration` | string | Yes | Duration. |
| `multiplier` | string | Yes | Multiplier. |
| `serverTime` | string (date-time) | Yes | Server time. |
| `points` | SpotPrint[] | Yes |  |

Illustrative structure (zero values and identifiers are placeholders, not market data):

```json
{
  "symbol": "string",
  "duration": "0",
  "multiplier": "0",
  "serverTime": "2026-11-03T12:00:00Z",
  "points": []
}
```

## Errors and recovery

Validation/domain failures return HTTP 400 with `{"error":"..."}`. Authentication may return an empty 401; never assume every error has JSON. Read the response status before parsing JSON.  See [errors and limits](/guides/errors).
