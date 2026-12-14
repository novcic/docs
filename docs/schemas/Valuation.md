# Valuation

Fields are case-sensitive. Numeric amounts and integer counters are JSON strings; dates are UTC ISO 8601 unless noted. Nullable fields are explicitly marked.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `userId` | string (uuid) | Yes | Owning account UUID. |
| `time` | string (date-time) | Yes | UTC timestamp; Candle.time is Unix seconds encoded as a string. |
| `btc` | string | Yes | Btc. |
| `usdt` | string | Yes | Usdt. |
| `index` | string or null | Yes | Index. |
| `equity` | string or null | Yes | Legacy RiskSnapshot alias of marginBalance; on AccountAsset, signed coin equity including unsettled cash and mark-based P&L/option value. |
| `unrealized` | string or null | Yes | Unrealized. |
| `earn` | string or null | Yes | Earn. |
| `amm` | string or null | Yes | Amm. |

Nested types are defined in the response schema navigation and the [OpenAPI contract](/openapi.json).
