# Open and settled positions

`GET /api/binary`

Signed keys require Binary permission. Returns all pending tickets and up to 50 results by descending ID. Pass next as before until null.

## Authentication

Bearer JWT or an HMAC-signed Read/Trade API key. See [authentication](/guides/authentication).

This endpoint does not use the financial command receipt mechanism.

## Parameters

| Parameter | Location | Required | Meaning |
| --- | --- | --- | --- |
| `before` | query | No | Exclusive ticket ID from next. |

## Behavior

Signed keys require Binary permission. Returns all pending tickets and up to 50 results by descending ID. Pass next as before until null.

## Request example

Set `NOVCIC_URL=http://127.0.0.1:8081`. Private examples use a current session access token. For commands, create and persist a UUID `REQUEST_ID` once per intent. Placeholder values below are illustrative.

```bash
curl -sS -X GET "$NOVCIC_URL/api/binary" -H "Authorization: Bearer $NOVCIC_TOKEN"
```

## Response

Response type: [BinaryPage](/schemas/BinaryPage). No envelope or `retCode` wrapper is added.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `active` | BinaryTicket[] | Yes |  |
| `history` | BinaryTicket[] | Yes |  |
| `next` | string or null | Yes | Next. |

Illustrative structure (zero values and identifiers are placeholders, not market data):

```json
{
  "active": [],
  "history": [],
  "next": null
}
```

## Errors and recovery

Validation/domain failures return HTTP 400 with `{"error":"..."}`. Authentication may return an empty 401; never assume every error has JSON. Read the response status before parsing JSON.  See [errors and limits](/guides/errors).
