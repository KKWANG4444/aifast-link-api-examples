import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// 仅用于说明普通非流式文本的路径，不把工具或拒答转为文本。
export function readText(body) {
  if (body?.object === 'chat.completion') {
    const content = body.choices?.[0]?.message?.content;
    return typeof content === 'string' ? content : '';
  }
  if (body?.object !== 'response' || !Array.isArray(body.output)) {
    throw new Error('未知响应格式');
  }
  return body.output.filter(item => item.type === 'message' && item.role === 'assistant')
    .flatMap(item => item.content ?? [])
    .filter(part => part.type === 'output_text' && typeof part.text === 'string')
    .map(part => part.text).join('');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const file of ['chat-response.demo.json', 'responses-output.demo.json']) {
    const body = JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
    console.log(`${body.object}: ${readText(body)}`);
  }
}
