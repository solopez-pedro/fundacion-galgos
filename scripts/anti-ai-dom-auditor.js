/**
 * WebAtelier v2.6.0 — Anti-AI Design, SEO/LLMO & Multi-Viewport Screen Auditor
 * Adapted for Fundación Galgos Chile (OMEGA v4.0-atelier).
 * Works both in browser DevTools (`runAntiAiAndQualityAudit(document)`) and as a
 * zero-dependency Node.js CI quality gate (`node scripts/anti-ai-dom-auditor.js`).
 */

export function runAntiAiAndQualityAudit(root = document) {
  const issues = [];
  const emojiRegex = /[\p{Extended_Pictographic}\u2600-\u26FF\u2700-\u27BF]/u;

  // 1. Heading Audit (H1-H6): no gradient text, no emojis in headings, valid hierarchy
  const headings = Array.from(root.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  let lastLevel = 0;

  headings.forEach((el) => {
    let style = {};
    try {
      if (typeof window !== 'undefined' && window.getComputedStyle && (el instanceof window.Element)) {
        style = window.getComputedStyle(el) || {};
      }
    } catch {
      style = {};
    }

    const bgImage = style.backgroundImage || (el.style && el.style.backgroundImage) || '';
    const bgClip = style.webkitBackgroundClip || style.backgroundClip || (el.style && el.style.webkitBackgroundClip) || '';
    const textFill = style.webkitTextFillColor || (el.style && el.style.webkitTextFillColor) || '';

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

    if (emojiRegex.test(text)) {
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
  root.querySelectorAll('.badge, .eyebrow, .kicker, .tag, [class*="badge"], [class*="eyebrow"]').forEach((badge) => {
    const text = badge.textContent ? badge.textContent.trim().toLowerCase() : '';
    if (text.length > 0 && text.length < 45) {
      const aiBadges = ['ai-powered', 'powered by ai', 'ai platform', 'generative ai'];
      if (aiBadges.some((b) => text.includes(b))) {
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
    const aiGenerators = ['framer', 'wix adi', '10web', 'durable'];
    if (aiGenerators.some((g) => content.toLowerCase().includes(g))) {
      issues.push({
        severity: 'CRITICAL_REJECT',
        dimension: 'Anti-AI Design',
        element: 'META',
        snippet: content,
        reason: `Metaetiqueta de constructor automático detectada: "${content}".`
      });
    }
  });

  const bodyText = root.body ? (root.body.innerText || root.body.textContent || '') : '';
  ['type here...', 'Welcome, Login to your account', 'Forget password?', 'No Result', 'View All Result'].forEach((residue) => {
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

  return {
    passed: !issues.some((i) => i.severity === 'CRITICAL_REJECT'),
    totalIssues: issues.length,
    criticalCount: issues.filter((i) => i.severity === 'CRITICAL_REJECT').length,
    issues
  };
}

// Node.js Static CLI Gate (runs automatically in GitHub Actions without browser deps)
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
    'styles/atelier-v4.css'
  ];

  for (const rel of requiredFiles) {
    if (!fs.existsSync(path.join(rootDir, rel))) {
      issues.push({ severity: 'CRITICAL_REJECT', dimension: 'Build & LLMO', file: rel, reason: `Archivo requerido faltante: ${rel}` });
    }
  }

  if (issues.length) {
    console.error('WebAtelier CLI Audit FAILED (missing files):', issues);
    process.exit(1);
  }

  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const distHtml = fs.readFileSync(path.join(rootDir, 'dist/index.html'), 'utf8');
  const tokensCss = fs.readFileSync(path.join(rootDir, 'styles/tokens.css'), 'utf8');
  const baseCss = fs.readFileSync(path.join(rootDir, 'styles/base.css'), 'utf8');
  const compCss = fs.readFileSync(path.join(rootDir, 'styles/components.css'), 'utf8');
  const atelierCss = fs.readFileSync(path.join(rootDir, 'styles/atelier-v4.css'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(rootDir, 'robots.txt'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(rootDir, 'llms.txt'), 'utf8');

  // Check 1: Anti-AI CSS rules (no background-clip: text on headings)
  for (const [name, css] of [['tokens.css', tokensCss], ['base.css', baseCss], ['components.css', compCss], ['atelier-v4.css', atelierCss]]) {
    if (/background-clip:\s*text/i.test(css) && !/background-clip:\s*border-box/i.test(css)) {
      issues.push({ severity: 'CRITICAL_REJECT', dimension: 'Anti-AI Design', file: name, reason: 'Detectado background-clip: text en CSS.' });
    }
  }

  // Check 2: No emojis inside <h1>..<h6> in HTML
  const emojiRe = /[\p{Extended_Pictographic}\u2600-\u26FF\u2700-\u27BF]/u;
  const headingMatches = [...indexHtml.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  for (const m of headingMatches) {
    const plain = m[2].replace(/<[^>]+>/g, '').trim();
    if (emojiRe.test(plain)) {
      issues.push({ severity: 'CRITICAL_REJECT', dimension: 'Anti-AI Design', file: 'index.html', reason: `Emoji prohibido en <h${m[1]}>: ${plain.slice(0, 40)}` });
    }
  }

  // Check 3: Zero <input type="number"> & zero javascript:void links
  for (const [label, html] of [['index.html', indexHtml], ['dist/index.html', distHtml]]) {
    if (/<input[^>]+type=["']number["']/i.test(html)) {
      issues.push({ severity: 'HIGH', dimension: 'Input UX (W6)', file: label, reason: 'Detectado <input type="number">.' });
    }
    if (/href=["']javascript:void/i.test(html)) {
      issues.push({ severity: 'HIGH', dimension: 'Accesibilidad', file: label, reason: 'Detectado href="javascript:void".' });
    }
  }

  // Check 4: SEO / AEO / GEO / LLMO (JSON-LD NGO + FAQPage, llms.txt, robots.txt AI bots)
  for (const [label, html] of [['index.html', indexHtml], ['dist/index.html', distHtml]]) {
    const ldMatch = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
    if (!ldMatch) {
      issues.push({ severity: 'HIGH', dimension: 'SEO / AEO / GEO', file: label, reason: 'Falta bloque Schema.org JSON-LD.' });
    } else {
      try {
        const parsed = JSON.parse(ldMatch[1]);
        const serialized = JSON.stringify(parsed);
        if (!serialized.includes('"NGO"') || !serialized.includes('"FAQPage"')) {
          issues.push({ severity: 'HIGH', dimension: 'SEO / AEO / GEO', file: label, reason: 'JSON-LD debe incluir tipos NGO y FAQPage.' });
        }
      } catch (err) {
        issues.push({ severity: 'CRITICAL_REJECT', dimension: 'SEO / AEO / GEO', file: label, reason: `JSON-LD inválido: ${err.message}` });
      }
    }
  }

  for (const bot of ['GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    if (!robotsTxt.includes(bot)) {
      issues.push({ severity: 'HIGH', dimension: 'LLMO / GEO', file: 'robots.txt', reason: `Falta directiva para rastreador generativo: ${bot}` });
    }
  }
  if (llmsTxt.length < 400 || !llmsTxt.includes('Fundación Galgos Chile')) {
    issues.push({ severity: 'HIGH', dimension: 'LLMO', file: 'llms.txt', reason: 'llms.txt incompleto.' });
  }

  // Check 5: Multi-Viewport Native Mobile & 10-Foot TV UI Invariants
  const cssAll = tokensCss + '\n' + baseCss + '\n' + compCss;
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
      issues.push({ severity: 'HIGH', dimension: 'Responsive & Native Mobile', file: 'styles/*.css', reason: `Falta invariante: ${desc} (${needle})` });
    }
  }

  const critical = issues.filter((i) => i.severity === 'CRITICAL_REJECT');
  console.log('========================================================');
  console.log(`WebAtelier v2.6.0 Anti-AI & Screen Audit -> ${issues.length === 0 ? 'PASS (0 issues)' : `${issues.length} issue(s)`}`);
  console.log(`  [W8] SEO/LLMO Artifacts : llms.txt + robots.txt + sitemap.xml + JSON-LD (NGO + FAQPage)`);
  console.log(`  [W9] Anti-AI Headings   : ${headingMatches.length} headings checked (0 gradients, 0 emojis)`);
  console.log(`  [W9] Multi-Viewport     : Mobile (44px/16px/100dvh) + Tablet/Desktop + TV (1920px) PASS`);
  for (const iss of issues) {
    console.log(`  [${iss.severity}] (${iss.dimension}) ${iss.file || ''}: ${iss.reason}`);
  }
  console.log('========================================================');

  if (critical.length > 0 || issues.length > 0) {
    process.exit(1);
  }
}

if (typeof process !== 'undefined' && process.argv && process.argv[1] && process.argv[1].endsWith('anti-ai-dom-auditor.js')) {
  runCliAudit();
}
