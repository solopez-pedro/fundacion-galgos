/**
 * WebAtelier v3.1.0 — Anti-AI Design, Optical Craft, WCAG 2.2 AA Contrast,
 * SEO/LLMO & Multi-Viewport Quality Auditor
 * Adapted for Fundación Galgos Chile (OMEGA v5.0-atelier-3.1).
 *
 * Works both in browser DevTools (`runAntiAiAndQualityAudit(document)`) and as a
 * zero-dependency Node.js CI quality gate (`node scripts/anti-ai-dom-auditor.js`).
 */

const EMOJI_REGEX = /[\p{Extended_Pictographic}\u2600-\u26FF\u2700-\u27BF]/u;
const AI_BADGES = ['ai-powered', 'powered by ai', 'ai platform', 'generative ai'];
const AI_GENERATORS = ['framer', 'wix adi', '10web', 'durable'];
const TEMPLATE_RESIDUES = [
  'type here...',
  'Welcome, Login to your account',
  'Forget password?',
  'No Result',
  'View All Result'
];

/* ==========================================================================
   Shared Zero-Dependency CSS / HTML / WCAG 2.2 Parsing Helpers (Exported)
   ========================================================================== */

export function stripCssComments(css) {
  return String(css || '').replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
}

export function stripHtmlComments(html) {
  return String(html || '').replace(/<!--[\s\S]*?-->/g, '');
}

export function stripHtmlNoise(html) {
  return stripHtmlComments(html)
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '');
}

/**
 * Brace-aware CSS rule walker returning:
 *   [{ selector, mediaContext, declarations: [{ prop, value }] }]
 */
export function parseCssRules(css) {
  const clean = stripCssComments(css);
  const rules = [];
  const containerAtRuleRe = /^@(?:media|supports|layer|container|scope|document|-webkit-keyframes|keyframes)\b/i;

  let i = 0;
  const n = clean.length;
  const mediaStack = [];

  function skipWs() {
    while (i < n && /\s/.test(clean[i])) i++;
  }

  function readUntil(stopChars) {
    let out = '';
    let quote = null;
    let paren = 0;
    while (i < n) {
      const ch = clean[i];
      if (quote) {
        out += ch;
        if (ch === '\\' && i + 1 < n) {
          i++;
          out += clean[i];
        } else if (ch === quote) {
          quote = null;
        }
        i++;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        out += ch;
        i++;
        continue;
      }
      if (ch === '(') paren++;
      else if (ch === ')' && paren > 0) paren--;
      if (paren === 0 && stopChars.includes(ch)) break;
      out += ch;
      i++;
    }
    return out;
  }

  function parseDeclarations(blockText) {
    const decls = [];
    let part = '';
    let quote = null;
    let paren = 0;
    const parts = [];
    for (let k = 0; k < blockText.length; k++) {
      const ch = blockText[k];
      if (quote) {
        part += ch;
        if (ch === '\\' && k + 1 < blockText.length) {
          k++;
          part += blockText[k];
        } else if (ch === quote) {
          quote = null;
        }
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        part += ch;
        continue;
      }
      if (ch === '(') paren++;
      else if (ch === ')' && paren > 0) paren--;
      if (paren === 0 && ch === ';') {
        if (part.trim()) parts.push(part.trim());
        part = '';
      } else {
        part += ch;
      }
    }
    if (part.trim()) parts.push(part.trim());

    for (const item of parts) {
      const colonIdx = item.indexOf(':');
      if (colonIdx <= 0) continue;
      const prop = item.slice(0, colonIdx).trim().toLowerCase();
      const value = item.slice(colonIdx + 1).trim();
      if (prop && value) decls.push({ prop, value });
    }
    return decls;
  }

  function readBraceBlockBody() {
    let out = '';
    let depth = 1;
    let quote = null;
    while (i < n && depth > 0) {
      const ch = clean[i];
      if (quote) {
        out += ch;
        if (ch === '\\' && i + 1 < n) {
          i++;
          out += clean[i];
        } else if (ch === quote) {
          quote = null;
        }
        i++;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        out += ch;
        i++;
        continue;
      }
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) {
          i++;
          break;
        }
      }
      out += ch;
      i++;
    }
    return out;
  }

  while (i < n) {
    skipWs();
    if (i >= n) break;
    if (clean[i] === '}') {
      if (mediaStack.length > 0) mediaStack.pop();
      i++;
      continue;
    }

    const prelude = readUntil(['{', ';', '}']).trim();
    if (i >= n) break;

    if (clean[i] === ';') {
      i++;
      continue;
    }
    if (clean[i] === '}') {
      if (mediaStack.length > 0) mediaStack.pop();
      i++;
      continue;
    }

    // clean[i] === '{'
    i++;
    if (containerAtRuleRe.test(prelude)) {
      mediaStack.push(prelude);
      continue;
    }

    const body = readBraceBlockBody();
    const declarations = parseDeclarations(body);
    rules.push({
      selector: prelude.replace(/\s+/g, ' ').trim(),
      mediaContext: mediaStack.join(' | '),
      declarations
    });
  }

  return rules;
}

function parseColorString(str) {
  if (!str) return null;
  const s = str.trim();
  const hexMatch = s.match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/);
  if (hexMatch) {
    const h = hexMatch[1];
    if (h.length === 3 || h.length === 4) {
      const r = parseInt(h[0] + h[0], 16);
      const g = parseInt(h[1] + h[1], 16);
      const b = parseInt(h[2] + h[2], 16);
      const a = h.length === 4 ? parseInt(h[3] + h[3], 16) / 255 : 1;
      return { r, g, b, a };
    }
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    return { r, g, b, a };
  }
  const rgbaMatch = s.match(/^rgba?\(\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i);
  if (rgbaMatch) {
    let a = 1;
    if (rgbaMatch[4] !== undefined) {
      a = rgbaMatch[4].endsWith('%') ? parseFloat(rgbaMatch[4]) / 100 : parseFloat(rgbaMatch[4]);
    }
    return {
      r: parseFloat(rgbaMatch[1]),
      g: parseFloat(rgbaMatch[2]),
      b: parseFloat(rgbaMatch[3]),
      a
    };
  }
  return null;
}

function compositeOver(fg, bg) {
  const a = fg.a ?? 1;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1
  };
}

function relativeLuminance(rgb) {
  const toLinear = (v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(rgb.r) + 0.7152 * toLinear(rgb.g) + 0.0722 * toLinear(rgb.b);
}

export function contrastRatio(fgRgb, bgRgb) {
  const effectiveFg = (fgRgb.a ?? 1) < 1 ? compositeOver(fgRgb, bgRgb) : fgRgb;
  const l1 = relativeLuminance(effectiveFg);
  const l2 = relativeLuminance(bgRgb);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Extracts base sRGB tokens from styles/tokens.css (root block outside @supports/@media)
 * and mathematically verifies WCAG 2.2 AA (>= 4.5:1) across normal, hover, pill & soft states.
 */
export function auditWcagContrastTokens(tokensCss) {
  const rules = parseCssRules(tokensCss);
  const rawTokens = new Map();

  for (const rule of rules) {
    if (rule.mediaContext) continue;
    if (!rule.selector.includes(':root')) continue;
    for (const { prop, value } of rule.declarations) {
      if (prop.startsWith('--') && !rawTokens.has(prop)) {
        rawTokens.set(prop, value);
      }
    }
  }

  function resolveTokenColor(tokenOrHex, depth = 0) {
    if (depth > 6 || !tokenOrHex) return null;
    const direct = parseColorString(tokenOrHex);
    if (direct) return direct;
    if (tokenOrHex.startsWith('--')) {
      const val = rawTokens.get(tokenOrHex);
      if (!val) return null;
      const varMatch = val.match(/^var\(\s*(--[a-zA-Z0-9-]+)\s*\)$/);
      if (varMatch) return resolveTokenColor(varMatch[1], depth + 1);
      return parseColorString(val);
    }
    return null;
  }

  const canvasRgb = resolveTokenColor('--bg-canvas') || { r: 252, g: 253, b: 252, a: 1 };

  const requiredPairs = [
    { label: '--text-primary on --bg-canvas', fg: '--text-primary', bg: '--bg-canvas', min: 4.5 },
    { label: '--text-primary on --bg-soft', fg: '--text-primary', bg: '--bg-soft', min: 4.5 },
    { label: '--text-secondary on --bg-canvas', fg: '--text-secondary', bg: '--bg-canvas', min: 4.5 },
    { label: '--text-secondary on --bg-soft', fg: '--text-secondary', bg: '--bg-soft', min: 4.5 },
    { label: '--text-muted on --bg-canvas', fg: '--text-muted', bg: '--bg-canvas', min: 4.5 },
    { label: '--text-muted on --bg-soft', fg: '--text-muted', bg: '--bg-soft', min: 4.5 },
    { label: '--text-muted on --bg-surface-recessed', fg: '--text-muted', bg: '--bg-surface-recessed', min: 4.5 },
    { label: '#FFFFFF on --teal (normal)', fg: '#FFFFFF', bg: '--teal', min: 4.5 },
    { label: '#FFFFFF on --teal-hover (:hover)', fg: '#FFFFFF', bg: '--teal-hover', min: 4.5 },
    { label: '#FFFFFF on --coral-btn-bg (normal)', fg: '#FFFFFF', bg: '--coral-btn-bg', min: 4.5 },
    { label: '#FFFFFF on --coral-btn-hover (:hover)', fg: '#FFFFFF', bg: '--coral-btn-hover', min: 4.5 },
    { label: '--acid-ink on --acid (normal)', fg: '--acid-ink', bg: '--acid', min: 4.5 },
    { label: '--acid-ink on --acid-hover (:hover)', fg: '--acid-ink', bg: '--acid-hover', min: 4.5 },
    { label: '--teal on --teal-soft (pill)', fg: '--teal', bg: '--teal-soft', compositeOnCanvas: true, min: 4.5 },
    { label: '--coral-deep on --coral-soft (pill)', fg: '--coral-deep', bg: '--coral-soft', compositeOnCanvas: true, min: 4.5 },
    { label: '--acid-deep on --acid-soft (pill)', fg: '--acid-deep', bg: '--acid-soft', compositeOnCanvas: true, min: 4.5 },
    { label: '--aqua-deep on --aqua-soft (pill)', fg: '--aqua-deep', bg: '--aqua-soft', compositeOnCanvas: true, min: 4.5 },
    { label: '--danger-deep on --danger-soft (pill)', fg: '--danger-deep', bg: '--danger-soft', compositeOnCanvas: true, min: 4.5 },
    { label: '--success-deep on --success-soft (pill)', fg: '--success-deep', bg: '--success-soft', compositeOnCanvas: true, min: 4.5 }
  ];

  const results = [];
  const failures = [];

  for (const pair of requiredPairs) {
    const fgRgb = resolveTokenColor(pair.fg);
    let bgRgb = resolveTokenColor(pair.bg);
    if (!fgRgb || !bgRgb) {
      failures.push({
        label: pair.label,
        ratio: 0,
        reason: `Token faltante o no parseable para contraste WCAG AA (${pair.fg} / ${pair.bg}).`
      });
      continue;
    }
    if (pair.compositeOnCanvas || (bgRgb.a ?? 1) < 1) {
      bgRgb = compositeOver(bgRgb, canvasRgb);
    }
    const ratio = contrastRatio(fgRgb, bgRgb);
    const entry = { label: pair.label, ratio: Number(ratio.toFixed(2)), min: pair.min, pass: ratio >= pair.min };
    results.push(entry);
    if (!entry.pass) {
      failures.push({
        label: pair.label,
        ratio: entry.ratio,
        reason: `Contraste WCAG 2.2 AA insuficiente en ${pair.label}: ${entry.ratio}:1 (< ${pair.min}:1).`
      });
    }
  }

  return {
    passed: failures.length === 0,
    totalPairs: requiredPairs.length,
    passedPairs: results.filter((r) => r.pass).length,
    minRatio: results.length ? Math.min(...results.map((r) => r.ratio)) : 0,
    results,
    failures
  };
}

/**
 * Counts active (non-none) `backdrop-filter` declarations across stylesheets,
 * excluding `-webkit-backdrop-filter` vendor duplicates.
 */
export function auditBackdropFilterBudget(namedStylesheets, maxBudget = 10) {
  const hits = [];
  for (const [name, css] of namedStylesheets) {
    const rules = parseCssRules(css);
    for (const rule of rules) {
      for (const { prop, value } of rule.declarations) {
        if (prop === 'backdrop-filter') {
          const norm = value.replace(/!important/i, '').trim().toLowerCase();
          if (norm && norm !== 'none' && norm !== 'initial' && norm !== 'unset' && norm !== 'inherit') {
            hits.push({ file: name, selector: rule.selector, value });
          }
        }
      }
    }
  }
  return {
    count: hits.length,
    maxBudget,
    passed: hits.length <= maxBudget,
    hits
  };
}

/**
 * Finds hardcoded hex/rgb/rgba/hsl/hsla color literals in CSS declarations
 * outside `styles/tokens.css`.
 */
export function auditHardcodedColors(namedStylesheets) {
  const violations = [];
  const hexRe = /(?:^|[\s,(])#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/;
  const fnColorRe = /\b(?:rgba?|hsla?)\s*\(/i;

  for (const [name, css] of namedStylesheets) {
    const rules = parseCssRules(css);
    for (const rule of rules) {
      for (const { prop, value } of rule.declarations) {
        if (prop === 'content') continue;
        // Strip SVG url(#id) references so they are never confused with hex colors
        const scrubbed = value.replace(/url\(\s*['"]?#[^)'"]+['"]?\s*\)/gi, 'url()');
        if (hexRe.test(scrubbed) || fnColorRe.test(scrubbed)) {
          violations.push({
            file: name,
            selector: rule.selector,
            prop,
            value: value.slice(0, 80)
          });
        }
      }
    }
  }
  return violations;
}

/**
 * Finds thick colored side borders (border-left / border-right >= 3px) across stylesheets.
 */
export function auditThickSideBorders(namedStylesheets) {
  const violations = [];
  const thickPxRe = /\b(?:[3-9]|[1-9]\d+)(?:\.\d+)?px\b/i;

  for (const [name, css] of namedStylesheets) {
    const rules = parseCssRules(css);
    for (const rule of rules) {
      for (const { prop, value } of rule.declarations) {
        if (
          prop === 'border-left' ||
          prop === 'border-right' ||
          prop === 'border-left-width' ||
          prop === 'border-right-width' ||
          prop === 'border-inline-start' ||
          prop === 'border-inline-end' ||
          prop === 'border-inline-start-width' ||
          prop === 'border-inline-end-width'
        ) {
          if (thickPxRe.test(value)) {
            violations.push({
              file: name,
              selector: rule.selector,
              prop,
              value: value.slice(0, 80)
            });
          }
        }
      }
    }
  }
  return violations;
}

/**
 * Verifies `transform: scale(...)` inside `:focus-visible` rules is strictly
 * restricted to Smart TV (`@media (min-width: 1920px)`).
 */
export function auditFocusVisibleScale(namedStylesheets) {
  const violations = [];
  const scaleRe = /\bscale(?:3d|x|y)?\s*\(/i;
  const tvMediaRe = /min-width\s*:\s*1920px/i;

  for (const [name, css] of namedStylesheets) {
    const rules = parseCssRules(css);
    for (const rule of rules) {
      if (!rule.selector.includes(':focus-visible')) continue;
      if (tvMediaRe.test(rule.mediaContext)) continue;
      for (const { prop, value } of rule.declarations) {
        if (prop === 'transform' && scaleRe.test(value)) {
          violations.push({
            file: name,
            selector: rule.selector,
            mediaContext: rule.mediaContext || '(global)',
            value
          });
        }
      }
    }
  }
  return violations;
}

/**
 * Detects hardcoded mobile drawer `top: 65px` / `top: 80px` hacks.
 */
export function auditHardcodedDrawerTop(namedStylesheets) {
  const violations = [];
  const badTopRe = /^(?:65|80)px(?:\s*!important)?$/i;

  for (const [name, css] of namedStylesheets) {
    const rules = parseCssRules(css);
    for (const rule of rules) {
      for (const { prop, value } of rule.declarations) {
        if (prop === 'top' && badTopRe.test(value.trim())) {
          violations.push({
            file: name,
            selector: rule.selector,
            mediaContext: rule.mediaContext || '(global)',
            value
          });
        }
      }
    }
  }
  return violations;
}

/**
 * Checks for nested `.glass-card` containers in static HTML markup.
 */
function hasNestedClass(markup, targetClass) {
  const tagRe = /<(\/?)(div|section|article|aside|form|main|header|footer|figure)\b([^>]*)>/gi;
  const stack = [];
  let match;
  while ((match = tagRe.exec(markup)) !== null) {
    const isClose = match[1] === '/';
    const tag = match[2].toLowerCase();
    const attrs = match[3] || '';
    const isSelfClose = /\/\s*$/.test(attrs);
    if (!isClose) {
      const classMatch = attrs.match(/\bclass\s*=\s*(["'])([\s\S]*?)\1/i);
      const classes = classMatch ? classMatch[2].split(/\s+/) : [];
      const isTarget = classes.includes(targetClass);
      if (isTarget && stack.some((item) => item.isTarget)) {
        return true;
      }
      if (!isSelfClose) stack.push({ tag, isTarget });
    } else {
      for (let k = stack.length - 1; k >= 0; k--) {
        if (stack[k].tag === tag) {
          stack.splice(k);
          break;
        }
      }
    }
  }
  return false;
}

/* ==========================================================================
   Browser Runtime Audit (`runAntiAiAndQualityAudit(document)`)
   ========================================================================== */

export function runAntiAiAndQualityAudit(root = document) {
  const issues = [];

  // 1. Heading Audit (H1-H6): no gradient text, no emojis in headings, valid hierarchy
  const headings = Array.from(root.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  let lastLevel = 0;

  headings.forEach((el) => {
    let style = {};
    try {
      if (typeof window !== 'undefined' && window.getComputedStyle && el instanceof window.Element) {
        style = window.getComputedStyle(el) || {};
      }
    } catch {
      style = {};
    }

    const bgImage = style.backgroundImage || (el.style && el.style.backgroundImage) || '';
    const bgClip =
      style.webkitBackgroundClip ||
      style.backgroundClip ||
      (el.style && el.style.webkitBackgroundClip) ||
      '';
    const textFill =
      style.webkitTextFillColor || (el.style && el.style.webkitTextFillColor) || '';

    const level = parseInt(el.tagName.replace('H', ''), 10);
    const text = el.textContent ? el.textContent.trim() : '';

    if (
      bgImage.includes('gradient') ||
      bgClip === 'text' ||
      textFill === 'transparent' ||
      textFill.includes('rgba(0, 0, 0, 0)')
    ) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Anti-AI Design',
        element: el.tagName,
        snippet: text.slice(0, 60),
        reason: 'Prohibición violada: Titular con degradado o background-clip: text.'
      });
    }

    if (EMOJI_REGEX.test(text)) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Anti-AI Design',
        element: el.tagName,
        snippet: text.slice(0, 60),
        reason: 'Prohibición violada: Uso de emojis en titular como iconografía.'
      });
    }

    if (lastLevel > 0 && level > lastLevel + 1) {
      issues.push({
        severity: 'HIGH',
        dimension: 'SEO Semántico',
        element: el.tagName,
        snippet: text.slice(0, 60),
        reason: `Salto de jerarquía de encabezados: de H${lastLevel} a H${level}.`
      });
    }
    lastLevel = level;
  });

  // 2. Artificial AI Badges
  root
    .querySelectorAll('.badge, .eyebrow, .kicker, .tag, [class*="badge"], [class*="eyebrow"]')
    .forEach((badge) => {
      const text = badge.textContent ? badge.textContent.trim().toLowerCase() : '';
      if (text.length > 0 && text.length < 45) {
        if (AI_BADGES.some((b) => text.includes(b))) {
          issues.push({
            severity: 'CRITICAL_REJECT',
            dimension: 'Anti-AI Design',
            element: badge.tagName,
            snippet: text.slice(0, 50),
            reason: 'Huella de IA detectada: Píldora/Badge genérico tipo "AI-Powered".'
          });
        }
      }
    });

  // 3. Links & Input Hygiene
  root.querySelectorAll('a').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href.startsWith('javascript:void')) {
      issues.push({
        severity: 'HIGH',
        dimension: 'Accesibilidad',
        element: 'A',
        snippet: href,
        reason: 'Enlace vacío con javascript:void(0) detectado. Usar <button> semántico.'
      });
    }
    if (href.includes('%20')) {
      issues.push({
        severity: 'MEDIUM',
        dimension: 'Calidad URL',
        element: 'A',
        snippet: href,
        reason: 'URL mal formada con espacios (%20) detectada.'
      });
    }
  });

  root.querySelectorAll('input[type="number"]').forEach((inp) => {
    issues.push({
      severity: 'HIGH',
      dimension: 'Input UX (W6)',
      element: 'INPUT',
      snippet: inp.id || inp.name || 'number-input',
      reason: 'Prohibido type="number" en campos monetarios/numéricos; usar type="text" + inputmode="numeric".'
    });
  });

  // 4. Auto-generator Meta Tags & Template Residues
  root.querySelectorAll('meta[name="generator"]').forEach((meta) => {
    const content = meta.getAttribute('content') || '';
    if (AI_GENERATORS.some((g) => content.toLowerCase().includes(g))) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Anti-AI Design',
        element: 'META',
        snippet: content,
        reason: `Metaetiqueta de constructor automático detectada: "${content}".`
      });
    }
  });

  const bodyText = root.body ? root.body.innerText || root.body.textContent || '' : '';
  TEMPLATE_RESIDUES.forEach((residue) => {
    if (bodyText.includes(residue)) {
      issues.push({
        severity: 'HIGH',
        dimension: 'Localización',
        element: 'BODY',
        snippet: residue,
        reason: `Cadena de plantilla sin localizar detectada: "${residue}".`
      });
    }
  });

  // 5. Redundant Nested Cards
  root.querySelectorAll('.card .card, .bento-item .bento-item, .glass-card .glass-card').forEach((nested) => {
    issues.push({
      severity: 'HIGH',
      dimension: 'Anti-AI Design / Jerarquía UX',
      element: nested.tagName || 'DIV',
      snippet: (nested.textContent || '').trim().slice(0, 50),
      reason: 'Tarjetas anidadas redundantes detectadas.'
    });
  });

  // 6. WebAtelier v3.1.0 — Single <nav> in DOM
  const navElements = root.querySelectorAll('nav');
  if (navElements.length > 1) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'Arquitectura DOM v3.1',
      element: 'NAV',
      snippet: `${navElements.length} <nav> elements`,
      reason: `Duplicación de navegación detectada: ${navElements.length} elementos <nav> (máximo permitido: 1).`
    });
  } else if (navElements.length === 0) {
    issues.push({
      severity: 'HIGH',
      dimension: 'Arquitectura DOM v3.1',
      element: 'NAV',
      snippet: '0 <nav> elements',
      reason: 'Falta el elemento semántico único <nav>.'
    });
  }

  // 7. WebAtelier v3.1.0 — Zero Nested Modals (#3)
  const openBackdrops = root.querySelectorAll('.backdrop.open');
  if (openBackdrops.length > 1) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'Anti-Slop #3 (Zero Nested Modals)',
      element: '.backdrop.open',
      snippet: `${openBackdrops.length} open overlays`,
      reason: `Modales apilados detectados (${openBackdrops.length} .backdrop.open simultáneos; máximo: 1).`
    });
  }

  // 8. WebAtelier v3.1.0 — Exception-Only Badges (#6)
  const badgePills = root.querySelectorAll('.badge-pill');
  if (badgePills.length > 3) {
    issues.push({
      severity: 'HIGH',
      dimension: 'Anti-Slop #6 (Exception Badges)',
      element: '.badge-pill',
      snippet: `${badgePills.length} instances`,
      reason: `Exceso de .badge-pill (${badgePills.length}; máximo 3 reservados a excepciones reales).`
    });
  }

  // 9. WebAtelier v3.1.0 — Inline style with literal colors
  const literalColorRe = /(?:#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsla?\s*\()/i;
  root.querySelectorAll('[style]').forEach((el) => {
    const inlineStyle = el.getAttribute('style') || '';
    if (literalColorRe.test(inlineStyle)) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Token Discipline v3.1',
        element: el.tagName,
        snippet: inlineStyle.slice(0, 60),
        reason: 'Atributo inline style="..." con color literal detectado; usar tokens CSS.'
      });
    }
  });

  // 10. WebAtelier v3.1.0 — CLS = 0 Media Dimensions (#7)
  root.querySelectorAll('img').forEach((img) => {
    const hasDims = img.hasAttribute('width') && img.hasAttribute('height');
    if (!hasDims) {
      issues.push({
        severity: 'HIGH',
        dimension: 'CLS = 0 (#7)',
        element: 'IMG',
        snippet: img.getAttribute('src') || img.id || 'img',
        reason: 'Imagen sin atributos explícitos width y height (riesgo CLS).'
      });
    }
  });

  root.querySelectorAll('canvas').forEach((cv) => {
    const hasDims = cv.hasAttribute('width') && cv.hasAttribute('height');
    if (!hasDims) {
      issues.push({
        severity: 'HIGH',
        dimension: 'CLS = 0 (#7)',
        element: 'CANVAS',
        snippet: cv.id || 'canvas',
        reason: 'Canvas sin atributos explícitos width y height (riesgo CLS).'
      });
    }
  });

  return {
    passed: !issues.some((i) => i.severity === 'CRITICAL_REJECT'),
    totalIssues: issues.length,
    criticalCount: issues.filter((i) => i.severity === 'CRITICAL_REJECT').length,
    issues
  };
}

/* ==========================================================================
   Node.js Static CLI Gate (`node scripts/anti-ai-dom-auditor.js`)
   ========================================================================== */

async function runCliAudit() {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const rootDir = process.cwd();
  const issues = [];

  const requiredFiles = [
    'index.html',
    'dist/index.html',
    'llms.txt',
    'robots.txt',
    'sitemap.xml',
    'styles/tokens.css',
    'styles/base.css',
    'styles/components.css',
    'styles/sections.css',
    'styles/atelier-v4.css',
    'core/ui.js',
    'modules/cartConcept.js'
  ];

  for (const rel of requiredFiles) {
    if (!fs.existsSync(path.join(rootDir, rel))) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Build & LLMO',
        file: rel,
        reason: `Archivo requerido faltante: ${rel}`
      });
    }
  }

  if (issues.length) {
    console.error('WebAtelier v3.1.0 CLI Audit FAILED (missing files):', issues);
    process.exit(1);
  }

  const read = (rel) => fs.readFileSync(path.join(rootDir, rel), 'utf8');
  const indexHtml = read('index.html');
  const distHtml = read('dist/index.html');
  const tokensCss = read('styles/tokens.css');
  const baseCss = read('styles/base.css');
  const compCss = read('styles/components.css');
  const sectionsCss = read('styles/sections.css');
  const atelierCss = read('styles/atelier-v4.css');
  const uiJs = read('core/ui.js');
  const cartJs = read('modules/cartConcept.js');
  const robotsTxt = read('robots.txt');
  const llmsTxt = read('llms.txt');
  const sitemapXml = read('sitemap.xml');

  const nonTokenSheets = [
    ['styles/base.css', baseCss],
    ['styles/components.css', compCss],
    ['styles/sections.css', sectionsCss],
    ['styles/atelier-v4.css', atelierCss]
  ];
  const allSheets = [['styles/tokens.css', tokensCss], ...nonTokenSheets];

  const indexMarkup = stripHtmlNoise(indexHtml);
  const distMarkup = stripHtmlNoise(distHtml);

  // Check 1: Anti-AI CSS rules (no background-clip: text)
  for (const [name, css] of allSheets) {
    const rules = parseCssRules(css);
    for (const rule of rules) {
      for (const { prop, value } of rule.declarations) {
        if (
          (prop === 'background-clip' || prop === '-webkit-background-clip') &&
          value.replace(/!important/i, '').trim().toLowerCase() === 'text'
        ) {
          issues.push({
            severity: 'CRITICAL_REJECT',
            dimension: 'Anti-AI Design',
            file: name,
            reason: `Detectado ${prop}: text en selector "${rule.selector}".`
          });
        }
      }
    }
  }

  // Check 2: Headings (no emojis inside <h1>..<h6>, AI badges, generator meta, template residue, nested .glass-card)
  const headingMatches = [...indexMarkup.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  for (const m of headingMatches) {
    const plain = m[2].replace(/<[^>]+>/g, '').trim();
    if (EMOJI_REGEX.test(plain)) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Anti-AI Design',
        file: 'index.html',
        reason: `Emoji prohibido en <h${m[1]}>: ${plain.slice(0, 40)}`
      });
    }
  }

  for (const [label, markup] of [
    ['index.html', indexMarkup],
    ['dist/index.html', distMarkup]
  ]) {
    const lowerMarkup = markup.toLowerCase();
    for (const badge of AI_BADGES) {
      if (lowerMarkup.includes(badge)) {
        issues.push({
          severity: 'CRITICAL_REJECT',
          dimension: 'Anti-AI Design',
          file: label,
          reason: `Huella de IA prohibida detectada: "${badge}".`
        });
      }
    }
    const genMatches = [...markup.matchAll(/<meta[^>]+name=["']generator["'][^>]*content=["']([^"']+)["'][^>]*>/gi)];
    for (const gm of genMatches) {
      if (AI_GENERATORS.some((g) => gm[1].toLowerCase().includes(g))) {
        issues.push({
          severity: 'CRITICAL_REJECT',
          dimension: 'Anti-AI Design',
          file: label,
          reason: `Metaetiqueta generator prohibida: "${gm[1]}".`
        });
      }
    }
    for (const residue of TEMPLATE_RESIDUES) {
      if (markup.includes(residue)) {
        issues.push({
          severity: 'HIGH',
          dimension: 'Localización',
          file: label,
          reason: `Cadena de plantilla sin localizar detectada: "${residue}".`
        });
      }
    }
    if (hasNestedClass(markup, 'glass-card')) {
      issues.push({
        severity: 'HIGH',
        dimension: 'Anti-AI Design / Jerarquía UX',
        file: label,
        reason: 'Contenedores .glass-card anidados detectados.'
      });
    }
  }

  // Check 3: Zero <input type="number"> & zero javascript:void links
  for (const [label, markup] of [
    ['index.html', indexMarkup],
    ['dist/index.html', distMarkup]
  ]) {
    if (/<input\b[^>]+type=["']number["']/i.test(markup)) {
      issues.push({
        severity: 'HIGH',
        dimension: 'Input UX (W6)',
        file: label,
        reason: 'Detectado <input type="number">.'
      });
    }
    if (/href=["']javascript:void/i.test(markup)) {
      issues.push({
        severity: 'HIGH',
        dimension: 'Accesibilidad',
        file: label,
        reason: 'Detectado href="javascript:void".'
      });
    }
  }

  // Check 4 (a): Single <nav> in index.html and dist/index.html
  for (const [label, markup] of [
    ['index.html', indexMarkup],
    ['dist/index.html', distMarkup]
  ]) {
    const navTags = markup.match(/<nav\b[^>]*>/gi) || [];
    if (navTags.length !== 1) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Arquitectura DOM v3.1 (Single <nav>)',
        file: label,
        reason: `Se encontraron ${navTags.length} elementos <nav> (requerido exactamente 1).`
      });
    }
    if (/<nav\b[^>]*class=["'][^"']*mobile-dock[^"']*["']/i.test(markup)) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Arquitectura DOM v3.1 (Single <nav>)',
        file: label,
        reason: '.mobile-dock no debe usar <nav> duplicado; usar <div role="toolbar">.'
      });
    }
  }

  // Check 5 (b): Zero Nested Modals (#3)
  const stripJsComments = (src) =>
    src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\])\/\/[^\n]*/g, '$1');
  const uiJsCode = stripJsComments(uiJs);
  const cartJsCode = stripJsComments(cartJs);
  const hasOpenOverlayFn = /function\s+openOverlay\b|const\s+openOverlay\s*=/.test(uiJsCode);
  const enforcesSingleOverlay =
    hasOpenOverlayFn &&
    uiJsCode.includes('.backdrop.open') &&
    /closeOverlay|classList\.remove\(\s*['"]open['"]\s*\)/.test(uiJsCode);
  if (!enforcesSingleOverlay) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'Anti-Slop #3 (Zero Nested Modals)',
      file: 'core/ui.js',
      reason: 'openOverlay() debe cerrar cualquier otro .backdrop.open activo para impedir modales apilados.'
    });
  }
  if (/openOverlay\s*\(\s*['"]orderReceiptModal['"]\s*\)/.test(cartJsCode)) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'Anti-Slop #3 (Zero Nested Modals)',
      file: 'modules/cartConcept.js',
      reason: '#orderReceiptModal no debe apilarse sobre #bagDrawer; renderizar el recibo inline dentro de #bagDrawer.'
    });
  }

  // Check 6 (c): Zero thick colored side borders (#1)
  const thickBorders = auditThickSideBorders(nonTokenSheets);
  for (const v of thickBorders) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'Anti-Slop #1 (No Thick Side Borders)',
      file: v.file,
      reason: `Borde lateral grueso prohibido (${v.prop}: ${v.value}) en "${v.selector}".`
    });
  }

  // Check 7 (d): CLS = 0 dimensions (#7)
  const parsedAllRules = allSheets.flatMap(([, css]) => parseCssRules(css));
  const hasCssDimensionLock = (id, classList) => {
    const needles = [];
    if (id) needles.push(`#${id}`);
    for (const cls of classList || []) {
      if (cls) needles.push(`.${cls}`);
    }
    if (!needles.length) return false;
    return parsedAllRules.some((rule) => {
      const selectorMatches = needles.some((needle) => rule.selector.includes(needle));
      if (!selectorMatches) return false;
      return rule.declarations.some(
        ({ prop }) => prop === 'aspect-ratio' || prop === 'height' || prop === 'min-height'
      );
    });
  };

  const imgTags = [...indexMarkup.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgTags) {
    const attrs = m[1];
    if (!/\bwidth\s*=/i.test(attrs) || !/\bheight\s*=/i.test(attrs)) {
      issues.push({
        severity: 'HIGH',
        dimension: 'CLS = 0 (#7)',
        file: 'index.html',
        reason: `<img> sin atributos explícitos width y height: <img${attrs.slice(0, 60)}>`
      });
    }
  }
  const allCssText = allSheets.map(([, c]) => c).join('\n');
  const canvasTags = [...indexMarkup.matchAll(/<canvas\b([^>]*)>/gi)];
  for (const m of canvasTags) {
    const attrs = m[1];
    const hasAttrs = /\bwidth\s*=/i.test(attrs) && /\bheight\s*=/i.test(attrs);
    const idMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
    const clsMatch = attrs.match(/\bclass\s*=\s*["']([^"']+)["']/i);
    const classList = clsMatch ? clsMatch[1].trim().split(/\s+/) : [];
    const hasCssLock = hasCssDimensionLock(idMatch ? idMatch[1] : null, classList);
    if (!hasAttrs && !hasCssLock) {
      issues.push({
        severity: 'HIGH',
        dimension: 'CLS = 0 (#7)',
        file: 'index.html',
        reason: `<canvas> sin width/height explícitos ni bloqueo CSS: <canvas${attrs.slice(0, 60)}>`
      });
    }
  }
  const svgTags = [...indexMarkup.matchAll(/<svg\b([^>]*)>/gi)];
  for (const m of svgTags) {
    const attrs = m[1];
    const hasViewBox = /\bviewBox\s*=/i.test(attrs);
    const hasDims = /\bwidth\s*=/i.test(attrs) && /\bheight\s*=/i.test(attrs);
    if (!hasViewBox && !hasDims) {
      issues.push({
        severity: 'HIGH',
        dimension: 'CLS = 0 (#7)',
        file: 'index.html',
        reason: `<svg> independiente sin viewBox ni width/height: <svg${attrs.slice(0, 60)}>`
      });
    }
  }
  const clsSlots = ['brandLogoSlot', 'chileMapSvgSlot', 'anatomySvgSlot', 'merchLabSvgSlot', 'dressSvgSlot'];
  for (const slotId of clsSlots) {
    const tagMatch = indexMarkup.match(new RegExp(`<[^>]+\\bid=["']${slotId}["'][^>]*>`, 'i'));
    if (!tagMatch) continue;
    const clsMatch = tagMatch[0].match(/\bclass\s*=\s*["']([^"']+)["']/i);
    const classList = clsMatch ? clsMatch[1].trim().split(/\s+/) : [];
    if (!hasCssDimensionLock(slotId, classList)) {
      issues.push({
        severity: 'HIGH',
        dimension: 'CLS = 0 (#7)',
        file: 'styles/*.css',
        reason: `Slot visual #${slotId} sin dimensión/aspect-ratio explícito en CSS (riesgo CLS).`
      });
    }
  }

  // Check 8 (e): Zero inline style="..." with literal colors (and zero inline style="..." in index.html)
  const literalColorRe = /(?:#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsla?\s*\()/i;
  const inlineStyles = [...indexMarkup.matchAll(/\sstyle\s*=\s*(["'])([\s\S]*?)\1/gi)];
  let inlineColorViolations = 0;
  for (const m of inlineStyles) {
    const val = m[2].trim();
    if (literalColorRe.test(val)) {
      inlineColorViolations++;
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Token Discipline v3.1 (Inline Styles)',
        file: 'index.html',
        reason: `style="..." con color literal prohibido: "${val.slice(0, 70)}".`
      });
    }
  }
  if (inlineStyles.length > inlineColorViolations) {
    issues.push({
      severity: 'HIGH',
      dimension: 'Token Discipline v3.1 (Inline Styles)',
      file: 'index.html',
      reason: `Se detectaron ${inlineStyles.length} atributos style="..." inline en index.html (objetivo v3.1: 0).`
    });
  }

  // Check 9 (f): Strict backdrop-filter budget (<= 10 floating surfaces)
  const backdropAudit = auditBackdropFilterBudget(nonTokenSheets, 10);
  if (!backdropAudit.passed) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'Optical Craft v3.1 (Backdrop Budget)',
      file: 'styles/*.css',
      reason: `Presupuesto de backdrop-filter excedido: ${backdropAudit.count}/10 declaraciones activas (${backdropAudit.hits.map((h) => `${h.file}:${h.selector}`).slice(0, 6).join(', ')}...).`
    });
  }

  // Check 10 (g): Zero hardcoded hex/rgba outside styles/tokens.css
  const hardcodedColors = auditHardcodedColors(nonTokenSheets);
  if (hardcodedColors.length > 0) {
    for (const v of hardcodedColors.slice(0, 12)) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Token Discipline v3.1 (Zero Hardcoded Colors)',
        file: v.file,
        reason: `Color literal fuera de tokens.css en "${v.selector}" -> ${v.prop}: ${v.value}`
      });
    }
    if (hardcodedColors.length > 12) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Token Discipline v3.1 (Zero Hardcoded Colors)',
        file: 'styles/*.css',
        reason: `... y ${hardcodedColors.length - 12} colores literales adicionales fuera de styles/tokens.css.`
      });
    }
  }

  // Check 11 (h): :focus-visible scale() restricted to Smart TV (>= 1920px)
  const focusScaleViolations = auditFocusVisibleScale(nonTokenSheets);
  for (const v of focusScaleViolations) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'Accesibilidad WCAG 2.2 AA (:focus-visible)',
      file: v.file,
      reason: `transform: scale() dentro de :focus-visible fuera de @media (min-width: 1920px): "${v.selector}" (${v.mediaContext}) -> ${v.value}`
    });
  }

  // Check 12 (i): Exception-only badges (#6) — max 3 .badge-pill in index.html
  const badgePillMatches = indexMarkup.match(/\bclass\s*=\s*["'][^"']*\bbadge-pill\b[^"']*["']/gi) || [];
  if (badgePillMatches.length > 3) {
    issues.push({
      severity: 'HIGH',
      dimension: 'Anti-Slop #6 (Exception Badges)',
      file: 'index.html',
      reason: `Exceso de .badge-pill en index.html: ${badgePillMatches.length} instancias (máximo permitido: 3).`
    });
  }

  // Check 13 (j): Mathematical WCAG 2.2 AA Contrast Verification (>= 4.5:1)
  const contrastAudit = auditWcagContrastTokens(tokensCss);
  for (const fail of contrastAudit.failures) {
    issues.push({
      severity: 'CRITICAL_REJECT',
      dimension: 'WCAG 2.2 AA Contrast',
      file: 'styles/tokens.css',
      reason: fail.reason
    });
  }

  // Check 14 (k): Touch targets >= 44px, Multi-Viewport Invariants & No Hardcoded top: 65px/80px Drawer Hack
  const cssAll = allCssText;
  const invariants = [
    ['--tap-min: 44px', 'Zonas táctiles mínimas 44px'],
    ['--input-font-min: 1rem', 'Inputs mínimos 16px (anti-zoom móvil)'],
    ['100dvh', 'Viewport dinámico 100dvh'],
    ['-webkit-tap-highlight-color: transparent', 'Sin destello gris táctil'],
    ['prefers-reduced-motion', 'Guardia prefers-reduced-motion'],
    ['min-width: 1920px', 'Soporte Smart TV / 10-foot UI']
  ];
  for (const [needle, desc] of invariants) {
    if (!cssAll.includes(needle)) {
      issues.push({
        severity: 'HIGH',
        dimension: 'Responsive & Native Mobile',
        file: 'styles/*.css',
        reason: `Falta invariante: ${desc} (${needle})`
      });
    }
  }
  const drawerTopHacks = auditHardcodedDrawerTop(nonTokenSheets);
  for (const v of drawerTopHacks) {
    issues.push({
      severity: 'HIGH',
      dimension: 'Responsive & Native Mobile',
      file: v.file,
      reason: `Offset hardcodeado prohibido (${v.value}) en "${v.selector}"; usar posicionamiento dinámico relativo a .navbar.`
    });
  }

  // Check 15: SEO / AEO / GEO / LLMO (JSON-LD NGO + FAQPage, llms.txt, robots.txt AI bots, sitemap.xml)
  for (const [label, html] of [
    ['index.html', indexHtml],
    ['dist/index.html', distHtml]
  ]) {
    const ldMatch = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
    if (!ldMatch) {
      issues.push({
        severity: 'HIGH',
        dimension: 'SEO / AEO / GEO',
        file: label,
        reason: 'Falta bloque Schema.org JSON-LD.'
      });
    } else {
      try {
        const parsed = JSON.parse(ldMatch[1]);
        const serialized = JSON.stringify(parsed);
        if (!serialized.includes('"NGO"') || !serialized.includes('"FAQPage"')) {
          issues.push({
            severity: 'HIGH',
            dimension: 'SEO / AEO / GEO',
            file: label,
            reason: 'JSON-LD debe incluir tipos NGO y FAQPage.'
          });
        }
      } catch (err) {
        issues.push({
          severity: 'CRITICAL_REJECT',
          dimension: 'SEO / AEO / GEO',
          file: label,
          reason: `JSON-LD inválido: ${err.message}`
        });
      }
    }
  }

  for (const bot of ['GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    if (!robotsTxt.includes(bot)) {
      issues.push({
        severity: 'HIGH',
        dimension: 'LLMO / GEO',
        file: 'robots.txt',
        reason: `Falta directiva para rastreador generativo: ${bot}`
      });
    }
  }
  if (!robotsTxt.includes('Sitemap:')) {
    issues.push({
      severity: 'HIGH',
      dimension: 'SEO / LLMO',
      file: 'robots.txt',
      reason: 'Falta directiva Sitemap: en robots.txt.'
    });
  }
  if (llmsTxt.length < 400 || !llmsTxt.includes('Fundación Galgos Chile')) {
    issues.push({
      severity: 'HIGH',
      dimension: 'LLMO',
      file: 'llms.txt',
      reason: 'llms.txt incompleto.'
    });
  }
  if (!sitemapXml.includes('<loc>') || !sitemapXml.includes('<lastmod>')) {
    issues.push({
      severity: 'HIGH',
      dimension: 'SEO',
      file: 'sitemap.xml',
      reason: 'sitemap.xml incompleto (requiere <loc> y <lastmod>).'
    });
  }

  const critical = issues.filter((i) => i.severity === 'CRITICAL_REJECT');
  console.log('==================================================================');
  console.log(
    `WebAtelier v3.1.0 Anti-AI & Optical Craft Audit -> ${issues.length === 0 ? 'PASS (0 issues)' : `${issues.length} issue(s) [${critical.length} critical]`}`
  );
  console.log(`  [v3.1] Single <nav>        : index.html=${(indexMarkup.match(/<nav\b[^>]*>/gi) || []).length}, dist=${(distMarkup.match(/<nav\b[^>]*>/gi) || []).length}`);
  console.log(`  [v3.1] Backdrop Budget     : ${backdropAudit.count}/${backdropAudit.maxBudget} floating surfaces`);
  console.log(`  [v3.1] Token Discipline    : ${hardcodedColors.length} hardcoded colors outside tokens.css · ${inlineStyles.length} inline styles in index.html`);
  console.log(`  [v3.1] Anti-Slop Borders   : ${thickBorders.length} thick side borders · ${badgePillMatches.length}/3 .badge-pill`);
  console.log(`  [v3.1] WCAG 2.2 AA Math    : ${contrastAudit.passedPairs}/${contrastAudit.totalPairs} pairs >= 4.5:1 (min ${contrastAudit.minRatio}:1)`);
  console.log(`  [v3.1] Focus & Mobile/TV   : ${focusScaleViolations.length} non-TV focus scale · ${drawerTopHacks.length} drawer top hacks`);
  console.log(`  [W8-9] Headings & LLMO     : ${headingMatches.length} headings checked · JSON-LD (NGO+FAQPage) + llms.txt + robots.txt`);
  for (const iss of issues) {
    console.log(`  [${iss.severity}] (${iss.dimension}) ${iss.file || ''}: ${iss.reason}`);
  }
  console.log('==================================================================');

  if (critical.length > 0 || issues.length > 0) {
    process.exit(1);
  }
}

if (
  typeof process !== 'undefined' &&
  process.argv &&
  process.argv[1] &&
  process.argv[1].endsWith('anti-ai-dom-auditor.js')
) {
  runCliAudit();
}
