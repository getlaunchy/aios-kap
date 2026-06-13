# Connections

Registry of every system your AIOS can reach. Filled by `/onboard` from Q4-Q7 answers; expanded over time as you wire new tools. `/audit` checks this file for domain coverage and freshness.

| # | Domain | Tool | Mechanism | Auth | Last checked |
|---|---|---|---|---|---|
| 1 | Revenue / Financials | Stripe | not yet connected | — | — |
| 2 | Customer interactions | Gmail, WhatsApp, phone, SMS, Instagram | not yet connected | — | — |
| 3 | Calendar | Google Calendar, inferred from Gmail | not yet connected | — | — |
| 4 | Communication | Gmail, WhatsApp, phone, SMS, Instagram | not yet connected | — | — |
| 5 | Project / task tracking | Obsidian local vault at `/Users/kapilarora/Documents/Obsidian Vault/OS-Kaps` | local files | local filesystem | 2026-06-12 |
| 6 | Meeting intelligence | Google Drive, local folders, task lists | not yet connected | — | — |
| 7 | Knowledge / files | Obsidian local vault, Google Drive, local folders | local files for Obsidian; other sources not yet connected | local filesystem for Obsidian | 2026-06-12 |

**Mechanism options:** `mcp` (MCP server), `script` (Python/Bash hitting an API, in `scripts/`), `export` (CSV/JSON dump pipeline), `key+ref` (`.env` key + `references/{tool}-api.md` guide), `not yet connected`.

When you wire a new tool, also save `references/{tool}-api.md` capturing endpoints, auth flow, and common queries — researched-once-saved-forever.
