'use strict';

function makeModel({ key, name, fetchResponse = fetch, effort = 'low', maxTokens = 5500 }) {
  return async function ask({ instructions, input, schema, schemaName, signal }) {
    const response = await fetchResponse('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: name,
        store: false,
        instructions,
        input: JSON.stringify(input),
        reasoning: { effort },
        max_output_tokens: maxTokens,
        text: { format: { type: 'json_schema', name: schemaName, schema, strict: true } }
      }),
      signal
    });
    if (!response.ok) throw new Error(`Model API returned HTTP ${response.status}`);
    const result = await response.json();
    const output = result.output?.flatMap(item => item.content ?? []).find(item => item.type === 'output_text');
    if (result.status !== 'completed' || !output) throw new Error('Incomplete model response');
    return JSON.parse(output.text);
  };
}

module.exports = { makeModel };
