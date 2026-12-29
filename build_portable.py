#!/usr/bin/env python3
"""
Compiles the modular fundacion-galgos-v2 project (OMEGA v4.0-atelier · Bloque 4)
into a single, zero-dependency portable HTML file at dist/index.html,
running automated QA checks (ESM stripping, collision detection, i18n audit,
numeric input check, SEO/LLMO + JSON-LD validation, script sanitization,
and Node.js syntax verification).
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).parent

CSS_ORDER = [
    "styles/tokens.css",
    "styles/base.css",
    "styles/components.css",
    "styles/sections.css",
    "styles/atelier-v4.css",
]

JS_ORDER = [
    "data/foundation.js",
    "data/commerce.js",
    "data/campaign.js",
    "data/institutional.js",
    "data/loyalty.js",
    "assets/svgs.js",
    "core/store.js",
    "core/formBridge.js",
    "core/inputUX.js",
    "core/i18n.js",
    "core/ui.js",
    "core/pitchMode.js",
    "modules/subscriptions.js",
    "modules/simulator.js",
    "modules/mapAndGuide.js",
    "modules/packAndStories.js",
    "modules/cartConcept.js",
    "modules/merchLab.js",
    "modules/boutiqueStudios.js",
    "modules/campaignHub.js",
    "modules/mediaStudio.js",
    "modules/institutionalHub.js",
    "modules/memberPanel.js",
    "main.js",
]


def strip_esm(code: str) -> str:
    code = re.sub(
        r'^\s*import\s+(?:[\s\S]*?\s+from\s+)?[\'"][^\'"]+[\'"];?\s*$',
        '',
        code,
        flags=re.M,
    )
    code = re.sub(r'^\s*export\s*\{[^}]*\}\s*;?\s*$', '', code, flags=re.M)
    code = re.sub(
        r'^\s*export\s+(?:default\s+)?(?=(?:async\s+)?(?:const|let|var|function|class)\b)',
        '',
        code,
        flags=re.M,
    )
    return code.strip()


def sanitize_inline_script(js: str) -> str:
    return re.sub(r'</(script)', r'<\/\1', js, flags=re.I)


def check_top_level_collisions(stripped_modules: list[tuple[str, str]]) -> list[str]:
    seen: dict[str, str] = {}
    warnings: list[str] = []
    decl_re = re.compile(
        r'^(?:async\s+)?(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)',
        flags=re.M,
    )
    for mod_path, code in stripped_modules:
        for match in decl_re.finditer(code):
            name = match.group(1)
            if name in seen and seen[name] != mod_path:
                warnings.append(f"Top-level symbol '{name}' declared in both {seen[name]} and {mod_path}")
            else:
                seen[name] = mod_path
    return warnings


def audit_i18n(html: str, i18n_path: Path) -> tuple[int, list[str]]:
    html_keys = set(re.findall(r'data-i18n(?:-placeholder|-aria)?="([^"]+)"', html))
    if not i18n_path.exists():
        return len(html_keys), ["core/i18n.js not found"]
    i18n_src = i18n_path.read_text(encoding="utf-8")
    defined_keys = set(re.findall(r'["\']?([a-zA-Z0-9_.-]+)["\']?\s*:', i18n_src))
    missing = sorted(k for k in html_keys if k not in defined_keys)
    return len(html_keys), missing


def audit_seo_llmo(html: str) -> str:
    llms_ok = (ROOT / "llms.txt").exists()
    robots_ok = (ROOT / "robots.txt").exists()
    sitemap_ok = (ROOT / "sitemap.xml").exists()
    ld_match = re.search(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>([\s\S]*?)</script>', html, flags=re.I)
    ld_ok = False
    if ld_match:
        try:
            data = json.loads(ld_match.group(1))
            raw = json.dumps(data)
            ld_ok = ('"NGO"' in raw and '"FAQPage"' in raw)
        except Exception:
            ld_ok = False
    parts = [
        f"llms.txt={'OK' if llms_ok else 'MISSING'}",
        f"robots.txt={'OK' if robots_ok else 'MISSING'}",
        f"sitemap={'OK' if sitemap_ok else 'MISSING'}",
        f"JSON-LD={'OK' if ld_ok else 'MISSING'}",
    ]
    return " · ".join(parts)


def verify_js_syntax_with_node(js_bundle: str) -> tuple[bool, str]:
    node_bin = shutil.which("node")
    if not node_bin:
        return True, "skipped (node not installed)"
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tmp:
        tmp.write(js_bundle)
        tmp_path = Path(tmp.name)
    try:
        res = subprocess.run([node_bin, "--check", str(tmp_path)], capture_output=True, text=True)
        if res.returncode == 0:
            return True, "PASS (node --check)"
        return False, res.stderr.strip() or "SyntaxError"
    finally:
        tmp_path.unlink(missing_ok=True)


def build():
    missing_files = [p for p in (CSS_ORDER + JS_ORDER + ["index.html"]) if not (ROOT / p).exists()]
    if missing_files:
        print("ERROR: Missing required files:", ", ".join(missing_files))
        sys.exit(1)

    html = (ROOT / "index.html").read_text(encoding="utf-8")

    # Inline favicon SVG so dist/index.html is 100% self-contained with zero 404s
    favicon_path = ROOT / "assets" / "favicon.svg"
    if favicon_path.exists():
        from urllib.parse import quote
        svg_raw = " ".join(favicon_path.read_text(encoding="utf-8").split())
        data_uri = f"data:image/svg+xml,{quote(svg_raw, safe='')}"
        html = html.replace('href="./assets/favicon.svg"', f'href="{data_uri}"')

    css_bundle = "\n\n".join(
        f"/* --- {p} --- */\n" + (ROOT / p).read_text(encoding="utf-8")
        for p in CSS_ORDER
    )
    html = re.sub(r'\s*<link rel="stylesheet" href="\./styles/[^"]+" />\s*', '\n', html)
    html = html.replace("</head>", f"  <style>\n{css_bundle}\n  </style>\n</head>")

    stripped_modules: list[tuple[str, str]] = []
    js_parts: list[str] = []
    for p in JS_ORDER:
        raw = (ROOT / p).read_text(encoding="utf-8")
        cleaned = strip_esm(raw)
        stripped_modules.append((p, cleaned))
        js_parts.append(f"/* --- {p} --- */\n" + cleaned)

    js_bundle = "(function() {\n'use strict';\n\n" + "\n\n".join(js_parts) + "\n})();"
    safe_js_bundle = sanitize_inline_script(js_bundle)

    collisions = check_top_level_collisions(stripped_modules)
    i18n_total, i18n_missing = audit_i18n(html, ROOT / "core" / "i18n.js")
    num_inputs = len(re.findall(r'<input[^>]+type=["\']number["\']', html, flags=re.I))
    seo_status = audit_seo_llmo(html)
    syntax_ok, syntax_msg = verify_js_syntax_with_node(js_bundle)

    script_tag = '<script type="module" src="./main.js"></script>'
    assert script_tag in html, "Missing module script tag in index.html"
    html = html.replace(script_tag, f"<script>\n{safe_js_bundle}\n  </script>")

    out = ROOT / "dist" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")

    print("=" * 56)
    print(f"OMEGA v5.0-atelier-3.1 Build Complete -> {out} ({out.stat().st_size:,} bytes)")
    print(f"  [QA] Modules bundled : {len(JS_ORDER)} JS + {len(CSS_ORDER)} CSS")
    print(f"  [QA] JS syntax check : {syntax_msg}")
    print(f"  [QA] Symbol clashes  : {len(collisions)}")
    for w in collisions[:5]:
        print(f"       WARN: {w}")
    print(f"  [QA] i18n keys audit : {i18n_total} HTML keys ({len(i18n_missing)} missing)")
    print(f"  [QA] type=\"number\"   : {num_inputs} in HTML (WebAtelier W6 target: 0)")
    print(f"  [QA] SEO/LLMO audit  : {seo_status}")
    if i18n_missing:
        print("       MISSING:", ", ".join(i18n_missing[:8]))
    print("=" * 56)

    if not syntax_ok:
        print("BUILD FAILED: JavaScript syntax error detected.")
        sys.exit(1)


if __name__ == "__main__":
    build()
