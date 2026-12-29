# Award Ledger

An open agentic website for **Cognizant's Open Agentic Web Challenge** that checks prize competitions' official rules and separates **verified cash** from **advertised headlines, service credits and eligibility traps**.

Live site: https://2776709994.github.io/award-ledger/

## Why this exists

A Devpost directory badge labeled `$33,001 in cash` can correspond to official prize rules where first place pays **$93 cash** and second place **$0** (ForgeHacks December 2026). Another hackathon advertises `$15,000 in cash` while its prize footnotes allocate only platform/API credits (Zyrelyx). Still others have residency whitelists in section 3 that exclude mainland China while the directory's generic tag says "all countries/territories".

Award Ledger publishes a snapshot of rules checked on **2026-12-25** through **2026-12-29** (16 challenges across USD and CNY, with per-record verification dates) in two forms from one source of truth:

1. A responsive card interface for humans, with a currency-separated summary strip and filters for prototype-without-sponsor-account vs account-first, open deadlines only, verified cash only, headline traps only and confirmed mainland-China eligibility.
2. A browser-run agent network (`awards.network.json` built from `awards.hocon` with the official Cognizant builder) with read-only site actions (`list_challenges`, `get_challenge`, `summarize_ledger`) and a cross-site action bridge (`bridge/bridge-actions.js`) that lets other agentic websites query the same public facts and computed totals.

## Open agentic web conformance

- Standard static HTTPS hosting (GitHub Pages), `deployment.mode: "static"`.
- Public `agent-manifest.json`, resolved `awards.network.json`, `links.json` and the official browser runtime in `runtime/` (copied unchanged from `cognizant-ai-labs/agentic-web` skill runtime).
- Network-to-page interaction via registered site actions executed by the page's module, and cross-site read calls via the bridge.
- Pluggable inference (BYOK): the visitor chooses an OpenAI-compatible provider URL, model and API key in the assistant's AI model settings. The runtime's built-in provider presets (Otari, OpenRouter) and OAuth Connect buttons are also available. Visitor keys are stored only in origin-scoped browser localStorage and sent only to the selected inference router; no publisher key is embedded in this static bundle.

## Local development and verification

Requires Node.js and (for browser checks) Python with Playwright plus Chrome.

Serve locally with the official static server script from the `agentic-web` skill (`skills/agentify-website/scripts/serve_site.mjs`):

```bash
node <path-to-skill>/scripts/serve_site.mjs . --host 127.0.0.1 --port 8791
```

Run unit tests and use the official `build_network.mjs` (from the same skill `scripts/` folder) to check generated files:

```bash
node --test tests/ledger.test.mjs
node <path-to-skill>/scripts/build_network.mjs awards.hocon --manifest agent-manifest.json --check
```

`verify_site.py` drives real Chrome to verify card filtering, the cash-only toggle hiding zero-cash pools, assistant runtime boot, cross-origin bridge load and 360px mobile layout without horizontal overflow.

## Official partner interoperability check

Verified against the live GitHub Pages deployment with the upstream `skills/agentify-website/scripts/check_partner.mjs` script from an external caller origin (`--origin https://partner.example`): all public manifest, resolved network JSON, `links.json`, bridge HTML/manifest/module and `runtime/action-bridge.js` loaded HTTP 200 with CORS headers, and the checker exited `OK` ("can be called").

## Credits and license

Apache License 2.0 (see `LICENSE`). Browser runtime, build scripts and bridge templates come from Cognizant AI Lab's [`agentic-web`](https://github.com/cognizant-ai-labs/agentic-web) open-source project (Apache 2.0), used unchanged in `runtime/`. Prize facts are snapshots from public official rules linked on each card.
