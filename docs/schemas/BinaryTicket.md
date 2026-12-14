# BinaryTicket

Fields are case-sensitive. Numeric amounts and integer counters are JSON strings; dates are UTC ISO 8601 unless noted. Nullable fields are explicitly marked.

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

Nested types are defined in the response schema navigation and the [OpenAPI contract](/openapi.json).
