# Account analytics

`GET /api/analytics`

Inclusive UTC dates covering 1 to 366 days. Defaults to the last 30 calendar days. Current valuation is independent of date filters. Null marks or cost basis indicate incomplete coverage. Transactions include available and reserved movements.

## Authentication

Bearer JWT session only. Signed API keys cannot call this operation. See [authentication](/guides/authentication).

This endpoint does not use the financial command receipt mechanism.

## Parameters

| Parameter | Location | Required | Meaning |
| --- | --- | --- | --- |
| `from` | query | No | Inclusive UTC calendar date. |
| `to` | query | No | Inclusive UTC calendar date. |

## Behavior

Inclusive UTC dates covering 1 to 366 days. Defaults to the last 30 calendar days. Current valuation is independent of date filters. Null marks or cost basis indicate incomplete coverage. Transactions include available and reserved movements.

## Request example

Set `NOVCIC_URL=http://127.0.0.1:8081`. Private examples use a current session access token. For commands, create and persist a UUID `REQUEST_ID` once per intent. Placeholder values below are illustrative.

```bash
curl -sS -X GET "$NOVCIC_URL/api/analytics" -H "Authorization: Bearer $NOVCIC_TOKEN"
```

## Response

Response type: [Analytics](/schemas/Analytics). No envelope or `retCode` wrapper is added.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `current` | Valuation | Yes |  |
| `history` | Valuation[] | Yes |  |
| `fills` | FillSummary[] | Yes |  |
| `outcomes` | Outcome[] | Yes |  |
| `transactions` | LedgerEntry[] | Yes |  |

Illustrative structure (zero values and identifiers are placeholders, not market data):

```json
{
  "current": {
    "userId": "11111111-1111-4111-8111-111111111111",
    "time": "2026-11-03T12:00:00Z",
    "btc": "0",
    "usdt": "0",
    "index": null,
    "equity": null,
    "unrealized": null,
    "earn": null,
    "amm": null
  },
  "history": [],
  "fills": [],
  "outcomes": [],
  "transactions": []
}
```

## Errors and recovery

Validation/domain failures return HTTP 400 with `{"error":"..."}`. Authentication may return an empty 401; never assume every error has JSON. Read the response status before parsing JSON.  See [errors and limits](/guides/errors).
