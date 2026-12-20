# Attributes list

| Attribute | Meaning | Supplied by | Required | Visibility |
| --- | --- | --- | --- | --- |
| `generatedAt` | Health snapshot timestamp | System | Always | Developer aggregate |
| `database.ok` | Database check result | System | Always | Developer aggregate |
| `database.latencyMs` | Database response latency | System | Always | Developer aggregate |
| `requests.errorRate` | Recorded errors divided by requests | System | Always | Developer aggregate |
| `maintenance` | Public maintenance state | System | Always | Developer and operator |
| `commit` | Available release commit | Hosting provider | Optional | Developer |

Customer personal data is excluded from the health response.
