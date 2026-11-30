# Link API 接入：Base URL、Claude Code、Codex 与 Gemini

[返回首页](../README.md) · [English](en/api-setup.md)

## 先确定账号、模型和协议

使用 Link 创建的限额 Key，不混用模型厂商或其他站点的 Key。模型 ID 从当前账号可见模型列表复制，不根据宣传名称猜测。公开目录列出某个模型，不代表该 Key 有访问权限。

| 客户端 | Base URL | 最终请求路径 | 核对事项 |
| --- | --- | --- | --- |
| OpenAI 兼容聊天 | `https://www.aifast.link/v1` | `/v1/chat/completions` | messages、model、stream |
| Codex | `https://www.aifast.link/v1` | `/v1/responses` | Responses 事件、工具输出 |
| Claude Code | `https://www.aifast.link` | `/v1/messages` | Anthropic 认证、模型映射、流式事件 |
| Gemini 兼容聊天 | `https://www.aifast.link/v1` | `/v1/chat/completions` | Gemini 分组与具体型号能力 |

Claude Code 使用 `ANTHROPIC_BASE_URL`、`ANTHROPIC_AUTH_TOKEN` 和模型配置；Codex 使用自定义 Provider 的 `base_url`、`env_key` 和 Responses 协议。不要把一套客户端的变量复制给另一套。

## OpenAI Compatible API 与 SDK 兼容性怎么核对

OpenAI Compatible API 指约定范围内的请求与响应兼容，不是所有 OpenAI 产品、模型参数或客户端功能都能直接互换。GPT、Claude、Gemini 的目录名称也不是协议保证；Link 需要按具体模型、分组和端点逐项验证。

| 遇到的问题 | 核对顺序 | 下一步 |
| --- | --- | --- |
| SDK 配好但收到 404 或 HTML | 实际域名、最终路径、是否出现 `/v1/v1` | 聊天的 Base URL 是 `https://www.aifast.link/v1`，不要填写文档网址或完整 `/chat/completions` 路径后再让 SDK 追加 |
| curl 成功，SDK 仍失败 | 是否使用同一个 Key、模型和协议，再记录 SDK 版本、代理和额外参数 | 对照一个最小文本请求；curl 的 Chat 成功不能证明 SDK 的 Responses 成功 |
| 400 或 unsupported parameter | 错误正文指向哪个参数，所选模型是否支持 | 一次只调整一个可选参数，不悄悄移除业务必须的工具或输出格式要求 |
| 普通回复成功，流式或工具失败 | stream、结束事件、工具参数与结果回传 | 按实际协议单独验收，不把一次普通请求当成完整 SDK 兼容 |

Python 客户端常用 `base_url`，JavaScript 客户端常用 `baseURL`；字段以已安装 SDK 的接口为准，不要混用语言示例。排错记录应包含 SDK 版本、最终路径、模型 ID、HTTP 状态和脱敏错误代码，不包含 API Key。

[Link OpenAI Compatible API 范围](https://docs.aifast.link/topics/openai-compatible/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=setup_zh_compatibility) · [逐协议能力矩阵](https://docs.aifast.link/reference/api-compatibility/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=setup_zh_matrix) · [model not found 与认证排查](troubleshooting.md)

<a id="sdk-request-fixture"></a>

## 离线查看官方 SDK 实际构造的请求

本例固定使用官方 Node SDK `openai@7.53.0`。SDK 的 `fetch` 被本地替身接管，只输出 URL、方法与固定演示请求体，不读取真实 Key、不发送网络请求。**它不能证明 Link 线上兼容**，只用于解释为什么同一个 Base URL 下 Chat 与 Responses 仍是不同请求。

在仓库根目录执行。安装依赖会连接 npm；安装后的示例和测试均离线运行。成本计算器仍然不需要安装依赖。

```bash
npm ci --prefix examples/sdk --ignore-scripts
node examples/sdk/capture-request.mjs chat
node examples/sdk/capture-request.mjs responses
npm test --prefix examples/sdk
```

| 模式 | 预期最终路径 | 固定演示字段 |
| --- | --- | --- |
| chat | `/v1/chat/completions` | `model`、`messages`、`stream: false` |
| responses | `/v1/responses` | `model`、`input`、`stream: false` |

源码：[离线请求捕获](../examples/sdk/capture-request.mjs)。输出中的 `YOUR_MODEL_ID` 是占位符，`fixtureOnly: true` 表示没有模型实测，不能直接作为线上成功报告。错误 Base URL 的回归用例还展示：把完整端点填进 `baseURL` 会再次追加 `/chat/completions`。

2026-11-11 本地运行的[三组原始请求记录](../examples/sdk/observed-requests.json)包含 Chat、Responses 和一个重复端点的错误配置。记录标明 `liveCallVerified: false`；测试会使用同一固定 SDK 重新构造请求并比对记录，不读取真实 Key 或访问 Link。无需账号即可查看、下载和复核，不把其中的演示响应当作线上调用结果。

[在 Link 文档中对照请求路径与字段](https://docs.aifast.link/reference/api-compatibility/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=setup_zh_fixture_result#sdk-offline-result)

<a id="read-response"></a>

### HTTP 200，为什么读不到文本？

下载 [Chat 响应节选](../examples/sdk/chat-response.demo.json) 与 [Responses 响应节选](../examples/sdk/responses-output.demo.json)。在仓库根目录运行 `node examples/sdk/read-text.mjs`，预期输出：

```text
chat.completion: OK
response: OK
```

两份 JSON 均为手工构造，不是线上响应。Chat 取第一个候选的消息文本；Responses 的首项在此是推理项，没有正文。遍历消息中的 `output_text` 片段才能得到完整的 OK。仅有工具调用或拒答时应另行处理，不应因没有普通文本就重发付费请求。[离线解析代码](../examples/sdk/read-text.mjs)只读取仓库内的文件，无需依赖或 Key。

官方参数对照：Python 为 `base_url`、`max_retries=0`、`timeout=30.0`（秒）；Node 为 `baseURL`、`maxRetries: 0`、`timeout: 30000`（毫秒）。官方 SDK 的重试行为不等于业务自己的重试逻辑；排错时也应关闭调用外层的自动重试。

依据：[OpenAI Node SDK](https://github.com/openai/openai-node)、[OpenAI Python SDK](https://github.com/openai/openai-python)。源码和本地模拟只证明客户端请求构造，不证明服务商可用性、模型身份或计费结果。

## 先做不生成内容的模型列表检查

先在自己的终端安全设置 `AIFAST_LINK_API_KEY`。下面的命令会联网读取账号可见模型，不生成内容；不要开启 shell 跟踪或把带认证的日志贴进 Issue。

```bash
curl --fail-with-body --silent --show-error \
  --connect-timeout 10 --max-time 30 \
  https://www.aifast.link/v1/models \
  -H "Authorization: Bearer ${AIFAST_LINK_API_KEY:?先设置 Link API Key}"
```

模型列表成功只证明这一请求通过，不能证明 Chat、Responses、Messages、SSE 和工具调用全部正常。继续按目标客户端教程使用临时限额 Key 验证一条短任务；生成请求可能产生实际费用。本仓库没有替你执行付费请求。

## 按工具继续

- [下载 Codex Provider、Profile 与文件验收模板](codex-provider.md)
- [Link Codex 自定义 Provider 配置](https://docs.aifast.link/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=setup_zh_codex)
- [Link Claude Code 认证与路径配置](https://docs.aifast.link/tools/claude-code/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=setup_zh_claude)
- [Link Gemini 兼容与原生协议边界](https://docs.aifast.link/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=link_api_examples&utm_content=setup_zh_gemini)

Gemini 原生 `generateContent` 与 Chat Completions 的请求结构、认证和流式事件不同。目录声明支持不等于每项功能已验收；不要把 Gemini 模型直接替代 Claude Code 的 Messages 或 Codex 的 Responses 模型。

## 记录有效证据

只保存脱敏后的最终域名和路径、客户端版本、模型 ID、HTTP 状态、协议类型及账单用量。不要公开认证头、个人提示词或支付信息。配置成功、一次请求成功和长期可用性是三个不同结论。
