/* global hexo */
'use strict';

// Convert top-level ```mermaid / ~~~mermaid fences into the {% mermaid %}
// tag that the NexT theme renders with Mermaid.js.
//
// Rendering is opt-in per post: add `mermaid: true` to the front matter.
// Posts without it keep their fences as ordinary code blocks. Fenced blocks
// of other languages are copied untouched, so a mermaid example nested inside
// a ~~~markdown block stays a visible code sample instead of turning into a
// diagram. The filter runs before Hexo's built-in code block filter
// (priority 10), so the mermaid fence is still visible here.

const FENCE = /^([^\S\r\n]*)(`{3,}|~{3,})[^\S\r\n]*([^\s`]*)[^\S\r\n]*$/;
const CLOSE = /^[^\S\r\n]*(`{3,}|~{3,})[^\S\r\n]*$/;

function compareFence(candidate, marker) {
  return candidate[0] === marker[0] && candidate.length >= marker.length;
}

function transform(content) {
  const lines = content.split('\n');
  const output = [];
  let i = 0;

  while (i < lines.length) {
    const open = lines[i].match(FENCE);
    if (!open) {
      output.push(lines[i]);
      i += 1;
      continue;
    }

    const indent = open[1];
    const marker = open[2];
    const language = open[3];

    if (language === 'mermaid') {
      let end = i + 1;
      const body = [];
      while (end < lines.length) {
        const close = lines[end].match(CLOSE);
        if (close && compareFence(close[1], marker)) break;
        body.push(lines[end]);
        end += 1;
      }

      // Leave an unterminated fence untouched so the author notices it.
      if (end >= lines.length) {
        output.push(lines[i]);
        i += 1;
        continue;
      }

      output.push(`${indent}{% mermaid %}`);
      output.push(...body);
      output.push(`${indent}{% endmermaid %}`);
      i = end + 1;
      continue;
    }

    // Copy a non-mermaid fenced block verbatim, including any nested fences.
    output.push(lines[i]);
    i += 1;
    while (i < lines.length) {
      output.push(lines[i]);
      const close = lines[i].match(CLOSE);
      i += 1;
      if (close && compareFence(close[1], marker)) break;
    }
  }

  return output.join('\n');
}

hexo.extend.filter.register('before_post_render', data => {
  if (data.mermaid !== true && data.mermaid !== 'true') return;
  if (typeof data.content !== 'string' || !data.content.includes('mermaid')) return;
  data.content = transform(data.content);
}, 9);
