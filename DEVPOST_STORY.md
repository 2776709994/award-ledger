**Live site:** https://2776709994.github.io/award-ledger/  
**Source code (Apache 2.0):** https://github.com/2776709994/award-ledger  
**Public manifest:** https://2776709994.github.io/award-ledger/agent-manifest.json  
**Network definition:** https://2776709994.github.io/award-ledger/awards.network.json

## Inspiration

Prize directories make it easy to start, but hard to trust the headline number. While checking open competitions ourselves, we found that Devpost's summary badge labeled **$33,001 in cash** for ForgeHacks December 2026, while the organizer's official prize footnotes state first place pays **$93 cash** and second place **$0 cash**. Another competition labeled **$15,000 in cash** allocates enterprise API credits rather than direct cash payouts. Meanwhile, one $66,000 program's directory tag said "all countries/territories, excluding standard exceptions" while section 3 of its official rules restricted residency to a European/North American whitelist that excludes mainland China.

Humans misread these fine-print differences, and an AI agent reading a directory card blindly will repeat them. **Award Ledger** turns rule-checked cash facts, credit distinctions and eligibility gates into one structured source consumed both by people on the page and by browser agents.

## What it does

- **Verified cash vs headline cards.** Each card shows verified cash pool, first-prize cash, advertised headline when different, non-cash credit notes (e.g., cloud/Tavily/Otari credits), UTC-exact deadlines displayed in Beijing time (UTC+8), eligibility notes and direct links to the organizer page and official rule evidence. Snapshot verified 2026-12-25 across 7 live competitions.
- **Human filters.** Filter to "Prototype without sponsor account" vs "Account/setup needed first", open deadlines only, or "Verified cash only".
- **Grounded browser agent.** An `award_reader` agent runs locally in the visitor's browser and answers questions by calling the site's read-only `list_challenges` and `get_challenge` tools (`website_list_challenges` / `website_get_challenge`), citing official rules links and flagging cash-vs-headline and country/student mismatches.
- **Cross-site agent calls.** A public action bridge (`bridge/bridge-actions.js` and `bridge/action-bridge.html`) shares the two read-only tools with other agentic websites (`callerOrigins: ["*"]` for public non-personal facts), so another agent's site can query our verified prize data directly.
- **Open source reuse.** All site code is Apache 2.0. The dataset module (`ledger.js`) is a pure JavaScript module shared unchanged by the UI, page tools, Node tests and bridge, so other developers can fork or extend the verified dataset.

## How it meets the Open Agentic Web specification

Built with the official `cognizant-ai-labs/agentic-web` repository (commit `d6d1591`, Apache 2.0). `runtime/` is copied unchanged and `awards.hocon` is compiled with the official `build_network.mjs` builder (passes `--check`).

- **Static HTTPS conformance:** `deployment.mode` is `"static"` on GitHub Pages. Public `agent-manifest.json` declares network name/front_man/HOCON JSON path, `links.json` is public, and all manifest/network/runtime endpoints return HTTP 200 with `Access-Control-Allow-Origin: *` verified from a cross origin.
- **Tenet 1 — common representation:** HOCON-authored Neuro SAN network compiled to resolved JSON with function description, instructions and JSON Schema-compatible local action schemas (`additionalProperties: false`).
- **Tenet 2 — browser execution & composition:** Network runs in the browser via the unmodified official runtime. Registered site actions read website data on the page, and the action bridge supports calls from other agent origins. Peer policy is closed with an empty `allowed_peers` list for external network loading, preventing unexpected external network execution.
- **Tenet 3 — pluggable inference & key isolation:** Default BYOK preset uses an OpenAI-compatible Qwen endpoint (`https://dashscope.aliyuncs.com/compatible-mode/v1`, model `qwen-flash`); visitors can also switch router/model or use the runtime's built-in OAuth "Connect with Otari" / "Connect with OpenRouter" buttons. Visitor keys are stored only in browser localStorage. We verified in a real browser session on the public GitHub Pages URL that requests carrying `Authorization` headers went exclusively to `dashscope.aliyuncs.com` and the key string never appeared in the page HTML.

## Verification

- `node --test tests/ledger.test.mjs`: 4 tests passing (cutoff boundary at exact UTC millisecond, cash vs headline/credit distinction, scope/cashOnly filters and invalid-input rejection, fuzzy challenge-ID lookup).
- Official `build_network.mjs ... --check` passes (generated network JSON, discovery files, `bridge/agent-manifest.json` up to date; runtime byte-identical to upstream).
- Local Playwright Chrome checks at 1280px and 360px passed: card counts and filter toggles, assistant runtime boot, bridge page HTTP 200 and zero horizontal overflow or page errors.
- Live BYOK end-to-end run on `https://2776709994.github.io/award-ledger/`: configured `qwen-flash` via BYOK, asked about ForgeHacks December 2026, observed a real LLM badge and a grounded model answer reporting `$93` verified cash vs the `$33,001` headline, student-only gate and Beijing-time cutoff with a rules link. Credential audit passed (Authorization only to `dashscope.aliyuncs.com`). Key-checking details have not been user-tested with a non-technical audience.

## Built with

HTML, CSS, vanilla JavaScript ES modules, Neuro SAN HOCON network schema, Cognizant `agentic-web` browser runtime and `build_network.mjs` builder, OpenAI-compatible LLM tool calling (DashScope Qwen for testing; BYOK compatible with Otari/OpenRouter and other routers), GitHub Pages, Python Playwright and Node.js test runner.
