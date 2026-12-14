# BinaryMarket

Fields are case-sensitive. Numeric amounts and integer counters are JSON strings; dates are UTC ISO 8601 unless noted. Nullable fields are explicitly marked.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `symbol` | string | Yes | Display symbol; perpetual BTCUSDT is distinct from the spot ID BTCUSDT. |
| `duration` | string | Yes | Duration. |
| `multiplier` | string | Yes | Multiplier. |
| `serverTime` | string (date-time) | Yes | Server time. |
| `points` | SpotPrint[] | Yes |  |

Nested types are defined in the response schema navigation and the [OpenAPI contract](/openapi.json).
