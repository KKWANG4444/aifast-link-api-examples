# Link API: model not found, 401, 404, 429 and interrupted streams

[Home](../../README.en.md) · [简体中文](../troubleshooting.md)

| Symptom | Check first | Do not assume |
| --- | --- | --- |
| `unexpected status 401 unauthorized: incorrect api key provided:` | Check whether Codex or SDK loads a stale env var or another provider key; test `/v1/models` with `curl` first | Do not auto-retry on 401 or publish full keys |
| 401 | Link key validity, protocol-specific authentication, disabled keys | Authentication failure is not proof of an outage |
| 404 or HTML | Final path, duplicated `/v1`, website URL versus API URL | Replacing keys cannot repair a wrong path |
| Model not found | Exact account-visible ID and eligible group | A public listing does not grant every key access |
| 429 | Balance, daily allowance, concurrency, rate limits and error details | Do not retry indefinitely or assume rate limiting alone |
| 502 / 503 / timeout | Request ID, gateway status and billing records | Client timeout does not prove no execution or no charge |
| `stream disconnected before completion: bad gateway` | Compare short `stream: false` vs `stream: true` requests, check last SSE event and layered timeouts | A single dropped stream is not proof of model downgrade |
| Interrupted SSE | Client version, proxy timeout, completion event and final usage | Partial output is not a completed task |

Use bounded retries with backoff. Inspect usage and request status after timeouts to avoid duplicate charges. Remove credentials, cookies, private prompts and account details before sharing diagnostics.

## Model not found: check the ID, key access and protocol

`model not found` can mean an incorrect ID, an unavailable group for the key, or an unsupported protocol. HTTP 404 alone does not identify the cause. Repeating the same request will not fix those settings.

Which request failed: listing models or generating a response? For a model-list error, start with the [three key-free requests and their observed results](https://docs.aifast.link/en/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=route_checks_en#route-or-model). The Docs host returned HTML 404, the repeated path returned JSON 404, and the correct URL returned JSON 401 without a key. None of the requests named a model.

**Try an older model ID offline.** From the repository root, run the two commands below against the same synthetic list. The first returns `found: false` (exit 2) and the second returns `found: true` (exit 0). Compare this with [the dated Link catalog change and the checks for your own key](https://docs.aifast.link/en/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=catalog_change_en#catalog-id-change).

```bash
node scripts/check-model.mjs examples/gemini/models.demo.json gemini-2.5-flash
node scripts/check-model.mjs examples/gemini/models.demo.json gemini-3.8-flash
```

1. **Check the actual request URL.** The OpenAI-compatible base is `https://www.aifast.link/v1`. Avoid `/v1/v1`; if the response is HTML, check for a documentation URL, a website route or a duplicated endpoint.
2. **Inspect the model list with the same failing key.** Use the [bounded model-list request in the setup guide](api-setup.md) to read `/v1/models`, then compare the exact ID, case and suffix. Do not post the key in an Issue or substitute another account's model list.
3. **If the model is absent, check the group instead of guessing aliases.** Confirm key permissions, group selection and plan eligibility. Gemini uses a separate group; a GPT / Claude plan does not imply Gemini access. A 401 from the list is an authentication error, not an empty model list.
4. **If the model is present, check the protocol.** Codex uses Responses, Claude Code uses Messages, and compatible chat clients commonly use Chat Completions. A listed ID does not establish support for all three. A successful `/v1/models` request does not verify generation or tool calls.
5. **Keep useful, redacted evidence.** Record the client version, request path, model ID, HTTP status, error code and request ID for Link support. Do not publish keys, authorization headers, private prompts or complete account responses. Retrying generation may incur charges.

[Link model-not-found checklist](https://docs.aifast.link/en/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=errors_en_model_not_found) · [Protocol compatibility matrix](https://docs.aifast.link/en/reference/api-compatibility/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=errors_en_protocols)

[Base URL checker](https://docs.aifast.link/en/tools/base-url-checker/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=errors_en_baseurl) · [401 invalid API key guide](https://docs.aifast.link/en/troubleshooting/401-invalid-api-key/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=errors_en_401) · [502 stream disconnected guide](https://docs.aifast.link/en/troubleshooting/502-stream-disconnected/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=errors_en_502) · [Link troubleshooting guide](https://docs.aifast.link/en/troubleshooting/api-errors/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=errors_en_guide)
