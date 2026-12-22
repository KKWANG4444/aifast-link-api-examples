# AIFast Link：GPT / Claude / Gemini API 接入与成本算例｜满血稳定、不降质大模型 API 中转（www.aifast.link）

[English](README.en.md) · [**注册并获取 API Key**](https://www.aifast.link/sign-up?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_signup_top) · [实时模型广场](https://www.aifast.link/pricing?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_pricing_top) · [在线成本计算器](https://docs.aifast.link/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_calculator) · [Link 开始使用](https://docs.aifast.link/start/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_start)

[下载成本算例与 SDK 示例](https://github.com/KKWANG4444/aifast-link-api-examples/releases/latest) · [Token 成本公式与输入字段](docs/token-cost.md)

**目录同步（2026-12-22）：** 已复核 Link 公开目录包含 Claude Opus 5.6（`claude-opus-5-6`）、Claude Sonnet 5.6（`claude-sonnet-5-6`）、GPT-6.3 Astra（`gpt-6.3-astra`），以及 GPT-6.2 Astra / Sol 与 Gemini 4 Carbon / Hydrogen 的公开入口。下方无密钥目录快照仍保留各自原始采集日期；目录存在不等于账号权限、调用成功或套餐适用。

**无需下载，先复算一次：** [在浏览器打开 17.05 美元公开演示](https://docs.aifast.link/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_example#cost-example)。与下方离线 Token 算例使用相同参数；不需要注册或 API Key。金额是演示结果，不是 Link 报价，分享链接不包含用户输入。

这是 **AIFast Link（`www.aifast.link`）的独立公开示例仓库**，仅对应 `www.aifast.link` 和 `docs.aifast.link`，不是模型厂商官方项目。[核对 Link 官网、官方文档与 API 地址](https://docs.aifast.link/reference/platform-facts/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_platform_facts#aifast-link-official-docs)。

**AIFast Link** 定位为面向开发者的**满血、稳定、不降质大模型 API 中转平台**，通过原厂协议透传提供 GPT、Claude（适配 Claude Code 与 Max 级长上下文编程）及 Gemini API 接入，细分**稳定分组、专属分组与特价分组**，支持按量使用和指定分组的 GPT / Claude 月卡。这里帮助你先核对接口、权限和完整任务成本，再选择方案。**Gemini 使用独立分组，不能默认包含在 GPT / Claude 月卡中。**

**热门模型直达（核对分组、接口与实时价格）：** [GPT-6.3 Astra](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_astra63)（[接入专题](https://docs.aifast.link/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_gpt63_guide)） · [GPT-6.2 Astra](https://www.aifast.link/pricing/gpt-6.2-astra?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_astra) · [Claude Opus 5](https://www.aifast.link/pricing/claude-opus-5?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_opus5) · [Claude Opus 5.6](https://www.aifast.link/pricing/claude-opus-5-6?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_opus56) · [Claude Sonnet 5.6](https://www.aifast.link/pricing/claude-sonnet-5-6?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_sonnet56) · [Claude Sonnet 5.5](https://www.aifast.link/pricing/claude-sonnet-5-5?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_sonnet55) · [Gemini 4 Neon](https://www.aifast.link/pricing/gemini-4-neon?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_gemini4neon)

Claude Opus 5.6（`claude-opus-5-6`）和 Claude Sonnet 5.6（`claude-sonnet-5-6`）均列在 Link 的 Claude Code 稳定、专属分组。对比成本时固定分组和任务，分别记录输入、输出、缓存和重试。月卡是否抵扣要看套餐和实际用量记录。 [Claude 5.6 分组与接口核对](https://docs.aifast.link/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=claude56-examples-zh#claude-5-6)

## 1 分钟复制可用配置（Claude Code / Codex / OpenAI SDK）

**Claude Code（`claude-sonnet-5-6` / `claude-opus-5-6`，注意不要加 `/v1`）：**

```bash
export ANTHROPIC_BASE_URL="https://www.aifast.link"
export ANTHROPIC_AUTH_TOKEN="你的_AIFast_Link_API_Key"
export ANTHROPIC_MODEL="claude-sonnet-5-6"
```

**Codex CLI（`gpt-6.3-astra`，`~/.codex/config.toml`）：**

```toml
model_provider = "aifast_link"
model = "gpt-6.3-astra"
[model_providers.aifast_link]
name = "AIFast Link"
base_url = "https://www.aifast.link/v1"
wire_api = "responses"
requires_openai_auth = true
```

**Python OpenAI SDK（`https://www.aifast.link/v1`）：**

```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://www.aifast.link/v1", api_key=os.environ["AIFAST_LINK_API_KEY"])
resp = client.responses.create(model="gpt-6.3-astra", input="用一句话说明 HTTP 429 退避策略")
print(resp.output_text)
```

> 正式接入前建议先用临时限额 Key 打开 [AIFast Link 在线模型质量检测](https://docs.aifast.link/model-check/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_check) 核对协议、SSE 与工具调用，并在 [按量与 30 天月卡计费说明](https://docs.aifast.link/payment/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_billing_top) 确认适用分组。

## 先解决一个具体问题

**Hermes 自定义端点填哪个地址？** 使用[命名 Provider 模板](docs/hermes-agent.md)时，`api` 填 `https://www.aifast.link/v1`。在仓库根目录运行 `node scripts/hermes-config.mjs`，将输出的 `expectedRequestUrl` 与 Hermes 实际请求路径对照。检查器只读取模板，无需 Key。[对照示例输出](https://docs.aifast.link/tools/hermes-agent/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_hermes_path#template-output) · [路径正确但返回 401](https://docs.aifast.link/tools/hermes-agent/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_hermes_auth#auth-check)。

**GPT-6.3 Astra（`/v1/responses` 与 Codex CLI）快速配置：** 模型 ID 为 `gpt-6.3-astra`，兼容 OpenAI `/v1/responses`（支持 `reasoning.effort`）、`/v1/chat/completions` 与 Codex `wire_api = "responses"`，统一填写 `base_url = "https://www.aifast.link/v1"`。实时分组与价格以官网页面为准。[GPT-6.3 Astra 完整接入专题](https://docs.aifast.link/guides/gpt-6-3-astra-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_gpt63_card) · [GPT-6.3 Astra 模型与价格](https://www.aifast.link/pricing/gpt-6.3-astra?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_gpt63_pricing)

**GPT-6.2 Astra / Sol 已进入 Link 目录：** 精确 ID 为 `gpt-6.2-astra`、`gpt-6.2-sol`。2026-11-18 公开目录列出 Codex 稳定与专属分组，声明 `openai` 端点；这不是调用成功、Responses 或月卡资格的证明。[接入与分组核对](docs/gpt62-api.md) · [Link 实时模型详情与配置](https://docs.aifast.link/providers/openai-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_gpt62#gpt-6-2)。

**curl 成功、SDK 却失败？** [用官方 Node SDK 离线查看请求](docs/api-setup.md#sdk-request-fixture)，对照 Chat 的 `messages` 与 Responses 的 `input`。如果 HTTP 已返回 200，程序仍读不到文本，查看[同一段文字在两种响应 JSON 中的位置](https://docs.aifast.link/reference/api-compatibility/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_sdk_response#response-shape-check)。示例无需 Key，安装 SDK 时需要联网。

**API 月卡到底省不省？** [一条命令比较 5／20／30 天和超额情形](docs/monthly-plan-vs-payg.md#compare-scenarios)，同时列出无钱包回退时无法完成的工作量。使用演示数据，不是套餐优惠承诺。

| 任务 | 本仓库内容 | Link 实际工具或教程 |
| --- | --- | --- |
| Claude Code 的 ANTHROPIC_BASE_URL、401 与 claude-fable-5-2 分组 | [无密钥模板、目录记录与检查步骤](docs/claude-code.md) | [Claude Code 配置与认证排查](https://docs.aifast.link/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_claude_fixture) |
| Gemini API 中转、gemini-4-carbon / gemini-4-hydrogen 分组、协议与费用核对 | [离线 ID 检查与请求模板](docs/gemini-api.md) | [Gemini 接入教程](https://docs.aifast.link/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_gemini_fixture) |
| Codex 自定义 Provider、401、Responses 与文件回写验收 | [可下载配置与逐项检查](docs/codex-provider.md) | [完整 Codex 教程](https://docs.aifast.link/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_codex_fixture) |
| 计算 Token 与已计费重试成本 | [成本公式与可运行算例](docs/token-cost.md) | [浏览器计算器](https://docs.aifast.link/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_token) |
| 比较按量与月卡，避免闲置或超额 | [月卡成本比较](docs/monthly-plan-vs-payg.md) | [计费与套餐范围](https://docs.aifast.link/payment/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_payment) |
| OpenAI Compatible API、SDK 兼容问题，或区分 Chat、Responses、Messages | [Base URL、SDK 与协议排查](docs/api-setup.md) | [OpenAI Compatible API 兼容范围](https://docs.aifast.link/topics/openai-compatible/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_compatibility) · [接口能力矩阵](https://docs.aifast.link/reference/api-compatibility/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_protocols) |
| 排查 401、404、429、流式中断或做在线模型兼容检测 | [按现象排错](docs/troubleshooting.md) | [在线模型质量检测](https://docs.aifast.link/model-check/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_table_model_check) · [旧模型报 model not found：对照目录变更](https://docs.aifast.link/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_model_not_found#catalog-id-change) · [Base URL 检查器](https://docs.aifast.link/tools/base-url-checker/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_baseurl) |

### 常见精确报错原文速查

| 原始报错关键字 | 常见触发位置 | 优先排查与修复手册 |
| --- | --- | --- |
| `unexpected status 401 unauthorized: incorrect api key provided:` | Codex / CLI / OpenAI SDK 读取旧环境变量或混用密钥 | [401 认证错误排查](https://docs.aifast.link/troubleshooting/401-invalid-api-key/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_err_401) |
| `model not found` | 模型 ID 拼写、令牌分组权限未开或 `/v1/v1` 重复路径 | [model not found 排查](https://docs.aifast.link/troubleshooting/model-not-found/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_err_mnf) |
| `stream disconnected before completion: bad gateway` | 长时间 SSE 流式任务、代理缓冲或读取超时 | [502 与断流排查](https://docs.aifast.link/troubleshooting/502-stream-disconnected/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_err_502) |

## 30 秒运行离线成本算例

需要 Node.js 22 或更新版本。没有第三方依赖，不需要安装包、注册或 API Key；下面的程序不联网、不上传输入，也不发起付费模型请求。

没有 Git 时，可从上方下载入口取得 ZIP，解压后在目录内执行相同的 `node` 命令。

```bash
git clone https://github.com/KKWANG4444/aifast-link-api-examples.git
cd aifast-link-api-examples
node scripts/cost.mjs token examples/token-cost.json
node scripts/cost.mjs plan examples/monthly-plan.json
node scripts/cost.mjs plan examples/monthly-plan-overage.json
node scripts/plan-scenarios.mjs
node --test
```

内置 JSON **全部为演示参数，不是当前报价**：

- Token：2.5 / 10 美元每百万输入 / 输出 Token，每次 3000 / 800 Token，1000 次任务，10% 已计费额外重试，结果 **17.05 美元**。
- 月卡：月费 200 元、日额度 20 Credit、20 个使用日、每日使用 10 Credit、按量每天 12 元，结果 **按量 240 元、月卡 200 元**。
- 超额：改为每日 25 Credit，且已确认钱包回退和 0.7 元/Credit 的超额费用，结果 **月卡加超额 270 元**，高于按量 240 元。
- 多场景：同一命令输出 0／5／20／30 天的 12 组输入与结果。无钱包回退且存在超额时，`planTotal` 为 `null`，不把月费当作完整工作量成本。

修改示例 JSON 为你自己的账单参数再运行。输入费用和输出费用使用同一币种；程序不换算汇率。月卡比较使用人民币实付金额，Credit 是站内额度，不是美元或固定 Token 数量。

Token 算例仅有一种输入单价和一种输出单价，不会自动区分缓存命中、缓存写入、长上下文阶梯或工具费用。存在这些计费项时应按账单分类核算，不能把结果当完整账单。

## 接入前先区分协议

Codex 模板使用独立的 `aifast_link` Provider、Profile 和 `AIFAST_LINK_API_KEY`，不替换默认提供商。[下载模板与最小文件任务](examples/codex)后按指南核对；模板与离线测试不是模型调用成功的证明。

| 使用场景 | Link 配置入口 | 需要单独验证 |
| --- | --- | --- |
| OpenAI 兼容客户端 | `https://www.aifast.link/v1` | 模型权限、Chat Completions、SSE |
| Codex 自定义 Provider | `https://www.aifast.link/v1` | Responses、工具调用与长任务 |
| Claude Code | `https://www.aifast.link` | Anthropic Messages、认证变量与模型映射 |
| Gemini OpenAI 兼容方式 | `https://www.aifast.link/v1` | Gemini 分组权限与所选模型能力 |

[Codex 接入教程](https://docs.aifast.link/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_codex) · [Claude Code 教程](https://docs.aifast.link/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_claude) · [Gemini 协议说明](https://docs.aifast.link/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_gemini)

目录上架不等于账号有权限，也不证明流式和工具调用已经通过。接口示例不是成功率或底层模型身份认证；本仓库 CI 只验证离线成本逻辑、模型 ID 检查、样例和内容边界。

## 购买前核对

查看 [Link 实时模型价格](https://www.aifast.link/pricing?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_pricing)，核对模型 ID、分组、输入输出与缓存价格，再按自己的使用天数比较。月卡不一定更便宜，不是无限调用，也不是 ChatGPT / Claude 消费者会员。

只统计**已计费**重试。例如 100 次计划任务、8 次额外重试但仅 3 次计费，填写 3%，不是 8%；本算例假设每次重试的 Token 和单价与原任务相同。不同用量应分开计算。没有日志时填 0 只能作为临时假设。

## 核验范围与反馈

2026-10-14 核对 Link 公开文档与公开模型目录；不固定宣传模型数量、折扣或长期套餐价格。没有执行带 Key 的付费调用或真实扣款测试。计算函数有回归测试，但计算结果不替代账单。

工具问题可提交 [Issue](https://github.com/KKWANG4444/aifast-link-api-examples/issues)，附不含个人数据的最小输入与预期结果。**不要公开 API Key、Cookie、付款记录或原始请求日志**。账户和订单问题请联系 [Link 客服](https://www.aifast.link/customersupport?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=readme_zh_support)。
