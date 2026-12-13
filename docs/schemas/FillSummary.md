# FillSummary

Fields are case-sensitive. Numeric amounts and integer counters are JSON strings; dates are UTC ISO 8601 unless noted. Nullable fields are explicitly marked.

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `time` | string (date-time) | Yes | UTC timestamp; Candle.time is Unix seconds encoded as a string. |
| `instrument` | string | Yes | Instrument. |
| `volume` | string | Yes | Volume. |
| `fee` | string | Yes | Fee. |
| `feeAsset` | string | Yes | Fee asset. |

Nested types are defined in the response schema navigation and the [OpenAPI contract](/openapi.json).
