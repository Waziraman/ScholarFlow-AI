# MCP Setup & Verification Report

Generated during autonomous environment configuration for **CSC Scholarship Agent**.

---

## Status Definitions

| State | Meaning |
| :--- | :--- |
| **CONFIGURED** | Server entry is written in workspace `.agents/mcp_config.json` (or active global Antigravity config) using the supported Antigravity schema. |
| **CONNECTED** | Antigravity language server has established a Streamable HTTP session and exposed the server's tools to the active agent session. |
| **AUTHENTICATED** | Valid free-tier / OAuth / API session verified against the remote service (zero paid subscriptions or overages). |
| **TESTED** | Live MCP tool call executed successfully in this session with verified response output. |

---

## 1. Firecrawl MCP

| Field | Value |
| :--- | :--- |
| **Server Name** | `firecrawl` |
| **Official Website** | https://www.firecrawl.dev/ |
| **Official Endpoint** | `https://mcp.firecrawl.dev/v2/mcp` (Streamable HTTP) |
| **Configuration Location** | Workspace: `.agents/mcp_config.json` (and active in current Antigravity session) |
| **Authentication Method** | Authenticated session already active in Antigravity IDE; workspace entry configured without hardcoded secrets |
| **Free-Tier Status** | Verified Free Plan: **916 / 1,000 monthly credits remaining** (billing period `2026-12-09` to `2027-01-09`) |
| **CONFIGURED** | **YES** |
| **CONNECTED** | **YES** (31 lazy-loaded tools exposed in session) |
| **AUTHENTICATED** | **YES** |
| **TESTED** | **YES** |

### Available Tools (Verified in `C:\Users\PMLS\.gemini\antigravity\mcp\firecrawl\`)

- Core Web Tools: `firecrawl_scrape`, `firecrawl_map`, `firecrawl_search`, `firecrawl_crawl`, `firecrawl_check_crawl_status`, `firecrawl_agent`, `firecrawl_agent_status`, `firecrawl_interact`, `firecrawl_interact_stop`, `firecrawl_parse`
- Monitoring & Usage: `firecrawl_credit_usage`, `firecrawl_monitor_create`, `firecrawl_monitor_list`, `firecrawl_monitor_get`, `firecrawl_monitor_update`, `firecrawl_monitor_delete`, `firecrawl_monitor_run`, `firecrawl_monitor_checks`, `firecrawl_monitor_check`
- Research & Domain Tools: `firecrawl_research_search_papers`, `firecrawl_research_inspect_paper`, `firecrawl_research_related_papers`, `firecrawl_research_read_paper`, `firecrawl_research_lookup_protein`, `firecrawl_developer_search`, `firecrawl_gov_search`
- Alexandria & Entities: `alexandria_library_search`, `alexandria_library_read`, `people_company_search`, `people_company_enrich`, `jobs_search`
- Feedback & Skills: `firecrawl_save_skill`, `firecrawl_search_feedback`, `firecrawl_feedback`

### Test Results

1. `firecrawl_credit_usage` (`{"view": "current"}`) → Succeeded. Returned `remainingCredits: 916`, `planCredits: 1000`.
2. `firecrawl_scrape` (`{"url": "https://context7.com/get-started.md"}`) → Succeeded (`statusCode: 200`, `creditsUsed: 1`).
3. `firecrawl_scrape` (`{"url": "https://antigravity.google/docs/subagents.md"}`) → Succeeded (`statusCode: 200`, `creditsUsed: 1`).
4. `firecrawl_scrape` (`{"url": "https://antigravity.google/docs/mcp.md"}`) → Succeeded (`statusCode: 200`, `creditsUsed: 1`).

### Remaining User Action

- None. Firecrawl MCP is fully operational on the Free Plan.

---

## 2. Context7 MCP

| Field | Value |
| :--- | :--- |
| **Server Name** | `context7` (and Antigravity Marketplace plugin `antigravity-plugins-partners/plugin/context7` exposing `context7_context7`) |
| **Official Website** | https://context7.com/ |
| **Official Endpoint** | `https://mcp.context7.com/mcp` (standard) / `https://mcp.context7.com/mcp/oauth` (OAuth 2.0 Streamable HTTP per https://context7.com/docs/howto/oauth) |
| **Configuration Location** | Workspace: `.agents/mcp_config.json` (`serverUrl`: `https://mcp.context7.com/mcp/oauth`) + installed Antigravity Marketplace plugin `context7` |
| **Authentication Method** | Antigravity plugin / OAuth-backed Context7 MCP connection (zero hardcoded API keys) |
| **Free-Tier Status** | Free plan (1,000 monthly API calls; no paid subscription activated) |
| **CONFIGURED** | **YES** |
| **CONNECTED** | **YES** (2 eager-loaded tools exposed in session) |
| **AUTHENTICATED** | **YES** |
| **TESTED** | **YES** |

### Available Tools (Verified in Active Session)

- `resolve-library-id` (`mcp_context7_context7_resolve-library-id`)
- `query-docs` (`mcp_context7_context7_query-docs`)

### Test Results

1. `resolve-library-id` (`{"libraryName": "motion", "query": "Motion for React MotionConfig reducedMotion and whileInView viewport"}`) → Succeeded. Returned `/websites/motion_dev` (4,441 snippets, High reputation) and `/motiondivision/motion` (4,621 snippets, High reputation).
2. `query-docs` (`{"libraryId": "/websites/motion_dev", "language": "TypeScript", "query": "MotionConfig reducedMotion user React example"}`) → Succeeded. Confirmed `<MotionConfig reducedMotion="user">` from `motion/react` disables transform and layout animations while preserving opacity/color transitions.

### Remaining User Action

- None. Both Firecrawl MCP and Context7 MCP are configured, connected, authenticated, and tested.
