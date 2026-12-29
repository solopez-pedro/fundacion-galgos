import { COMMERCE } from '../data/commerce.js';
import { computeOrderPoints } from '../data/loyalty.js';
import { store } from '../core/store.js';
import { getLang, pick } from '../core/i18n.js';
import { formatCLP, formatCompactCLP, showToast } from '../core/ui.js';
import { addToCart } from './cartConcept.js';

export const MERCH_SUPPORTS = [
  {
    id: 'tee',
    code: 'TEE',
    name: { en: 'Organic Boxy Tee (200gsm)', es: 'Polera Orgánica Boxy (200g)' },
    short: { en: 'Organic Tee', es: 'Polera' },
    material: { en: '100% Combed Organic Cotton 200gsm', es: '100% Algodón Orgánico Peinado 200g' },
    technique: { en: 'Water-based screen print (2 inks)', es: 'Serigrafía al agua (2 tintas)' },
    sizeCurve: 'XS 8% · S 20% · M 34% · L 24% · XL 10% · XXL 4%',
    retailCLP: 16900,
    costsByBatch: { 50: 7400, 100: 6200, 300: 5100 }
  },
  {
    id: 'hoodie',
    code: 'HOD',
    name: { en: 'Solidarity Heavy Hoodie (340gsm)', es: 'Hoodie Solidario (340g)' },
    short: { en: 'Hoodie', es: 'Hoodie' },
    material: { en: 'Organic Brushed Fleece 340gsm', es: 'Franela Orgánica Cardada 340g' },
    technique: { en: 'Chest embroidery + back water print', es: 'Bordado pecho + serigrafía espalda' },
    sizeCurve: 'S 18% · M 36% · L 30% · XL 16%',
    retailCLP: 32900,
    costsByBatch: { 50: 15800, 100: 13900, 300: 11800 }
  },
  {
    id: 'tote',
    code: 'TOT',
    name: { en: 'Eco Canvas Tote (12oz)', es: 'Tote Bag Lona Eco (12oz)' },
    short: { en: 'Eco Tote', es: 'Tote Bag' },
    material: { en: '12oz Unbleached Natural Cotton Canvas', es: 'Lona Cruda Algodón 12oz (38×42 cm)' },
    technique: { en: '2-color eco screen print', es: 'Serigrafía ecológica 2 colores' },
    sizeCurve: 'One Size (38×42 cm · 60 cm straps)',
    retailCLP: 8900,
    costsByBatch: { 50: 3400, 100: 2800, 300: 2200 }
  },
  {
    id: 'martingale',
    code: 'MRT',
    name: { en: 'Anti-Slip Martingale Collar (4cm)', es: 'Collar Martingale Anti-Escape (4cm)' },
    short: { en: 'Martingale', es: 'Martingale' },
    material: { en: '4cm Padded High-Density Webbing + Steel D-Rings', es: 'Cinta Acolchada 4cm + Herraje Acero' },
    technique: { en: 'HD Dye-Sublimation + Woven Tag', es: 'Sublimación HD + Etiqueta Tejida' },
    sizeCurve: 'S/M (30–38cm) 35% · L (36–46cm) 65%',
    retailCLP: 14900,
    costsByBatch: { 50: 5900, 100: 4900, 300: 4100 }
  },
  {
    id: 'coat',
    code: 'COT',
    name: { en: 'Sighthound Fleece Coat (300g)', es: 'Abrigo Polar Galgo (300g)' },
    short: { en: 'Galgo Coat', es: 'Abrigo Polar' },
    material: { en: '300g Anti-Pill Thermal Fleece · Deep-Chest Fit', es: 'Polar Térmico 300g · Corte Pecho Profundo' },
    technique: { en: 'Reflective Piping + Embroidered Patch', es: 'Vivo Reflectante + Parche Bordado' },
    sizeCurve: 'M (64cm) 30% · L (70cm) 50% · XL (76cm) 20%',
    retailCLP: 24900,
    costsByBatch: { 50: 10900, 100: 9400, 300: 7900 }
  }
];

const LAB_COLORS = [
  { hex: '#0B585B', ink: '#FFFFFF', accent: '#C4F052', name: 'Petrol Teal', code: 'TEA' },
  { hex: '#D9551E', ink: '#FFFFFF', accent: '#DAFF75', name: 'Warm Coral', code: 'COR' },
  { hex: '#F4EFE6', ink: '#092129', accent: '#D9551E', name: 'Sand Cream', code: 'CRM' },
  { hex: '#162026', ink: '#FFFFFF', accent: '#C4F052', name: 'Charcoal', code: 'CHA' },
  { hex: '#0D9D9C', ink: '#FFFFFF', accent: '#DAFF75', name: 'Bright Aqua', code: 'AQU' }
];

const LAB_EDITIONS = [
  { id: 'runfree', code: 'RUN', label: { en: 'Run Free Classic', es: 'Run Free Clásica' } },
  { id: 'pongamos', code: 'PON', label: { en: '#PongamosLaPata', es: '#PongamosLaPata' } },
  { id: 'couch', code: '45M', label: { en: '45 MPH Couch Potato', es: '45 MPH Couch Potato' } },
  { id: 'heritage', code: 'MER', label: { en: 'Quilicura 2018 · Merlín', es: 'Quilicura 2018 · Merlín' } },
  { id: 'feb1', code: 'FB1', label: { en: 'World Galgo Day · Feb 1', es: 'Día Mundial del Galgo · 1 Feb' } }
];

function escapeXml(str) {
  return String(str || '')
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');
}

export function getSupportMeta(supportId) {
  return MERCH_SUPPORTS.find(x => x.id === supportId) || MERCH_SUPPORTS[0];
}

export function computePocEconomics(poc) {
  const unitMargin = Math.max(0, poc.retailCLP - poc.unitCostCLP);
  const marginPct = poc.retailCLP > 0 ? Math.round((unitMargin / poc.retailCLP) * 100) : 0;
  const totalCost = poc.unitCostCLP * poc.batchQty;
  const grossRevenue = poc.retailCLP * poc.batchQty;
  const netProfit = unitMargin * poc.batchQty;
  const surgeriesFunded = Math.max(1, Math.round(netProfit / 180000));
  const vetMonthsCovered = (netProfit / COMMERCE.benchmarks.monthlyVetBaselineCLP).toFixed(2);
  return { unitMargin, marginPct, totalCost, grossRevenue, netProfit, surgeriesFunded, vetMonthsCovered };
}

function buildSkuCode(ml) {
  const sup = getSupportMeta(ml.support);
  const ed = LAB_EDITIONS.find(e => e.id === ml.edition) || LAB_EDITIONS[0];
  const col = LAB_COLORS.find(c => c.hex === ml.color) || LAB_COLORS[0];
  return `FGC-${sup.code}-${ed.code}-${col.code}-26`;
}

function renderMerchLabSVG(ml) {
  const ink = ml.ink || '#FFFFFF';
  const acc = ml.accent || '#C4F052';
  const customClean = escapeXml((ml.customText || '').trim().slice(0, 24).toUpperCase());
  const scaleFactor = ml.scale === 'S' ? 0.84 : ml.scale === 'L' ? 1.14 : 1.0;
  const yShift = ml.posY === 'top' ? -14 : ml.posY === 'low' ? 14 : 0;

  let motif = '';
  if (ml.side === 'back') {
    motif = `
      <text x="130" y="96" text-anchor="middle" fill="${ink}" font-size="9.5" font-weight="700" letter-spacing="1.6">FUNDACIÓN GALGOS CHILE</text>
      <path d="M98 124 C110 112, 126 110, 142 111 L158 100 L164 104 L148 120 L152 134 H144 L138 122 C126 121, 114 124, 108 134 H100 Z" fill="${acc}"/>
      <text x="130" y="152" text-anchor="middle" fill="${ink}" font-size="7.8" opacity="0.9">100% FUNDS SIGHTHOUND RESCUE</text>
    `;
  } else {
    const map = {
      runfree: `
        <text x="130" y="102" text-anchor="middle" fill="${ink}" font-size="18" font-weight="700" letter-spacing="1">RUN FREE</text>
        <path d="M96 124 C110 112, 126 110, 144 112 L160 100 L166 105 L149 120 L154 136 H145 L139 123 C126 122, 114 126, 108 136 H99 Z" fill="${acc}"/>
      `,
      pongamos: `
        <rect x="82" y="90" width="96" height="23" rx="11.5" fill="${acc}"/>
        <text x="130" y="105" text-anchor="middle" fill="#092129" font-size="8.2" font-weight="700">#PONGAMOSLAPATA</text>
        <text x="130" y="132" text-anchor="middle" fill="${ink}" font-size="11.5" font-weight="700">NO MÁS CARRERAS</text>
      `,
      couch: `
        <text x="130" y="100" text-anchor="middle" fill="${acc}" font-size="21" font-weight="700">45 MPH</text>
        <text x="130" y="120" text-anchor="middle" fill="${ink}" font-size="10.5" font-weight="700">COUCH POTATO</text>
      `,
      heritage: `
        <circle cx="130" cy="114" r="30" fill="none" stroke="${acc}" stroke-width="2.2"/>
        <text x="130" y="108" text-anchor="middle" fill="${ink}" font-size="7.8" font-weight="700">QUILICURA</text>
        <text x="130" y="124" text-anchor="middle" fill="${acc}" font-size="13.5" font-weight="700">2018</text>
        <text x="130" y="136" text-anchor="middle" fill="${ink}" font-size="7">FOR MERLÍN</text>
      `,
      feb1: `
        <text x="130" y="98" text-anchor="middle" fill="${acc}" font-size="9.5" font-weight="700">WORLD GALGO DAY</text>
        <text x="130" y="124" text-anchor="middle" fill="${ink}" font-size="21" font-weight="700">FEB 01</text>
      `
    };
    motif = map[ml.edition] || map.runfree;
  }

  const customTag = customClean
    ? `<text x="130" y="168" text-anchor="middle" fill="${acc}" font-size="8.2" font-weight="700" letter-spacing="1.4">${customClean}</text>`
    : '';

  const printGroup = `
    <g transform="translate(130, ${122 + yShift}) scale(${scaleFactor}) translate(-130, -122)">
      ${motif}
      ${customTag}
    </g>
  `;

  if (ml.support === 'hoodie') {
    return `
      <svg viewBox="0 0 260 245" style="width:236px; height:auto;" aria-label="Hoodie PoC Preview">
        <path d="M90 36 C96 10, 164 10, 170 36 L158 54 C144 42, 116 42, 102 54 Z" fill="${ml.color}" stroke="rgba(9,33,41,0.18)" stroke-width="2"/>
        <path d="M74 36 L102 32 C115 44, 145 44, 158 32 L186 36 L236 104 L214 120 L188 86 L188 220 L72 220 L72 86 L46 120 L24 104 Z" fill="${ml.color}" stroke="rgba(9,33,41,0.16)" stroke-width="2"/>
        <line x1="118" y1="42" x2="116" y2="76" stroke="${acc}" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="142" y1="42" x2="144" y2="76" stroke="${acc}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M94 182 H166 L174 214 H86 Z" fill="rgba(0,0,0,0.14)" stroke="rgba(255,255,255,0.15)" stroke-width="1.2"/>
        ${printGroup}
      </svg>
    `;
  }

  if (ml.support === 'tote') {
    return `
      <svg viewBox="0 0 260 245" style="width:236px; height:auto;" aria-label="Eco Canvas Tote PoC Preview">
        <path d="M96 76 V34 C96 16, 164 16, 164 34 V76" fill="none" stroke="${ml.color}" stroke-width="9" stroke-linecap="round"/>
        <rect x="56" y="72" width="148" height="154" rx="14" fill="${ml.color}" stroke="rgba(9,33,41,0.18)" stroke-width="2"/>
        <line x1="58" y1="86" x2="202" y2="86" stroke="${ink}" opacity="0.22" stroke-width="1.5" stroke-dasharray="4 4"/>
        <g transform="translate(0, 20)">${printGroup}</g>
      </svg>
    `;
  }

  if (ml.support === 'martingale') {
    return `
      <svg viewBox="0 0 260 245" style="width:236px; height:auto;" aria-label="Martingale Collar PoC Preview">
        <circle cx="130" cy="126" r="78" fill="rgba(11,88,91,0.06)"/>
        <path d="M94 74 Q130 34 166 74" fill="none" stroke="${acc}" stroke-width="9" stroke-linecap="round"/>
        <circle cx="130" cy="48" r="9" fill="none" stroke="#092129" stroke-width="3.2"/>
        <ellipse cx="130" cy="130" rx="72" ry="42" fill="none" stroke="${ml.color}" stroke-width="26"/>
        <ellipse cx="130" cy="130" rx="72" ry="42" fill="none" stroke="${acc}" stroke-width="3" stroke-dasharray="10 7"/>
        <circle cx="84" cy="96" r="7" fill="#FFFFFF" stroke="#092129" stroke-width="2.6"/>
        <circle cx="176" cy="96" r="7" fill="#FFFFFF" stroke="#092129" stroke-width="2.6"/>
        <rect x="82" y="156" width="96" height="22" rx="11" fill="#092129"/>
        <text x="130" y="170" text-anchor="middle" fill="${acc}" font-size="8.2" font-weight="700" letter-spacing="1">${customClean || 'GALGOS CHILE'}</text>
      </svg>
    `;
  }

  if (ml.support === 'coat') {
    return `
      <svg viewBox="0 0 260 245" style="width:236px; height:auto;" aria-label="Sighthound Thermal Coat PoC Preview">
        <circle cx="130" cy="128" r="78" fill="rgba(11,88,91,0.06)"/>
        <path d="M40 112 C64 84, 122 80, 168 88 L190 56 L218 70 L200 110 C210 144, 194 182, 160 190 C120 184, 72 172, 38 164 C28 148, 28 126, 40 112 Z" fill="${ml.color}" stroke="rgba(9,33,41,0.16)" stroke-width="2"/>
        <path d="M46 122 C88 104, 138 102, 186 110" fill="none" stroke="${acc}" stroke-width="4" stroke-linecap="round"/>
        <rect x="108" y="144" width="38" height="36" rx="8" fill="${acc}"/>
        <text x="122" y="134" text-anchor="middle" fill="${ink}" font-size="11" font-weight="700" letter-spacing="1">${customClean || 'RUN FREE'}</text>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 260 245" style="width:236px; height:auto;" aria-label="Organic Tee PoC Preview">
      <path d="M72 30 L104 22 C115 36, 145 36, 156 22 L188 30 L238 72 L212 108 L190 90 L190 222 L70 222 L70 90 L48 108 L22 72 Z" fill="${ml.color}" stroke="rgba(9,33,41,0.16)" stroke-width="2"/>
      <path d="M104 22 C116 40, 144 40, 156 22" fill="none" stroke="${ink}" opacity="0.28" stroke-width="2.5"/>
      ${printGroup}
    </svg>
  `;
}

export function exportPocMarkdown(poc) {
  const econ = computePocEconomics(poc);
  const lang = getLang();
  const md = `# PoC Merch Spec Sheet — ${poc.sku}

**Fundación Galgos Chile · Merch Lab PoC**  
**Project ID:** \`${poc.id}\` | **Date:** ${poc.date}

## 1. Technical Specification (Tech-Pack)
* **Support / Garment:** ${pick(poc.supportName)}
* **Material:** ${pick(poc.material)}
* **Base Colorway:** ${poc.colorName} (\`${poc.color}\`) · Ink \`${poc.ink}\` · Accent \`${poc.accent}\`
* **Campaign Graphic:** ${poc.editionLabel} (${poc.side === 'front' ? 'Front' : 'Back'})
* **Custom Text Overlay:** \`${poc.customText || 'None'}\`
* **Print Scale & Position:** Scale \`${poc.scale}\` · Alignment \`${poc.posY}\`
* **Recommended Production Technique:** ${pick(poc.technique)}
* **Suggested Size Curve:** ${poc.sizeCurve}

## 2. Batch Unit Economics (CLP)
| Metric | Value |
| :--- | :--- |
| **Batch Volume** | ${poc.batchQty} units |
| **Estimated Unit Cost** | ${formatCLP(poc.unitCostCLP)} |
| **Suggested Retail Price** | ${formatCLP(poc.retailCLP)} |
| **Net Margin per Unit** | ${formatCLP(econ.unitMargin)} (${econ.marginPct}%) |
| **Total Production Outlay** | ${formatCLP(econ.totalCost)} |
| **Gross Batch Revenue** | ${formatCLP(econ.grossRevenue)} |
| **Net Fundraising Contribution** | **${formatCLP(econ.netProfit)}** |

## 3. Clinical Rescue Impact Equivalence
* Funds approx. **${econ.surgeriesFunded} specialized sighthound surgeries** (or **${econ.vetMonthsCovered} months** of the $1.102.500 CLP/mo clinical vet baseline).
`;
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${poc.sku}_TechPack.md`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(lang === 'es' ? `Ficha PoC ${poc.sku}.md descargada.` : `PoC Tech-Pack ${poc.sku}.md downloaded!`);
}

export function exportPocJSON(poc) {
  const payload = { ...poc, economics: computePocEconomics(poc) };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${poc.sku}_PoC.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(getLang() === 'es' ? `Proyecto PoC ${poc.sku}.json exportado.` : `PoC JSON ${poc.sku}.json exported!`);
}

export function exportPocTechPackPNG(poc) {
  const econ = computePocEconomics(poc);
  const lang = getLang();
  const c = document.createElement('canvas');
  c.width = 1200; c.height = 700;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#FCFDFC';
  ctx.fillRect(0, 0, 1200, 700);

  ctx.fillStyle = '#0B585B';
  ctx.fillRect(0, 0, 1200, 96);
  ctx.fillStyle = '#C4F052';
  ctx.font = "700 18px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText('FUNDACIÓN GALGOS CHILE · MERCH LAB 2.0 TECH-PACK', 44, 42);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = "700 28px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`${poc.sku} — ${pick(poc.supportName)}`, 44, 76);

  ctx.fillStyle = '#F3F7F6';
  ctx.fillRect(44, 126, 460, 520);
  ctx.strokeStyle = 'rgba(9,33,41,0.12)';
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 126, 460, 520);

  ctx.fillStyle = poc.color;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(114, 186, 320, 320, 28) : ctx.fillRect(114, 186, 320, 320);
  ctx.fill();

  ctx.fillStyle = poc.ink;
  ctx.textAlign = 'center';
  ctx.font = "700 32px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(poc.editionLabel.toUpperCase(), 274, 320);
  ctx.fillStyle = poc.accent;
  ctx.font = "700 22px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText((poc.customText || 'FUNDACIÓN GALGOS CHILE').toUpperCase(), 274, 370);
  ctx.fillStyle = poc.ink;
  ctx.font = "600 16px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`${poc.side.toUpperCase()} · SCALE ${poc.scale} · POS ${poc.posY.toUpperCase()}`, 274, 420);

  ctx.textAlign = 'left';
  const chips = [
    { lbl: 'BASE', hex: poc.color },
    { lbl: 'INK', hex: poc.ink },
    { lbl: 'ACCENT', hex: poc.accent }
  ];
  chips.forEach((ch, idx) => {
    const cx = 74 + idx * 140;
    ctx.fillStyle = ch.hex;
    ctx.fillRect(cx, 540, 36, 36);
    ctx.strokeStyle = '#092129';
    ctx.strokeRect(cx, 540, 36, 36);
    ctx.fillStyle = '#092129';
    ctx.font = "700 13px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(ch.lbl, cx + 44, 554);
    ctx.fillStyle = '#56707B';
    ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(ch.hex, cx + 44, 572);
  });

  const rx = 540;
  ctx.fillStyle = '#0B585B';
  ctx.font = "700 16px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(lang === 'es' ? '1. ESPECIFICACIÓN TÉCNICA' : '1. TECHNICAL SPECIFICATION', rx, 156);

  const specs = [
    `SKU: ${poc.sku} (${poc.id})`,
    `${lang === 'es' ? 'Material' : 'Material'}: ${pick(poc.material)}`,
    `${lang === 'es' ? 'Técnica' : 'Technique'}: ${pick(poc.technique)}`,
    `${lang === 'es' ? 'Curva Tallas' : 'Size Curve'}: ${poc.sizeCurve}`,
    `${lang === 'es' ? 'Colorway' : 'Colorway'}: ${poc.colorName} (${poc.color})`
  ];
  ctx.fillStyle = '#314C57';
  ctx.font = "500 17px 'Plus Jakarta Sans', sans-serif";
  specs.forEach((line, i) => ctx.fillText(`• ${line}`, rx, 192 + i * 32));

  ctx.fillStyle = '#D9551E';
  ctx.font = "700 16px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(lang === 'es' ? `2. UNIT ECONOMICS · LOTE ${poc.batchQty} UNIDADES` : `2. UNIT ECONOMICS · ${poc.batchQty}-UNIT BATCH`, rx, 390);

  const metrics = [
    { k: lang === 'es' ? 'Costo Unit.' : 'Unit Cost', v: formatCLP(poc.unitCostCLP) },
    { k: lang === 'es' ? 'PVP' : 'Retail', v: formatCLP(poc.retailCLP) },
    { k: lang === 'es' ? 'Margen Unit.' : 'Unit Margin', v: `${formatCLP(econ.unitMargin)} (${econ.marginPct}%)` },
    { k: lang === 'es' ? 'Recaudación Neta' : 'Net Batch Profit', v: formatCLP(econ.netProfit) }
  ];
  metrics.forEach((m, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = rx + col * 310;
    const by = 412 + row * 82;
    ctx.fillStyle = '#F3F7F6';
    ctx.fillRect(bx, by, 294, 68);
    ctx.strokeStyle = 'rgba(11,88,91,0.18)';
    ctx.strokeRect(bx, by, 294, 68);
    ctx.fillStyle = '#56707B';
    ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(m.k.toUpperCase(), bx + 14, by + 24);
    ctx.fillStyle = '#0B585B';
    ctx.font = "700 22px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(m.v, bx + 14, by + 54);
  });

  ctx.fillStyle = '#C4F052';
  ctx.fillRect(rx, 588, 604, 58);
  ctx.fillStyle = '#092129';
  ctx.font = "700 17px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(
    lang === 'es'
      ? `IMPACTO CLÍNICO: Financia ~${econ.surgeriesFunded} cirugías (${econ.vetMonthsCovered} meses base vet)`
      : `CLINICAL IMPACT: Funds ~${econ.surgeriesFunded} surgeries (${econ.vetMonthsCovered} mos vet baseline)`,
    rx + 18,
    623
  );

  const link = document.createElement('a');
  link.download = `${poc.sku}_TechPack.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  showToast(lang === 'es' ? `Lámina Tech-Pack ${poc.sku}.png descargada.` : `Tech-Pack sheet ${poc.sku}.png downloaded!`);
}

function createPocFromCurrentLab() {
  const s = store.get();
  const ml = s.merchLab;
  const sup = getSupportMeta(ml.support);
  const ed = LAB_EDITIONS.find(e => e.id === ml.edition) || LAB_EDITIONS[0];
  const sku = buildSkuCode(ml);
  const unitCostCLP = sup.costsByBatch[ml.batchQty] || sup.costsByBatch[100];

  const poc = {
    id: 'POC-' + Date.now().toString().slice(-4),
    sku,
    date: new Date().toISOString().slice(0, 10),
    support: ml.support,
    supportName: sup.name,
    color: ml.color,
    ink: ml.ink,
    accent: ml.accent,
    colorName: ml.colorName,
    edition: ml.edition,
    editionLabel: ed.label.en,
    side: ml.side,
    customText: (ml.customText || '').trim(),
    scale: ml.scale,
    posY: ml.posY,
    technique: sup.technique,
    material: sup.material,
    sizeCurve: sup.sizeCurve,
    batchQty: ml.batchQty,
    unitCostCLP,
    retailCLP: sup.retailCLP
  };

  store.update(st => {
    st.pocProjects.unshift(poc);
  });

  showToast(
    getLang() === 'es'
      ? `¡Proyecto PoC ${poc.sku} guardado! (${poc.batchQty} u. · Margen ${computePocEconomics(poc).marginPct}%)`
      : `PoC Project ${poc.sku} saved! (${poc.batchQty} units · ${computePocEconomics(poc).marginPct}% margin)`
  );
}

export function renderMerchLab() {
  const s = store.get();
  const lang = getLang();
  const ml = s.merchLab;
  const sup = getSupportMeta(ml.support);
  const sku = buildSkuCode(ml);
  const unitCostCLP = sup.costsByBatch[ml.batchQty] || sup.costsByBatch[100];
  const draftPoc = {
    id: 'DRAFT',
    sku,
    date: new Date().toISOString().slice(0, 10),
    support: ml.support,
    supportName: sup.name,
    color: ml.color,
    ink: ml.ink,
    accent: ml.accent,
    colorName: ml.colorName,
    edition: ml.edition,
    editionLabel: (LAB_EDITIONS.find(e => e.id === ml.edition) || LAB_EDITIONS[0]).label.en,
    side: ml.side,
    customText: (ml.customText || '').trim(),
    scale: ml.scale,
    posY: ml.posY,
    technique: sup.technique,
    material: sup.material,
    sizeCurve: sup.sizeCurve,
    batchQty: ml.batchQty,
    unitCostCLP,
    retailCLP: sup.retailCLP
  };
  const econ = computePocEconomics(draftPoc);

  const pocTabBtn = document.getElementById('tabStudioPocs');
  if (pocTabBtn) {
    pocTabBtn.textContent = lang === 'es'
      ? `Proyectos PoC (${s.pocProjects.length})`
      : `PoC Projects (${s.pocProjects.length})`;
  }

  const svgSlot = document.getElementById('merchLabSvgSlot');
  if (svgSlot) svgSlot.innerHTML = renderMerchLabSVG(ml);

  const metaEl = document.getElementById('merchLabMeta');
  if (metaEl) {
    metaEl.textContent = `${sku} · ${pick(sup.short)} · ${ml.colorName} · ${ml.scale} · ${ml.side.toUpperCase()}`;
  }

  const supPills = document.getElementById('labSupportPills');
  if (supPills) {
    supPills.innerHTML = MERCH_SUPPORTS.map(sp => {
      const act = sp.id === ml.support;
      return `
      <button type="button" class="pill-btn ${act ? 'active' : ''}" data-lab-support="${sp.id}" aria-pressed="${act}" style="padding:6px 12px; font-size:0.78rem;">
        ${pick(sp.short)}
      </button>
    `;
    }).join('');
    supPills.querySelectorAll('[data-lab-support]').forEach(btn => {
      btn.addEventListener('click', () => store.update(st => { st.merchLab.support = btn.dataset.labSupport; }));
    });
  }

  const frontBtn = document.getElementById('labSideFront');
  const backBtn = document.getElementById('labSideBack');
  if (frontBtn) {
    frontBtn.classList.toggle('active', ml.side === 'front');
    frontBtn.setAttribute('aria-pressed', String(ml.side === 'front'));
  }
  if (backBtn) {
    backBtn.classList.toggle('active', ml.side === 'back');
    backBtn.setAttribute('aria-pressed', String(ml.side === 'back'));
  }

  const edSel = document.getElementById('labEditionSelect');
  if (edSel) {
    edSel.innerHTML = LAB_EDITIONS.map(e =>
      `<option value="${e.id}" ${e.id === ml.edition ? 'selected' : ''}>${pick(e.label)}</option>`
    ).join('');
  }

  const scSel = document.getElementById('labScaleSelect');
  if (scSel) scSel.value = ml.scale;
  const posSel = document.getElementById('labPosSelect');
  if (posSel) posSel.value = ml.posY;
  const txtInp = document.getElementById('labCustomTextInput');
  if (txtInp && document.activeElement !== txtInp && txtInp.value !== ml.customText) txtInp.value = ml.customText;

  const swEl = document.getElementById('labColorSwatches');
  const swatchKeyOf = (hex) => ({
    '#0B585B': 'teal',
    '#D9551E': 'coral',
    '#F4EFE6': 'sand-cream',
    '#162026': 'charcoal',
    '#0D9D9C': 'aqua',
    '#C4F052': 'acid',
    '#7A3B52': 'plum'
  }[String(hex || '').toUpperCase()] || 'teal');

  if (swEl) {
    swEl.innerHTML = LAB_COLORS.map(c => {
      const act = c.hex === ml.color;
      return `
      <button type="button" class="swatch-dot ${act ? 'active' : ''}" aria-pressed="${act}"
              data-swatch="${swatchKeyOf(c.hex)}" title="${c.name} (${c.hex})" aria-label="${c.name}" data-lab-color="${c.hex}"></button>
    `;
    }).join('');
    swEl.querySelectorAll('[data-lab-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = LAB_COLORS.find(x => x.hex === btn.dataset.labColor);
        if (!picked) return;
        store.update(st => {
          st.merchLab.color = picked.hex;
          st.merchLab.ink = picked.ink;
          st.merchLab.accent = picked.accent;
          st.merchLab.colorName = picked.name;
        });
      });
    });
  }

  document.querySelectorAll('[data-lab-batch]').forEach(btn => {
    const qty = Number(btn.dataset.labBatch);
    const active = qty === ml.batchQty;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = lang === 'es' ? `${qty} u.` : `${qty} units`;
  });

  const econBox = document.getElementById('labUnitEconBox');
  if (econBox) {
    const sampleShow = (s.memberDiscountActive || s.previewMemberPrices) ? Math.round(sup.retailCLP * 0.85) : sup.retailCLP;
    const samplePts = computeOrderPoints(sampleShow, s).earned;
    econBox.innerHTML = `
      <div class="poc-econ-grid">
        <div class="poc-econ-cell">
          <span class="micro-label">${lang === 'es' ? 'Costo Unit.' : 'Unit Cost'}</span>
          <strong class="tabular-nums">${formatCLP(unitCostCLP)}</strong>
        </div>
        <div class="poc-econ-cell">
          <span class="micro-label">${lang === 'es' ? 'PVP' : 'Retail'} · +${samplePts} pts</span>
          <strong class="tabular-nums">${formatCLP(sup.retailCLP)}</strong>
        </div>
        <div class="poc-econ-cell">
          <span class="micro-label">${lang === 'es' ? 'Margen' : 'Margin'}</span>
          <strong class="tabular-nums" style="color:var(--success-deep);">${econ.marginPct}%</strong>
        </div>
        <div class="poc-econ-cell">
          <span class="micro-label">${lang === 'es' ? `Utilidad (${ml.batchQty} u.)` : `Net (${ml.batchQty} units)`}</span>
          <strong class="tabular-nums">${formatCompactCLP(econ.netProfit)}</strong>
        </div>
      </div>
      <div class="text-xs text-secondary mt-xs">
        <strong>${pick(sup.technique)}</strong> · ${lang === 'es'
          ? `Este lote financia ~<strong>${econ.surgeriesFunded} cirugías</strong> (${econ.vetMonthsCovered} meses de línea base vet).`
          : `Batch funds ~<strong>${econ.surgeriesFunded} surgeries</strong> (${econ.vetMonthsCovered} mos of vet baseline).`}
      </div>
    `;
  }

  const addSampleBtn = document.getElementById('labAddSampleBtn');
  if (addSampleBtn) {
    const sampleShow = (s.memberDiscountActive || s.previewMemberPrices) ? Math.round(sup.retailCLP * 0.85) : sup.retailCLP;
    addSampleBtn.textContent = lang === 'es'
      ? `+ Muestra a Bolsa (${formatCLP(sampleShow)})`
      : `+ Sample to Bag (${formatCLP(sampleShow)})`;
  }

  const pocGrid = document.getElementById('savedPocsGrid');
  if (pocGrid) {
    if (!s.pocProjects.length) {
      pocGrid.innerHTML = `<p class="member-empty">${lang === 'es' ? 'Aún no has guardado proyectos PoC. Diseña un artículo en Merch Designer 2.0 y pulsa "Guardar Proyecto PoC".' : 'No PoC projects saved yet. Customize an item in Merch Designer 2.0 and click "Save PoC Project".'}</p>`;
    } else {
      const batchUnit = lang === 'es' ? 'u.' : 'units';
      pocGrid.innerHTML = s.pocProjects.map(poc => {
        const pe = computePocEconomics(poc);
        const edMeta = LAB_EDITIONS.find(e => e.id === poc.edition);
        const edText = edMeta ? pick(edMeta.label) : poc.editionLabel;
        return `
          <article class="poc-card">
            <div class="flex-between flex-wrap gap-xs">
              <div class="flex-row flex-wrap gap-xs">
                <strong class="micro-label text-teal tabular-nums">${poc.sku}</strong>
                <span class="micro-label tabular-nums">· ${poc.batchQty} ${batchUnit} · ${pe.marginPct}%</span>
              </div>
              <small class="micro-label tabular-nums">${poc.date}</small>
            </div>
            <h4 style="font-size:1.02rem; margin:8px 0 4px;">${pick(poc.supportName)}</h4>
            <div class="text-xs text-secondary mb-xs">
              <span class="dot" data-swatch="${swatchKeyOf(poc.color)}" style="vertical-align:middle; margin-right:5px;"></span>
              ${poc.colorName} (${poc.color}) · ${edText}${poc.customText ? ` · "${poc.customText}"` : ''}
            </div>
            <div class="poc-mini-stats tabular-nums">
              <span>${lang === 'es' ? 'Costo' : 'Cost'}: <strong>${formatCLP(poc.unitCostCLP)}</strong></span>
              <span>${lang === 'es' ? 'PVP' : 'Retail'}: <strong>${formatCLP(poc.retailCLP)}</strong></span>
              <span>${lang === 'es' ? 'Neto Lote' : 'Batch Net'}: <strong class="text-teal">${formatCLP(pe.netProfit)}</strong></span>
            </div>
            <div class="flex-row flex-wrap gap-xs mt-sm">
              <button type="button" class="btn btn-primary btn-sm" data-poc-cart="${poc.id}">${lang === 'es' ? '+ Bolsa' : '+ Bag'}</button>
              <button type="button" class="btn btn-glass btn-sm" data-poc-md="${poc.id}">.md ↓</button>
              <button type="button" class="btn btn-glass btn-sm" data-poc-json="${poc.id}">.json ↓</button>
              <button type="button" class="btn btn-acid btn-sm" data-poc-png="${poc.id}">Tech-Pack PNG</button>
            </div>
          </article>
        `;
      }).join('');

      pocGrid.querySelectorAll('[data-poc-cart]').forEach(btn => {
        btn.addEventListener('click', () => {
          const poc = store.get().pocProjects.find(x => x.id === btn.dataset.pocCart);
          if (!poc) return;
          addToCart({
            id: `poc-${poc.sku.toLowerCase()}`,
            name: `PoC Sample: ${pick(poc.supportName)} (${poc.colorName})`,
            price: poc.retailCLP,
            unitsPerItem: 1
          });
        });
      });
      pocGrid.querySelectorAll('[data-poc-md]').forEach(btn => {
        btn.addEventListener('click', () => {
          const poc = store.get().pocProjects.find(x => x.id === btn.dataset.pocMd);
          if (poc) exportPocMarkdown(poc);
        });
      });
      pocGrid.querySelectorAll('[data-poc-json]').forEach(btn => {
        btn.addEventListener('click', () => {
          const poc = store.get().pocProjects.find(x => x.id === btn.dataset.pocJson);
          if (poc) exportPocJSON(poc);
        });
      });
      pocGrid.querySelectorAll('[data-poc-png]').forEach(btn => {
        btn.addEventListener('click', () => {
          const poc = store.get().pocProjects.find(x => x.id === btn.dataset.pocPng);
          if (poc) exportPocTechPackPNG(poc);
        });
      });
    }
  }
}

export function initMerchLab() {
  document.getElementById('labSideFront')?.addEventListener('click', () => {
    store.update(st => { st.merchLab.side = 'front'; });
  });
  document.getElementById('labSideBack')?.addEventListener('click', () => {
    store.update(st => { st.merchLab.side = 'back'; });
  });
  document.getElementById('labEditionSelect')?.addEventListener('change', (e) => {
    store.update(st => { st.merchLab.edition = e.target.value; });
  });
  document.getElementById('labScaleSelect')?.addEventListener('change', (e) => {
    store.update(st => { st.merchLab.scale = e.target.value; });
  });
  document.getElementById('labPosSelect')?.addEventListener('change', (e) => {
    store.update(st => { st.merchLab.posY = e.target.value; });
  });
  document.getElementById('labCustomTextInput')?.addEventListener('input', (e) => {
    store.updateSilent(st => { st.merchLab.customText = e.target.value; });
    const svgSlot = document.getElementById('merchLabSvgSlot');
    if (svgSlot) svgSlot.innerHTML = renderMerchLabSVG(store.get().merchLab);
  });

  document.querySelectorAll('[data-lab-batch]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.merchLab.batchQty = Number(btn.dataset.labBatch); });
    });
  });

  document.getElementById('labSavePocBtn')?.addEventListener('click', createPocFromCurrentLab);

  document.getElementById('labAddSampleBtn')?.addEventListener('click', () => {
    const ml = store.get().merchLab;
    const sup = getSupportMeta(ml.support);
    const sku = buildSkuCode(ml);
    addToCart({
      id: `lab-${sku.toLowerCase()}-${ml.side}`,
      name: `${pick(sup.short)}: ${ml.colorName}${ml.customText ? ` ("${ml.customText.trim()}")` : ''}`,
      price: sup.retailCLP,
      unitsPerItem: 1
    });
  });

  document.getElementById('labExportPngBtn')?.addEventListener('click', () => {
    const ml = store.get().merchLab;
    const sup = getSupportMeta(ml.support);
    const ed = LAB_EDITIONS.find(e => e.id === ml.edition) || LAB_EDITIONS[0];
    exportPocTechPackPNG({
      id: 'DRAFT',
      sku: buildSkuCode(ml),
      date: new Date().toISOString().slice(0, 10),
      support: ml.support,
      supportName: sup.name,
      color: ml.color,
      ink: ml.ink,
      accent: ml.accent,
      colorName: ml.colorName,
      edition: ml.edition,
      editionLabel: ed.label.en,
      side: ml.side,
      customText: (ml.customText || '').trim(),
      scale: ml.scale,
      posY: ml.posY,
      technique: sup.technique,
      material: sup.material,
      sizeCurve: sup.sizeCurve,
      batchQty: ml.batchQty,
      unitCostCLP: sup.costsByBatch[ml.batchQty] || sup.costsByBatch[100],
      retailCLP: sup.retailCLP
    });
  });
}
