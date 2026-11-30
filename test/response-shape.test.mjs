import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readText } from '../examples/sdk/read-text.mjs';

const fixture = name => JSON.parse(readFileSync(new URL(`../examples/sdk/${name}`, import.meta.url), 'utf8'));
test('两份非流式节选产生相同文本，但不能互换读取路径', () => {
  const chat = fixture('chat-response.demo.json');
  const resp = fixture('responses-output.demo.json');
  assert.equal(readText(chat), 'OK');
  assert.equal(readText(resp), 'OK');
  assert.equal(resp.choices, undefined);
  assert.equal(resp.output[0].content, undefined);
  assert.equal(resp.output_text, undefined);
});

test('纯工具、拒答和未知格式不冒充可展示文本', () => {
  assert.equal(readText({object: 'response', output: [{type: 'function_call', arguments: '{}'},
    {type: 'message', role: 'assistant', content: [{type: 'refusal', refusal: 'demo'}]}]}), '');
  assert.equal(readText({object: 'chat.completion', choices: [{message: {content: null}}]}), '');
  assert.throws(() => readText({error: {message: 'demo'}}), /未知响应格式/);
});
