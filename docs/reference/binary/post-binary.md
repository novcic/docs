# Open a five-minute position

`POST /api/binary`

Signed keys require Binary permission. Direction Up or Down, 1 to 1000 Unified Trading USDT, two decimals, ten pending positions maximum. Returns 1.90 times stake on a win, zero on loss. Ties refund. Insufficient reserve or stale price returns 400.

## Authentication

Bearer JWT or an HMAC-signed Trade API key. Read keys cannot submit this command. See [authentication](/guides/authentication).

**Idempotency-Key is required.** Retrying the same operation must reuse the key and unchanged payload. See [safe retries](/guides/retries).

## Parameters

| Parameter | Location | Required | Meaning |
| --- | --- | --- | --- |
| `Idempotency-Key` | header | Yes | Reuse unchanged for retries of this operation. |

### JSON body

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `direction` | string | Yes | Direction. |
| `stake` | string | Yes | Stake. |

## Behavior

Signed keys require Binary permission. Direction Up or Down, 1 to 1000 Unified Trading USDT, two decimals, ten pending positions maximum. Returns 1.90 times stake on a win, zero on loss. Ties refund. Insufficient reserve or stale price returns 400.

## Request example

Set `NOVCIC_URL=http://127.0.0.1:8081`. Private examples use a current session access token. For commands, create and persist a UUID `REQUEST_ID` once per intent. Placeholder values below are illustrative.

```bash
curl -sS -X POST "$NOVCIC_URL/api/binary" -H "Authorization: Bearer $NOVCIC_TOKEN" -H "Idempotency-Key: $REQUEST_ID" -H 'Content-Type: application/json' --data '{"direction":"Up","stake":"10"}'
```

## Response

Response type: [BinaryTicket](/schemas/BinaryTicket). No envelope or `retCode` wrapper is added.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | string | Yes | Stable identifier for this resource. |
| `reference` | string (uuid) | Yes | Reference. |
| `userId` | string (uuid) | Yes | Owning account UUID. |
| `direction` | string | Yes | Direction. |
| `stake` | string | Yes | Stake. |
| `entry` | string | Yes | Entry. |
| `entryTrade` | string | Yes | Entry trade. |
| `entryTime` | string (date-time) | Yes | Entry time. |
| `openedAt` | string (date-time) | Yes | Opened at. |
| `expiresAt` | string (date-time) | Yes | UTC expiry timestamp. |
| `exit` | string or null | Yes | Exit. |
| `exitTrade` | string or null | Yes | Exit trade. |
| `exitTime` | string (date-time) or null | Yes | Exit time. |
| `settledAt` | string (date-time) or null | Yes | Settled at. |
| `status` | string | Yes | Current lifecycle state. See the relevant guide for transitions. |
| `payout` | string or null | Yes | Payout. |

Illustrative structure (zero values and identifiers are placeholders, not market data):

```json
{
  "id": "0",
  "reference": "11111111-1111-4111-8111-111111111111",
  "userId": "11111111-1111-4111-8111-111111111111",
  "direction": "string",
  "stake": "0",
  "entry": "0",
  "entryTrade": "string",
  "entryTime": "2026-11-03T12:00:00Z",
  "openedAt": "2026-11-03T12:00:00Z",
  "expiresAt": "2026-11-03T12:00:00Z",
  "exit": null,
  "exitTrade": null,
  "exitTime": null,
  "settledAt": null,
  "status": "string",
  "payout": null
}
```

## Errors and recovery

Validation/domain failures return HTTP 400 with `{"error":"..."}`. Authentication may return an empty 401; never assume every error has JSON. A timeout or 5xx can leave the result unknown: retry the same command key, then reconcile account state.  See [errors and limits](/guides/errors).
