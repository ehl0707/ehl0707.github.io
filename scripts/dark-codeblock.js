/* global hexo */
'use strict';

// NexT only emits codeblock.theme.dark (for example stackoverflow-dark)
// as @media (prefers-color-scheme: dark) when its built-in darkmode is on.
// This site uses hexo-next-darkmode, which toggles body.darkmode--activated,
// so this filter scopes the configured dark highlight theme to that class
// and injects it into every rendered page that contains code.

const fs = require('fs');
const { parse, stringify } = require('@adobe/css-tools');

function hexToRgb(hex) {
  if (typeof hex !== 'string') return null;
  const match = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) return null;
  let value = match[1];
  if (value.length === 3) {
    value = value.split('').map(char => char + char).join('');
  }
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16)
  ];
}

function mix(color1, color2, weight) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  if (!rgb1 || !rgb2) return color1;
  const channels = rgb1.map((value, index) => Math.floor(value * weight + rgb2[index] * (1 - weight)));
  return '#' + channels.map(value => value.toString(16).padStart(2, '0')).join('');
}

// Recurse into grouping rules such as @media and @supports, and prefix
// every selector so the theme only applies while dark mode is active.
function scopeRules(rules) {
  (rules || []).forEach(rule => {
    if (rule.type === 'rule' && Array.isArray(rule.selectors)) {
      rule.selectors = rule.selectors.map(selector => `body.darkmode--activated ${selector}`);
    } else if (rule.rules) {
      scopeRules(rule.rules);
    }
  });
}

let cache = { key: '', css: '' };

function buildCss(highlight) {
  const { file, background, foreground } = highlight || {};
  if (!file || !fs.existsSync(file)) return '';

  // Include mtime and size so `hexo server` picks up theme edits without a restart.
  const stat = fs.statSync(file);
  const key = `${file}:${stat.mtimeMs}:${stat.size}`;
  if (key === cache.key) return cache.css;

  const ast = parse(fs.readFileSync(file, 'utf8'));
  scopeRules(ast.stylesheet.rules);

  const bg = background || '#1c1b1b';
  const fg = foreground || '#ffffff';
  const gutterBg = mix(bg, fg, 0.9);
  const gutterFg = mix(bg, fg, 0.1);

  const css = [
    `body.darkmode--activated{--highlight-background:${bg};--highlight-foreground:${fg};--highlight-gutter-background:${gutterBg};--highlight-gutter-foreground:${gutterFg};}`,
    'body.darkmode--activated code{background:var(--highlight-background);color:var(--highlight-foreground);}',
    'body.darkmode--activated pre code{background:none;}',
    stringify(ast)
  ].join('\n');

  cache = { key, css };
  return css;
}

hexo.extend.filter.register('after_render:html', html => {
  const highlight = hexo.theme.config.highlight;
  if (!highlight || !highlight.enable || !highlight.dark) return html;

  // Pages without code do not need the dark highlight theme.
  if (!/<(?:pre|code)[\s>]/i.test(html)) return html;

  const css = buildCss(highlight.dark);
  if (!css || !/<\/head>/i.test(html)) return html;

  return html.replace(/<\/head>/i, `<style>${css}</style></head>`);
});
