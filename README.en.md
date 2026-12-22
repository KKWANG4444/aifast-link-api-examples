# AIFast Link: LLM API cost calculator and integration examples | Stable, Full-Weight Relay (www.aifast.link)

[简体中文](README.md) · [**Sign up & create API Key**](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_signup_top) · [Live model catalog](https://www.aifast.link/pricing?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_pricing_top) · [Online cost calculator](https://docs.aifast.link/en/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_calculator) · [Get started](https://docs.aifast.link/en/start/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_start)

[Download cost and SDK examples](https://github.com/KKWANG4444/aifast-link-api-examples/releases/latest) · [Token cost formula and input fields](docs/en/token-cost.md)

**Catalog sync (2026-12-22):** Rechecked public Link catalog entries for Claude Opus 5.6 (`claude-opus-5-6`), Claude Sonnet 5.6 (`claude-sonnet-5-6`), GPT-6.3 Astra (`gpt-6.3-astra`), plus GPT-6.2 Astra / Sol and Gemini 4 Carbon / Hydrogen. The key-free catalog snapshots below retain their original capture dates; listing a model does not prove account access, a successful call or plan eligibility.

**Try it without downloading:** [Open the $17.05 public example in your browser](https://docs.aifast.link/en/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_example#cost-example). It uses the same inputs as the offline token example below. No signup or API key required. This is an illustrative result, not a Link price quote; the shared link contains no user inputs.

A dedicated public example repository for **AIFast Link (`www.aifast.link`)**, covering only `www.aifast.link` and `docs.aifast.link`. This is not an official project of OpenAI, Anthropic or Google. [Verify the Link website, developer docs and API address](https://docs.aifast.link/en/reference/platform-facts/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_platform_facts#aifast-link-official-docs).

**AIFast Link** is a **stable, full-weight, non-degraded LLM API relay** providing native protocol passthrough for GPT, Claude (including Claude Code and Max-tier long-context coding workflows), and Gemini across dedicated stable and discounted groups. Estimate token costs, account for **billed retries**, and compare pay-as-you-go with daily-allowance monthly plans before choosing a configuration. GPT / Claude plans apply to specified groups. **Do not assume those plans include the separate Gemini group.**

**Popular model catalog pages:** [GPT-6.3 Astra](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_astra63) ([Setup Guide](https://docs.aifast.link/en/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_gpt63_guide)) · [GPT-6.2 Astra](https://www.aifast.link/pricing/gpt-6.2-astra?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_astra) · [Claude Opus 5](https://www.aifast.link/pricing/claude-opus-5?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_opus5) · [Claude Opus 5.6](https://www.aifast.link/pricing/claude-opus-5-6?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_opus56) · [Claude Sonnet 5.6](https://www.aifast.link/pricing/claude-sonnet-5-6?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_sonnet56) · [Claude Sonnet 5.5](https://www.aifast.link/pricing/claude-sonnet-5-5?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_sonnet55) · [Gemini 4 Neon](https://www.aifast.link/pricing/gemini-4-neon?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_gemini4neon)

Link lists Claude Opus 5.6 (`claude-opus-5-6`) and Claude Sonnet 5.6 (`claude-sonnet-5-6`) in the stable and dedicated Claude Code groups. Compare input, output, caching and retries for the same task and group. Verify plan coverage against your usage records. [Claude 5.6 group and endpoint checks](https://docs.aifast.link/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=claude56-examples-en#claude-5-6)

## Copy-paste minimal configs (Claude Code / Codex / Python SDK)

**Claude Code (`claude-sonnet-5-6` / `claude-opus-5-6`, do not append `/v1`):**

```bash
export ANTHROPIC_BASE_URL="https://www.aifast.link"
export ANTHROPIC_AUTH_TOKEN="YOUR_AIFAST_LINK_API_KEY"
export ANTHROPIC_MODEL="claude-sonnet-5-6"
```

**Codex CLI (`gpt-6.3-astra`, `~/.codex/config.toml`):**

```toml
model_provider = "aifast_link"
model = "gpt-6.3-astra"
[model_providers.aifast_link]
name = "AIFast Link"
base_url = "https://www.aifast.link/v1"
wire_api = "responses"
requires_openai_auth = true
```

> Before rolling out to production, run a temporary capped key through the [AIFast Link online model quality check](https://docs.aifast.link/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_check) and review [pay-as-you-go vs. 30-day monthly plan rules](https://docs.aifast.link/en/payment/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_billing_top).

## Run locally without a key

Node.js 22 or newer. No packages to install, no account required, no network access or paid model calls in the calculator or tests.

Without Git, download the ZIP above, extract it, then run the same `node` commands from that directory.

```bash
git clone https://github.com/KKWANG4444/aifast-link-api-examples.git
cd aifast-link-api-examples
node scripts/cost.mjs token examples/token-cost.json
node scripts/cost.mjs plan examples/monthly-plan.json
node scripts/cost.mjs plan examples/monthly-plan-overage.json
node scripts/plan-scenarios.mjs
node --test
```

All fixtures are **illustrative inputs, not current offers**:

| Example | Expected result |
| --- | --- |
| 1,000 tasks, 3,000 input / 800 output tokens, $2.50 / $10 per million tokens, 10% billed retries | $17.05 total |
| CNY 200 plan, 20 daily Credits, 20 active days using 10 Credits/day, CNY 12/day pay-as-you-go | CNY 240 pay-as-you-go versus CNY 200 plan |
| Same plan but 25 Credits/day, confirmed wallet fallback at CNY 0.70/Credit | CNY 270 including overages, more than pay-as-you-go |

The scenario command outputs 12 sets of inputs and results for 0 / 5 / 20 / 30 active days. If overages cannot fall back to the wallet, `planTotal` is `null`: the plan cannot cover the full workload.

Replace fixture values with your own prices and usage. No currency conversion is performed. Plan inputs are cash costs in CNY; Credits are internal usage units, not USD or a fixed token quantity.

The token example uses one input rate and one output rate. It does not automatically separate cache reads, cache writes, long-context tiers or tool fees. Reconcile those categories separately instead of treating this estimate as a complete bill.

## Practical guides

**GPT-6.3 Astra (`/v1/responses` & Codex CLI):** Exact model ID `gpt-6.3-astra`, supporting `/v1/responses` (`reasoning.effort`), `/v1/chat/completions`, and Codex CLI `wire_api = "responses"` with `base_url = "https://www.aifast.link/v1"`. [GPT-6.3 Astra integration guide](https://docs.aifast.link/en/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_gpt63_card) · [GPT-6.3 Astra pricing & groups](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_gpt63_pricing)

**GPT-6.2 Astra / Sol are listed on Link:** exact IDs are `gpt-6.2-astra` and `gpt-6.2-sol`. The public catalog checked on November 18, 2026 lists Codex stable and dedicated groups with the `openai` endpoint declaration. This is not proof of a successful call, Responses support or plan eligibility. [Setup and group checks](docs/en/gpt62-api.md) · [Link model details and configuration](https://docs.aifast.link/en/providers/openai-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_gpt62#gpt-6-2).

**Which endpoint should I enter in Hermes Agent?** Set `api` to `https://www.aifast.link/v1` in the [named provider template](docs/en/hermes-agent.md). Run `node scripts/hermes-config.mjs` from the repository root and compare its `expectedRequestUrl` with the path in your Hermes log. The checker reads the template locally and needs no key. [Compare the example output](https://docs.aifast.link/en/tools/hermes-agent/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_hermes_path#template-output) · [Troubleshoot a 401 on the correct path](https://docs.aifast.link/en/tools/hermes-agent/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_hermes_auth#auth-check).

**curl works but the SDK fails?** [Inspect requests offline with the official Node SDK](docs/en/api-setup.md#sdk-request-fixture) and compare Chat `messages` with Responses `input`. If you get HTTP 200 but your program finds no text, [see where the same text appears in each JSON response](https://docs.aifast.link/en/reference/api-compatibility/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_sdk_response#response-shape-check). The examples need no key. Installing the SDK requires internet access.

**Is an API monthly plan actually cheaper?** [Compare 5 / 20 / 30 active days and overages in one command](docs/en/monthly-plan-vs-payg.md#compare-scenarios), including workloads that cannot be covered without wallet fallback. These are illustrative inputs, not a savings guarantee.

- [Claude Code Base URL, credential-free templates and 401 checks](docs/en/claude-code.md): resolve old settings, verify Messages paths, and review the public claude-fable-5-2 group record before choosing a Link plan.
- [Gemini API setup with offline model-ID checks and a request template](docs/en/gemini-api.md): review the public gemini-4-carbon / gemini-4-hydrogen group records, choose the protocol, keep provider keys separate and reconcile tiered billing before scaling usage.
- [Downloadable Codex provider, profile and file-task checks](docs/en/codex-provider.md): keep your default provider, isolate the Link key, and diagnose 401, Responses paths and empty `git diff` results. Offline checks are not a live model test.
- [Token cost formula, billed retries and cache limits](docs/en/token-cost.md): field definitions and a reproducible $17.05 example.
- [OpenAI compatible API and SDK troubleshooting](docs/en/api-setup.md): Base URL, curl-versus-SDK differences, unsupported parameters, Codex Responses, Claude Code Messages and Gemini scope.
- [OpenAI-compatible API scope and endpoint limits](https://docs.aifast.link/en/topics/openai-compatible/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_compatibility): compare protocol paths and compatibility boundaries before switching clients.
- [Model not found after a catalog change](https://docs.aifast.link/en/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_model_not_found#catalog-id-change): check the model ID, key access, endpoint and final request URL.
- [Codex custom provider setup](https://docs.aifast.link/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_codex): configure `config.toml`, the Responses API and tool-call checks.
- [Monthly plan versus pay-as-you-go](docs/en/monthly-plan-vs-payg.md): active days, daily limits, overages and idle time.
- [401 / 404 / 429 / streaming troubleshooting](docs/en/troubleshooting.md): isolate authentication, paths, quotas and interruptions.

### Exact Error Message Lookup

| Verbatim Error String | Likely Cause | Dedicated Fix Guide |
| --- | --- | --- |
| `unexpected status 401 unauthorized: incorrect api key provided:` | Stale env var or mismatched key for Codex / SDK / CLI | [401 invalid_api_key guide](https://docs.aifast.link/en/troubleshooting/401-invalid-api-key/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_err_401) |
| `model not found` | Wrong model ID, token group access, or `/v1/v1` path | [model not found checklist](https://docs.aifast.link/en/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_err_mnf) |
| `stream disconnected before completion: bad gateway` | Long-running SSE drop, proxy buffering, or read timeout | [502 stream disconnected guide](https://docs.aifast.link/en/troubleshooting/502-stream-disconnected/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_err_502) |
- [Live model pricing](https://www.aifast.link/pricing?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_pricing) and [plan rules](https://docs.aifast.link/en/payment/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_payment): confirm eligibility before paying.

The OpenAI-compatible base is `https://www.aifast.link/v1`; Claude Code uses the origin `https://www.aifast.link` before the client appends its Messages path. Do not append `/v1` twice. Verify model access, protocol, streaming and tool calls independently.

For 100 planned tasks and 8 retries of which only 3 were billed, enter **3%**, not 8%. Each retry is assumed to have the same input/output token counts and unit prices as one planned task. Calculate different usage separately. Zero without logs is provisional, not evidence of zero retry cost.

## Verification and support

Public Link docs and catalog checked on 2026-10-14. Catalog presence does not establish availability for your key, model identity or a reliability SLA. This repository has not performed authenticated paid calls or charge verification. CI checks offline behavior and content boundaries only.

Report reproducible tool problems in [Issues](https://github.com/KKWANG4444/aifast-link-api-examples/issues). Never post keys, cookies, payment details or raw request logs. For account or billing questions use [Link support](https://www.aifast.link/customersupport?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_en_support).
