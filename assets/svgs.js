export const SVGS = {
  logo: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#0C5A5C"/>
      <path d="M9 31.5C13.5 27.2 19.2 24.4 25.4 24.2C29.4 24.1 32.2 19.6 35.2 15.2L40.2 16.4L37.4 19.5C35.4 22.4 34.4 26.8 36.2 33H32.8L30.8 27.7C27 27.7 22.2 28.8 19.2 33H15.4L18.2 28.6C15.2 28.8 11.8 30 9 31.5Z" fill="#C7F25A"/>
      <circle cx="35.7" cy="16.9" r="1.2" fill="#08383C"/>
    </svg>
  `,

  icons: {
    donate: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9.5-8.5C.5 9.2 2.5 5 6.5 5c2.2 0 4 1.3 5.5 3 1.5-1.7 3.3-3 5.5-3 4 0 6 4.2 4 7.5C19 16.5 12 21 12 21z"/></svg>`,
    adopt: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
    foster: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
    alert: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
  },

  packDogPortrait(dogId) {
    const portraits = {
      // Coco: Warm fawn coat, dark muzzle mask, attentive rose ears, teal Martingale collar
      coco: `
        <svg width="200" height="145" viewBox="0 0 200 145" aria-hidden="true">
          <defs>
            <radialGradient id="haloCoco" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#C7F25A" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#0EA5A4" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="76" r="56" fill="url(#haloCoco)"/>
          <circle cx="100" cy="78" r="46" fill="#FFFFFF" opacity="0.72"/>
          <!-- Shoulders & Neck -->
          <path d="M56 132 C58 106, 72 92, 84 86 L92 60 C96 50, 108 46, 118 48 L124 88 C134 96, 142 110, 144 132 Z" fill="#CFA06E"/>
          <!-- Cream chest blaze -->
          <path d="M84 96 C94 94, 108 98, 114 132 H76 C77 114, 80 104, 84 96 Z" fill="#F3E2C7"/>
          <!-- Sculpted Sighthound Head & Snout -->
          <path d="M88 54 C94 42, 110 38, 124 44 L148 53 C152 55, 152 60, 147 62 L124 67 C114 70, 102 68, 92 62 Z" fill="#CFA06E"/>
          <!-- Dark muzzle mask -->
          <path d="M126 47 L148 53 C152 55, 152 60, 147 62 L131 65 C127 61, 125 54, 126 47 Z" fill="#4A382B"/>
          <!-- Nose & Eye -->
          <circle cx="149.5" cy="56" r="3" fill="#1C1917"/>
          <circle cx="117" cy="52.5" r="2.7" fill="#1C1917"/>
          <circle cx="118" cy="51.6" r="0.9" fill="#FFFFFF"/>
          <!-- Rose Ear -->
          <path d="M97 46 C86 44, 77 52, 79 62 C85 60, 93 56, 98 51 Z" fill="#9D6F44"/>
          <!-- Teal Martingale Collar + Gold Tag -->
          <path d="M81 84 Q102 93 123 86 L125 97 Q102 104 79 95 Z" fill="#0C5A5C"/>
          <circle cx="102" cy="103" r="5" fill="#C7F25A" stroke="#08383C" stroke-width="1.4"/>
        </svg>
      `,
      // Gerónimo: Sleek obsidian black coat, white chest blaze, chartreuse Martingale collar
      geronimo: `
        <svg width="200" height="145" viewBox="0 0 200 145" aria-hidden="true">
          <defs>
            <radialGradient id="haloGero" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#0EA5A4" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#0EA5A4" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="76" r="56" fill="url(#haloGero)"/>
          <circle cx="100" cy="78" r="46" fill="#FFFFFF" opacity="0.72"/>
          <!-- Sleek Black Neck & Body -->
          <path d="M55 132 C58 105, 72 90, 86 84 L95 56 C100 45, 114 42, 122 46 L123 88 C134 95, 142 108, 145 132 Z" fill="#1F2933"/>
          <!-- Gloss highlight -->
          <path d="M98 56 C103 49, 112 48, 116 51" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Crisp White Chest Blaze -->
          <path d="M90 98 C98 96, 108 100, 112 132 H84 C85 114, 87 104, 90 98 Z" fill="#F8FAFC"/>
          <!-- Head looking slightly left-right poised -->
          <path d="M91 52 C97 40, 113 38, 127 44 L151 54 C154 56, 154 61, 149 63 L125 68 C115 70, 102 68, 93 61 Z" fill="#1F2933"/>
          <!-- Perked semi-prick ear -->
          <path d="M100 44 C92 31, 82 34, 82 47 C87 49, 94 49, 100 48 Z" fill="#111820"/>
          <path d="M104 42 C100 32, 92 34, 92 43 Z" fill="#323F4B"/>
          <!-- Nose & warm amber eye -->
          <circle cx="151.5" cy="56.5" r="3" fill="#0B0F14"/>
          <circle cx="120" cy="52" r="2.8" fill="#F59E0B"/>
          <circle cx="120.7" cy="51.3" r="1" fill="#FFFFFF"/>
          <!-- Chartreuse Martingale Collar -->
          <path d="M84 82 Q104 92 123 85 L125 96 Q104 103 82 93 Z" fill="#C7F25A" stroke="#0B252E" stroke-width="1"/>
          <circle cx="104" cy="102" r="4.8" fill="#0C5A5C"/>
        </svg>
      `,
      // Luna: Golden-tan coat, gentle recovery bandage accent, coral Martingale collar
      luna: `
        <svg width="200" height="145" viewBox="0 0 200 145" aria-hidden="true">
          <defs>
            <radialGradient id="haloLuna" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#EE6C35" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#EE6C35" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="76" r="56" fill="url(#haloLuna)"/>
          <circle cx="100" cy="78" r="46" fill="#FFFFFF" opacity="0.72"/>
          <!-- Slender Golden Body -->
          <path d="M58 132 C60 107, 74 92, 86 86 L94 58 C98 48, 110 44, 120 48 L122 88 C132 95, 140 109, 142 132 Z" fill="#DFAD7A"/>
          <path d="M86 98 C95 96, 107 100, 112 132 H80 C82 114, 84 104, 86 98 Z" fill="#FDF3E7"/>
          <!-- Soft Warm Head -->
          <path d="M90 54 C96 42, 112 39, 126 45 L149 55 C152 57, 151 62, 146 63 L123 68 C113 70, 101 68, 92 61 Z" fill="#DFAD7A"/>
          <!-- Soft Folded Ear -->
          <path d="M98 46 C86 46, 78 55, 81 65 C87 63, 94 58, 99 52 Z" fill="#BD8652"/>
          <!-- Nose & Gentle Eye -->
          <circle cx="149" cy="57" r="2.8" fill="#291F18"/>
          <circle cx="118" cy="53" r="2.8" fill="#291F18"/>
          <circle cx="119" cy="52" r="0.9" fill="#FFFFFF"/>
          <!-- Coral Martingale Collar + Recovery Heart Tag -->
          <path d="M84 84 Q103 93 122 86 L124 97 Q103 104 82 95 Z" fill="#EE6C35"/>
          <path d="M103 108 L98 103 A3 3 0 0 1 103 99 A3 3 0 0 1 108 103 Z" fill="#FFFFFF"/>
        </svg>
      `,
      // Bowie: Rich brindle coat with tiger stripes, aqua Martingale collar
      bowie: `
        <svg width="200" height="145" viewBox="0 0 200 145" aria-hidden="true">
          <defs>
            <radialGradient id="haloBowie" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#0EA5A4" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#C7F25A" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="76" r="56" fill="url(#haloBowie)"/>
          <circle cx="100" cy="78" r="46" fill="#FFFFFF" opacity="0.72"/>
          <!-- Brindle Body -->
          <path d="M56 132 C58 105, 73 91, 86 85 L94 57 C99 47, 111 43, 121 47 L124 88 C134 96, 142 109, 144 132 Z" fill="#9A6B44"/>
          <!-- Brindle Tiger Stripes -->
          <path d="M90 66 L104 69 M87 76 L105 79 M72 104 L92 108 M68 118 L89 122 M116 105 L134 109" stroke="#4D331F" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
          <!-- Head -->
          <path d="M90 53 C96 41, 112 38, 126 44 L150 53 C153 55, 152 60, 147 62 L124 67 C114 69, 101 67, 92 60 Z" fill="#9A6B44"/>
          <!-- Playful Asymmetric Ears -->
          <path d="M98 44 C88 33, 79 38, 81 50 C87 51, 94 50, 99 48 Z" fill="#5D3E26"/>
          <path d="M111 41 C116 30, 125 33, 122 44 Z" fill="#5D3E26"/>
          <!-- Nose & Bright Eye -->
          <circle cx="150" cy="56" r="3" fill="#1C1917"/>
          <circle cx="119" cy="52" r="2.7" fill="#1C1917"/>
          <circle cx="120" cy="51.1" r="0.9" fill="#FFFFFF"/>
          <!-- Aqua Martingale Collar -->
          <path d="M84 83 Q104 92 124 85 L126 96 Q104 103 82 94 Z" fill="#0EA5A4"/>
          <circle cx="104" cy="102" r="4.8" fill="#C7F25A" stroke="#08383C" stroke-width="1.3"/>
        </svg>
      `,
      // Merlín II: Distinguished senior silver-grey coat, soft white muzzle, petrol-teal Martingale
      merlin2: `
        <svg width="200" height="145" viewBox="0 0 200 145" aria-hidden="true">
          <defs>
            <radialGradient id="haloMerlin2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#0C5A5C" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#0C5A5C" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="76" r="56" fill="url(#haloMerlin2)"/>
          <circle cx="100" cy="78" r="46" fill="#FFFFFF" opacity="0.78"/>
          <path d="M56 132 C58 106, 72 92, 85 86 L93 58 C98 48, 110 44, 120 48 L123 88 C133 96, 141 110, 144 132 Z" fill="#6D7F89"/>
          <path d="M85 98 C94 96, 107 100, 112 132 H79 C81 114, 83 104, 85 98 Z" fill="#EEF2F5"/>
          <path d="M89 54 C95 42, 111 39, 125 45 L149 54 C152 56, 152 61, 147 63 L124 68 C114 70, 101 68, 92 61 Z" fill="#6D7F89"/>
          <!-- Frosted Senior Sugar-Face Muzzle -->
          <path d="M126 48 L149 54 C152 56, 152 61, 147 63 L130 66 C126 62, 125 54, 126 48 Z" fill="#E6ECEF"/>
          <path d="M97 46 C86 45, 78 54, 80 64 C86 62, 93 57, 98 51 Z" fill="#4E5F68"/>
          <circle cx="149.5" cy="56.5" r="2.9" fill="#1E293B"/>
          <circle cx="118" cy="52.5" r="2.7" fill="#1E293B"/>
          <circle cx="119" cy="51.6" r="0.9" fill="#FFFFFF"/>
          <path d="M83 84 Q103 93 123 86 L125 97 Q103 104 81 95 Z" fill="#0B585B"/>
          <circle cx="103" cy="103" r="4.8" fill="#DAFF75" stroke="#073438" stroke-width="1.3"/>
        </svg>
      `,
      // Nube: Cloud-white & warm caramel patched galga, coral Martingale collar
      nube: `
        <svg width="200" height="145" viewBox="0 0 200 145" aria-hidden="true">
          <defs>
            <radialGradient id="haloNube" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#C4F052" stop-opacity="0.30"/>
              <stop offset="100%" stop-color="#EA662E" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="76" r="56" fill="url(#haloNube)"/>
          <circle cx="100" cy="78" r="46" fill="#FFFFFF" opacity="0.82"/>
          <path d="M57 132 C59 107, 73 92, 86 86 L94 58 C98 48, 110 44, 120 48 L122 88 C132 95, 140 109, 143 132 Z" fill="#F1ECE4" stroke="#DDD4C7" stroke-width="1"/>
          <!-- Caramel Patch -->
          <path d="M62 114 C72 104, 86 106, 90 124 L60 128 Z" fill="#CFA06E"/>
          <path d="M90 54 C96 42, 112 39, 126 45 L149 54 C152 56, 151 61, 146 63 L123 68 C113 70, 101 68, 92 61 Z" fill="#F1ECE4" stroke="#DDD4C7" stroke-width="1"/>
          <path d="M98 46 C86 45, 78 55, 81 64 C87 62, 94 57, 99 52 Z" fill="#C48F5C"/>
          <circle cx="149" cy="56.5" r="2.8" fill="#291F18"/>
          <circle cx="118" cy="53" r="2.7" fill="#291F18"/>
          <circle cx="119" cy="52" r="0.9" fill="#FFFFFF"/>
          <path d="M84 84 Q103 93 122 86 L124 97 Q103 104 82 95 Z" fill="#EA662E"/>
          <circle cx="103" cy="103" r="4.8" fill="#FFFFFF" stroke="#EA662E" stroke-width="1.6"/>
        </svg>
      `
    };
    return portraits[dogId] || portraits.coco;
  },

  // Detailed, geographically recognizable Central-South Chile Map with clickable regional polygons
  chileMap: `
    <svg viewBox="0 0 430 500" style="width:100%; max-width:410px; height:auto;" aria-label="Interactive rescue map of Central-South Chile">
      <defs>
        <linearGradient id="oceanBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#072D33"/>
          <stop offset="100%" stop-color="#0D4B52"/>
        </linearGradient>
        <marker id="arrowLime" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#C7F25A"/>
        </marker>
        <marker id="arrowCoral" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#FF8752"/>
        </marker>
      </defs>

      <!-- Subtle Maritime Chart Grid -->
      <rect x="0" y="0" width="430" height="500" rx="22" fill="url(#oceanBg)"/>
      <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
        <line x1="65" y1="20" x2="65" y2="480"/>
        <line x1="135" y1="20" x2="135" y2="480"/>
        <line x1="205" y1="20" x2="205" y2="480"/>
        <line x1="20" y1="100" x2="410" y2="100"/>
        <line x1="20" y1="200" x2="410" y2="200"/>
        <line x1="20" y1="300" x2="410" y2="300"/>
        <line x1="20" y1="400" x2="410" y2="400"/>
      </g>

      <!-- Northern & Southern Context Silhouette (Coquimbo & Araucanía) -->
      <path d="M126 16 L178 16 L172 68 L112 72 C116 50, 120 32, 126 16 Z" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
      <path d="M72 418 L142 414 L132 482 L64 482 C66 460, 68 438, 72 418 Z" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>

      <!-- Andes Mountain Ridge Contour (East) -->
      <path d="M188 26 L195 54 L184 82 L196 116 L186 154 L194 196 L180 242 L174 288 L166 340 L158 396 L146 472" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" stroke-dasharray="3 5"/>

      <!-- === 5 CLICKABLE REGIONAL POLYGONS (Central-South Chile) === -->
      <!-- 1. Valparaíso (Coast + Villa Alemana / Aconcagua Valley) -->
      <path class="region-poly" data-region-poly="valpo"
        d="M112 72 L172 68 L178 112 L144 114 L126 146 L104 148 C98 134, 96 118, 102 104 C106 94, 108 82, 112 72 Z"
        fill="#16696E" stroke="rgba(255,255,255,0.42)" stroke-width="1.4"/>

      <!-- 2. Región Metropolitana (Inland Basin: Lampa + Santiago) -->
      <path class="region-poly" data-region-poly="rm"
        d="M144 114 L178 112 L182 164 L132 168 L126 146 Z"
        fill="#19757A" stroke="rgba(255,255,255,0.42)" stroke-width="1.4"/>

      <!-- 3. O'Higgins (Pichilemu Coast to Rancagua & Andes) -->
      <path class="region-poly" data-region-poly="ohiggins"
        d="M104 148 L126 146 L132 168 L182 164 L174 228 L94 226 C92 204, 96 176, 104 148 Z"
        fill="#1D8185" stroke="rgba(255,255,255,0.42)" stroke-width="1.4"/>

      <!-- 4. Maule (Curicó, Talca, Linares Corridor) -->
      <path class="region-poly" data-region-poly="maule"
        d="M94 226 L174 228 L162 316 L80 314 C82 284, 88 254, 94 226 Z"
        fill="#166E73" stroke="rgba(255,255,255,0.42)" stroke-width="1.4"/>

      <!-- 5. Biobío & South (Concepción Bay & Arauco Peninsula) -->
      <path class="region-poly" data-region-poly="biobio"
        d="M80 314 L162 316 L142 414 L72 418 C66 394, 64 374, 72 356 C76 342, 78 328, 80 314 Z"
        fill="#125D63" stroke="rgba(255,255,255,0.42)" stroke-width="1.4"/>

      <!-- Pacific Ocean & Compass -->
      <text x="30" y="290" fill="rgba(255,255,255,0.28)" font-size="10" font-weight="600" letter-spacing="2.5" transform="rotate(-90 30 290)">PACIFIC OCEAN</text>
      <g transform="translate(36, 48)">
        <circle cx="0" cy="0" r="15" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
        <path d="M0 -10 L3.5 0 L0 -2.5 L-3.5 0 Z" fill="#C7F25A"/>
        <text x="0" y="9" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-size="8" font-weight="700">N</text>
      </g>

      <!-- Rescue Transport Corridors (South -> Central -> HQ) -->
      <path d="M98 362 Q68 318 118 274" fill="none" stroke="#FF8752" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#arrowCoral)"/>
      <path d="M118 274 Q82 232 138 194" fill="none" stroke="#FF8752" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#arrowCoral)"/>
      <path d="M138 194 Q166 168 152 140" fill="none" stroke="#C7F25A" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#arrowLime)"/>
      <path d="M152 140 Q122 126 120 106" fill="none" stroke="#C7F25A" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#arrowLime)"/>

      <!-- === 5 INTERACTIVE HUB NODES + CLEAN RIGHT-ALIGNED GLASS CALLOUTS === -->
      <!-- Valparaíso HQ -->
      <g class="map-node" data-region-node="valpo">
        <line x1="120" y1="106" x2="214" y2="72" stroke="rgba(199,242,90,0.45)" stroke-width="1.2"/>
        <circle cx="120" cy="106" r="8" fill="none" stroke="#C7F25A" stroke-width="1.6" class="pulse-ring"/>
        <circle cx="120" cy="106" r="6.5" fill="#C7F25A" stroke="#FFFFFF" stroke-width="2" class="hub-dot"/>
        <rect x="214" y="48" width="196" height="46" rx="12" fill="rgba(6,28,34,0.78)" stroke="rgba(199,242,90,0.42)" stroke-width="1.2" class="hub-card"/>
        <text x="226" y="68" fill="#FFFFFF" font-size="11.5" font-weight="700">Valparaíso HQ</text>
        <text x="226" y="83" fill="#D9FF74" font-size="9.5">Villa Alemana · 140+ rescues</text>
      </g>

      <!-- Santiago RM / Lampa -->
      <g class="map-node" data-region-node="rm">
        <line x1="152" y1="140" x2="214" y2="140" stroke="rgba(255,135,82,0.5)" stroke-width="1.2"/>
        <circle cx="152" cy="140" r="8" fill="none" stroke="#FF8752" stroke-width="1.6" class="pulse-ring"/>
        <circle cx="152" cy="140" r="6.5" fill="#FF8752" stroke="#FFFFFF" stroke-width="2" class="hub-dot"/>
        <rect x="214" y="116" width="196" height="46" rx="12" fill="rgba(6,28,34,0.78)" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" class="hub-card"/>
        <text x="226" y="136" fill="#FFFFFF" font-size="11.5" font-weight="700">Santiago RM · Lampa</text>
        <text x="226" y="151" fill="#FFD1BA" font-size="9.5">Urgent density · 195+ rescues</text>
      </g>

      <!-- O'Higgins / Rancagua Summer Hub -->
      <g class="map-node" data-region-node="ohiggins">
        <line x1="138" y1="194" x2="214" y2="210" stroke="rgba(255,135,82,0.55)" stroke-width="1.2"/>
        <circle cx="138" cy="194" r="8.5" fill="none" stroke="#EE6C35" stroke-width="1.8" class="pulse-ring"/>
        <circle cx="138" cy="194" r="7" fill="#EE6C35" stroke="#FFFFFF" stroke-width="2" class="hub-dot"/>
        <rect x="214" y="186" width="196" height="46" rx="12" fill="rgba(6,28,34,0.78)" stroke="rgba(238,108,53,0.5)" stroke-width="1.2" class="hub-card"/>
        <text x="226" y="206" fill="#FFFFFF" font-size="11.5" font-weight="700">O'Higgins · Rancagua</text>
        <text x="226" y="221" fill="#FFD1BA" font-size="9.5">Summer Hub · Urgent Fosters</text>
      </g>

      <!-- Maule Track Corridor -->
      <g class="map-node" data-region-node="maule">
        <line x1="118" y1="274" x2="214" y2="282" stroke="rgba(255,255,255,0.34)" stroke-width="1.2"/>
        <circle cx="118" cy="274" r="6.5" fill="#F28C4B" stroke="#FFFFFF" stroke-width="2" class="hub-dot"/>
        <rect x="214" y="258" width="196" height="46" rx="12" fill="rgba(6,28,34,0.78)" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" class="hub-card"/>
        <text x="226" y="278" fill="#FFFFFF" font-size="11.5" font-weight="700">Maule Corridor</text>
        <text x="226" y="293" fill="rgba(255,255,255,0.76)" font-size="9.5">Track rescues · 19 RUC cases</text>
      </g>

      <!-- Biobío & South -->
      <g class="map-node" data-region-node="biobio">
        <line x1="98" y1="362" x2="214" y2="356" stroke="rgba(75,227,212,0.45)" stroke-width="1.2"/>
        <circle cx="98" cy="362" r="6.5" fill="#4BE3D4" stroke="#FFFFFF" stroke-width="2" class="hub-dot"/>
        <rect x="214" y="332" width="196" height="46" rx="12" fill="rgba(6,28,34,0.78)" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" class="hub-card"/>
        <text x="226" y="352" fill="#FFFFFF" font-size="11.5" font-weight="700">Biobío &amp; South</text>
        <text x="226" y="367" fill="#A5F3FC" font-size="9.5">Rural foster expansion · 74+</text>
      </g>

      <!-- Map Legend Footer -->
      <rect x="214" y="424" width="196" height="52" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
      <circle cx="230" cy="442" r="4.5" fill="#EE6C35"/>
      <text x="242" y="445" fill="rgba(255,255,255,0.82)" font-size="9.5">Urgent rescue / foster zone</text>
      <line x1="224" y1="461" x2="238" y2="461" stroke="#C7F25A" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="244" y="464" fill="rgba(255,255,255,0.82)" font-size="9.5">Rescue transport corridor</text>
    </svg>
  `,

  // Bespoke Anatomically Proportionate Sighthound Care Vector
  anatomy: `
    <svg viewBox="0 0 520 265" style="width:100%; height:auto;" aria-label="Sighthound anatomy care diagram">
      <defs>
        <linearGradient id="galgoBodyGrad" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stop-color="#0B4F53"/>
          <stop offset="100%" stop-color="#137579"/>
        </linearGradient>
      </defs>

      <!-- Soft Ground Shadow -->
      <ellipse cx="255" cy="238" rx="175" ry="11" fill="rgba(11, 37, 46, 0.08)"/>

      <!-- Far Legs (Depth Layer) -->
      <path d="M168 152 L148 188 L158 232 L146 234 L132 186 L150 144 Z" fill="#093B3F"/>
      <path d="M338 148 L354 232 L342 234 L323 152 Z" fill="#093B3F"/>

      <!-- Sweeping Curved Tail -->
      <path d="M98 122 C66 132, 52 162, 62 194 C65 204, 72 208, 76 204" fill="none" stroke="#0C5A5C" stroke-width="6.5" stroke-linecap="round"/>

      <!-- Main Sculpted Sighthound Body, Deep Chest, Tucked Waist, Arched Neck & Narrow Head -->
      <path d="
        M98 122
        C96 96, 128 84, 174 84
        C214 84, 258 88, 296 92
        C322 94, 344 74, 366 52
        C378 40, 394 36, 412 40
        L442 48
        C448 50, 448 56, 442 59
        L406 67
        C394 70, 384 82, 374 102
        C364 122, 356 144, 342 158
        C324 174, 286 180, 252 164
        C226 150, 192 140, 166 156
        C142 170, 124 188, 120 232
        L106 232
        L110 184
        C104 166, 98 144, 98 122 Z
      " fill="url(#galgoBodyGrad)"/>

      <!-- Near Front Leg -->
      <path d="M312 156 L320 232 L306 232 L294 160 Z" fill="#127A7D"/>

      <!-- Rose-Folded Ear & Eye -->
      <path d="M388 42 C374 42, 366 50, 370 59 C377 58, 384 53, 390 48 Z" fill="#08383C"/>
      <circle cx="410" cy="48" r="2.4" fill="#FFFFFF"/>

      <!-- Subtle Clinical & Gear Overlay Guides (Dashed) -->
      <!-- 1. Martingale Collar Guide -->
      <path d="M342 74 L366 96" stroke="#C7F25A" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
      <!-- 2. Snood Outline -->
      <path d="M364 56 C376 44, 392 40, 404 42" fill="none" stroke="#EE6C35" stroke-width="2.2" stroke-dasharray="4 3"/>
      <!-- 3. Deep Chest Coat Contour -->
      <path d="M160 88 C210 86, 265 89, 306 96 C322 118, 314 156, 286 168 C252 162, 200 144, 162 146 Z" fill="rgba(199,242,90,0.14)" stroke="rgba(199,242,90,0.75)" stroke-width="1.6" stroke-dasharray="5 4"/>
      <!-- 5. Heart / Anesthesia Clinical Pulse -->
      <path d="M254 128 L266 128 L272 116 L280 140 L286 128 L298 128" fill="none" stroke="#C7F25A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- 5 Interactive Hotspots -->
      <g class="hotspot-node" data-hotspot="0">
        <circle cx="355" cy="84" r="16" fill="none" stroke="#EE6C35" stroke-width="2" class="hs-ring"/>
        <circle cx="355" cy="84" r="13" fill="#EE6C35" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="355" y="88" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">1</text>
      </g>
      <g class="hotspot-node" data-hotspot="1">
        <circle cx="384" cy="43" r="16" fill="none" stroke="#EE6C35" stroke-width="2" class="hs-ring"/>
        <circle cx="384" cy="43" r="13" fill="#EE6C35" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="384" y="47" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">2</text>
      </g>
      <g class="hotspot-node" data-hotspot="2">
        <circle cx="222" cy="118" r="16" fill="none" stroke="#EE6C35" stroke-width="2" class="hs-ring"/>
        <circle cx="222" cy="118" r="13" fill="#EE6C35" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="222" y="122" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">3</text>
      </g>
      <g class="hotspot-node" data-hotspot="3">
        <circle cx="314" cy="222" r="16" fill="none" stroke="#0EA5A4" stroke-width="2" class="hs-ring"/>
        <circle cx="314" cy="222" r="13" fill="#0EA5A4" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="314" y="226" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">4</text>
      </g>
      <g class="hotspot-node" data-hotspot="4">
        <circle cx="282" cy="134" r="16" fill="none" stroke="#84BD00" stroke-width="2" class="hs-ring"/>
        <circle cx="282" cy="134" r="13" fill="#C7F25A" stroke="#0B252E" stroke-width="2"/>
        <text x="282" y="138" text-anchor="middle" fill="#0B252E" font-size="11.5" font-weight="700">5</text>
      </g>
    </svg>
  `,

  // Rich Editorial Before Scene (Day 1 · Maule Rural Track)
  beforeScene: `
    <svg viewBox="0 0 540 310" preserveAspectRatio="xMidYMid slice" style="width:100%; height:100%;">
      <defs>
        <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#13222A"/>
          <stop offset="65%" stop-color="#22353E"/>
          <stop offset="100%" stop-color="#2F3F46"/>
        </linearGradient>
      </defs>
      <rect width="540" height="310" fill="url(#duskSky)"/>
      <!-- Distant overcast hills -->
      <path d="M0 175 Q120 140 260 168 T540 154 L540 225 L0 225 Z" fill="#1C2C34"/>
      <!-- Dirt track ground -->
      <rect y="216" width="540" height="94" fill="#2A353B"/>
      <!-- Rural wooden fence & wire -->
      <g stroke="rgba(255,255,255,0.16)" stroke-width="2">
        <line x1="0" y1="158" x2="540" y2="158"/>
        <line x1="0" y1="186" x2="540" y2="186"/>
      </g>
      <g fill="#192329">
        <rect x="64" y="134" width="8" height="86" rx="2"/>
        <rect x="196" y="134" width="8" height="86" rx="2"/>
        <rect x="332" y="134" width="8" height="86" rx="2"/>
        <rect x="466" y="134" width="8" height="86" rx="2"/>
      </g>
      <!-- Rain streaks -->
      <g stroke="rgba(186,220,235,0.32)" stroke-width="1.5" stroke-linecap="round">
        <line x1="58" y1="26" x2="42" y2="82"/><line x1="138" y1="42" x2="122" y2="98"/>
        <line x1="234" y1="18" x2="218" y2="74"/><line x1="340" y1="36" x2="324" y2="92"/>
        <line x1="444" y1="22" x2="428" y2="78"/><line x1="504" y1="54" x2="488" y2="110"/>
      </g>
      <!-- Thin shivering greyhound with lowered head & bandaged hind leg -->
      <ellipse cx="268" cy="244" rx="84" ry="8" fill="rgba(0,0,0,0.32)"/>
      <path d="M188 192 C192 164, 226 154, 268 158 C294 160, 314 156, 338 164 L356 174 L344 182 L318 178 C306 194, 302 214, 304 242 H292 L286 196 C264 190, 232 194, 218 206 L208 242 H196 L202 206 C192 204, 186 198, 188 192 Z" fill="#7D939C"/>
      <!-- Subtle rib cues & white hind-leg vet wrap -->
      <path d="M238 168 L234 182 M248 169 L244 183 M258 170 L254 183" stroke="#53666E" stroke-width="2" stroke-linecap="round"/>
      <rect x="197" y="218" width="12" height="14" rx="3" fill="#F8FAFC"/>
      <!-- Bottom frosted dark status pill -->
      <rect x="18" y="264" width="372" height="32" rx="16" fill="rgba(7,22,29,0.78)" stroke="rgba(255,255,255,0.14)"/>
      <text x="34" y="284" fill="#D9FF74" font-size="12" font-weight="600">Day 1 · Malnourished · Track fracture · Emergency intake</text>
    </svg>
  `,

  // Rich Editorial After Scene (Day 60 · Sunlit Adopted Living Room)
  afterScene: `
    <svg viewBox="0 0 540 310" preserveAspectRatio="xMidYMid slice" style="width:100%; height:100%;">
      <defs>
        <linearGradient id="roomWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#F2F8F5"/>
        </linearGradient>
        <linearGradient id="sunBeam" x1="1" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stop-color="#C7F25A" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="540" height="310" fill="url(#roomWall)"/>
      <!-- Floor & Cozy Cream Rug -->
      <rect y="224" width="540" height="86" fill="#E9F0EC"/>
      <ellipse cx="270" cy="252" rx="205" ry="28" fill="#FAFBF7" stroke="#DDE7E2" stroke-width="1.5"/>

      <!-- Arched Sunlit Window -->
      <path d="M396 150 V72 A42 42 0 0 1 480 72 V150 Z" fill="#E6F7F6" stroke="#C5DEDD" stroke-width="2"/>
      <circle cx="446" cy="74" r="18" fill="#FFE08A"/>
      <polygon points="396,150 480,150 320,275 180,275" fill="url(#sunBeam)"/>

      <!-- Potted Monstera Plant -->
      <rect x="44" y="192" width="38" height="36" rx="8" fill="#EE6C35"/>
      <path d="M63 192 C52 166, 36 154, 48 140 C60 150, 62 172, 63 192 Z" fill="#0C5A5C"/>
      <path d="M63 192 C76 164, 96 152, 86 136 C72 146, 66 170, 63 192 Z" fill="#127A7D"/>
      <path d="M63 192 C60 158, 66 130, 74 128 C74 150, 68 172, 63 192 Z" fill="#0EA5A4"/>

      <!-- Plush Modern Petrol-Teal Sofa -->
      <rect x="108" y="146" width="318" height="78" rx="22" fill="#0C5A5C"/>
      <rect x="122" y="132" width="290" height="42" rx="16" fill="#127A7D"/>
      <rect x="96" y="170" width="28" height="62" rx="12" fill="#094548"/>
      <rect x="410" y="170" width="28" height="62" rx="12" fill="#094548"/>
      <!-- Cozy Cushion -->
      <rect x="134" y="148" width="46" height="44" rx="12" fill="#C7F25A" opacity="0.88"/>

      <!-- Healthy Sleek Galgo Lounging in Coral Thermal Coat & Lime Martingale -->
      <path d="M182 188 C188 156, 232 148, 286 152 C314 154, 336 132, 360 128 L378 136 L354 156 C338 172, 330 194, 316 204 H196 Z" fill="#CFA06E"/>
      <circle cx="358" cy="137" r="2.2" fill="#0B252E"/>
      <!-- Tailored Coral Thermal Fleece Coat -->
      <path d="M206 155 C238 147, 280 148, 308 160 L296 196 L208 192 Z" fill="#EE6C35"/>
      <!-- Chartreuse Martingale Collar -->
      <line x1="322" y1="143" x2="339" y2="158" stroke="#C7F25A" stroke-width="7" stroke-linecap="round"/>
      <!-- Floating Warm Heart -->
      <path d="M388 116 L381 109 A4.5 4.5 0 0 1 388 103 A4.5 4.5 0 0 1 395 109 Z" fill="#EE6C35"/>

      <!-- Bottom frosted light status pill -->
      <rect x="18" y="264" width="388" height="32" rx="16" fill="rgba(255,255,255,0.92)" stroke="rgba(12,90,92,0.18)"/>
      <text x="34" y="284" fill="#0C5A5C" font-size="12" font-weight="700">Day 60 · Healthy weight · Thermal coat · Forever couch</text>
    </svg>
  `,

  productArt(productId) {
    const items = {
      p1: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="44" fill="rgba(12,90,92,0.07)"/>
          <!-- Martingale Control Loop (top) -->
          <path d="M62 34 Q85 14 108 34" fill="none" stroke="#EE6C35" stroke-width="6" stroke-linecap="round"/>
          <circle cx="85" cy="21" r="6" fill="none" stroke="#0B252E" stroke-width="2.5"/>
          <!-- Wide 4cm Padded Main Band -->
          <ellipse cx="85" cy="68" rx="44" ry="26" fill="none" stroke="#0C5A5C" stroke-width="15"/>
          <ellipse cx="85" cy="68" rx="44" ry="26" fill="none" stroke="#C7F25A" stroke-width="2.5" stroke-dasharray="8 6"/>
          <!-- Brass/Steel Rings & ID Tag -->
          <circle cx="56" cy="46" r="5" fill="#FFFFFF" stroke="#0B252E" stroke-width="2.2"/>
          <circle cx="114" cy="46" r="5" fill="#FFFFFF" stroke="#0B252E" stroke-width="2.2"/>
          <circle cx="85" cy="100" r="8" fill="#C7F25A" stroke="#08383C" stroke-width="1.8"/>
          <circle cx="85" cy="100" r="2.2" fill="#08383C"/>
        </svg>
      `,
      p2: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="44" fill="rgba(238,108,53,0.08)"/>
          <!-- Deep-Chest Sighthound Thermal Fleece Coat -->
          <path d="M36 52 C52 38, 86 36, 114 40 L126 24 L142 32 L132 54 C138 74, 128 96, 108 100 C84 96, 54 88, 34 84 C28 74, 28 60, 36 52 Z" fill="#0C5A5C"/>
          <!-- High Snood Collar Trim -->
          <path d="M114 40 L126 24 L142 32 L132 50 Z" fill="#127A7D"/>
          <!-- Reflective Seam & Belly Strap -->
          <path d="M40 58 C66 48, 96 47, 124 52" fill="none" stroke="#C7F25A" stroke-width="3" stroke-linecap="round"/>
          <rect x="76" y="74" width="24" height="24" rx="5" fill="#EE6C35"/>
          <circle cx="88" cy="86" r="3" fill="#FFFFFF"/>
        </svg>
      `,
      p3: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="44" fill="rgba(199,242,90,0.18)"/>
          <!-- Knit Tubular Snood -->
          <path d="M52 32 C64 24, 106 24, 118 32 L124 92 C108 102, 62 102, 46 92 Z" fill="#EE6C35"/>
          <ellipse cx="85" cy="32" rx="33" ry="9" fill="#B54718"/>
          <!-- Ribbed Knit Vertical Stripes -->
          <g stroke="rgba(255,255,255,0.34)" stroke-width="2.5" stroke-dasharray="5 4">
            <line x1="64" y1="42" x2="60" y2="90"/>
            <line x1="78" y1="42" x2="77" y2="93"/>
            <line x1="92" y1="42" x2="93" y2="93"/>
            <line x1="106" y1="42" x2="110" y2="90"/>
          </g>
          <!-- Woven Brand Patch -->
          <rect x="70" y="64" width="30" height="14" rx="4" fill="#0C5A5C"/>
          <line x1="76" y1="71" x2="94" y2="71" stroke="#C7F25A" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `,
      p4: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="44" fill="rgba(14,165,164,0.10)"/>
          <!-- Coiled Hands-Free Reflective Leash -->
          <path d="M46 78 C36 52, 54 28, 84 28 C116 28, 132 54, 118 78 C106 98, 72 98, 60 80 C52 68, 62 50, 84 50 C102 50, 112 64, 104 76" fill="none" stroke="#0B252E" stroke-width="9" stroke-linecap="round"/>
          <path d="M46 78 C36 52, 54 28, 84 28 C116 28, 132 54, 118 78 C106 98, 72 98, 60 80" fill="none" stroke="#C7F25A" stroke-width="2.5" stroke-dasharray="7 5" stroke-linecap="round"/>
          <!-- Carabiner Clip -->
          <rect x="98" y="76" width="16" height="24" rx="8" fill="none" stroke="#EE6C35" stroke-width="3.5"/>
          <line x1="106" y1="76" x2="106" y2="85" stroke="#0B252E" stroke-width="3"/>
        </svg>
      `,
      p5: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="44" fill="rgba(12,90,92,0.08)"/>
          <!-- Organic Boxy T-Shirt -->
          <path d="M56 22 L72 17 C78 26, 92 26, 98 17 L114 22 L140 42 L127 60 L114 50 L114 106 L56 106 L56 50 L43 60 L30 42 Z" fill="#0C5A5C"/>
          <!-- Running Galgo Chest Graphic -->
          <text x="85" y="54" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700" letter-spacing="1.2">RUN FREE</text>
          <path d="M68 68 C74 62, 82 61, 90 62 L98 56 L102 59 L93 66 L96 74 H91 L88 67 C82 67, 76 69, 73 74 H68 Z" fill="#C7F25A"/>
          <line x1="68" y1="82" x2="102" y2="82" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `,
      p6: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="44" fill="rgba(238,108,53,0.09)"/>
          <!-- Canvas Handles -->
          <path d="M68 42 V24 C68 15, 102 15, 102 24 V42" fill="none" stroke="#0C5A5C" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Eco Canvas Body -->
          <rect x="48" y="40" width="74" height="68" rx="8" fill="#FAF6EE" stroke="#D5CEC0" stroke-width="2"/>
          <!-- Print -->
          <text x="85" y="66" text-anchor="middle" fill="#EE6C35" font-size="13" font-weight="700">45 MPH</text>
          <text x="85" y="80" text-anchor="middle" fill="#0C5A5C" font-size="8" font-weight="700" letter-spacing="0.8">COUCH POTATO</text>
          <rect x="66" y="88" width="38" height="7" rx="3.5" fill="#C7F25A"/>
        </svg>
      `,
      p7: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="44" fill="rgba(199,242,90,0.18)"/>
          <!-- Pin 1: Round Running Galgo Pin -->
          <circle cx="62" cy="64" r="26" fill="#0C5A5C" stroke="#EAB308" stroke-width="3"/>
          <path d="M46 70 C52 64, 60 62, 68 63 L76 56 L80 59 L71 67 L74 75 H69 L66 68 C60 68, 54 70, 51 75 H46 Z" fill="#C7F25A"/>
          <!-- Pin 2: Pill #PongamosLaPata Pin -->
          <rect x="86" y="46" width="54" height="36" rx="18" fill="#EE6C35" stroke="#EAB308" stroke-width="3"/>
          <text x="113" y="62" text-anchor="middle" fill="#FFFFFF" font-size="7.5" font-weight="700">GALGOS</text>
          <text x="113" y="73" text-anchor="middle" fill="#D9FF74" font-size="7" font-weight="700">CHILE</text>
        </svg>
      `,
      p8: `
        <svg width="170" height="122" viewBox="0 0 170 122" aria-hidden="true">
          <circle cx="85" cy="64" r="46" fill="rgba(14,165,164,0.12)"/>
          <!-- Starter Bundle Box -->
          <rect x="38" y="44" width="94" height="60" rx="12" fill="#0C5A5C"/>
          <rect x="34" y="34" width="102" height="18" rx="8" fill="#127A7D"/>
          <!-- Chartreuse Ribbon -->
          <rect x="78" y="34" width="14" height="70" fill="#C7F25A"/>
          <!-- Ribbon Bow -->
          <path d="M85 34 C72 18, 56 24, 66 34 Z M85 34 C98 18, 114 24, 104 34 Z" fill="#EE6C35"/>
          <!-- Bingo Ticket Peek -->
          <rect x="104" y="20" width="24" height="16" rx="4" fill="#FFFFFF" stroke="#0C5A5C" stroke-width="1.5" transform="rotate(10 116 28)"/>
        </svg>
      `
    };
    return items[productId] || items.p1;
  },

  dressStudioPreview(ds) {
    const coatEl = ds.coat === 'none'
      ? ''
      : `<path d="M108 82 C152 75, 206 74, 248 84 C260 98, 256 122, 238 134 C208 130, 156 122, 120 126 C104 116, 100 98, 108 82 Z" fill="${ds.coat}" opacity="0.96"/>
         <path d="M120 92 C160 85, 204 86, 240 94" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2.5" stroke-linecap="round"/>`;
    const snoodEl = ds.snood === 'none'
      ? ''
      : `<path d="M276 56 C290 46, 308 40, 322 44 L314 66 C300 68, 288 74, 278 82 Z" fill="${ds.snood}" opacity="0.96"/>`;

    return `
      <svg viewBox="0 0 390 210" style="width:100%; max-width:360px; height:auto;" aria-label="Custom sighthound gear preview">
        <ellipse cx="195" cy="186" rx="132" ry="9" fill="rgba(11,37,46,0.08)"/>
        <!-- Far Legs -->
        <path d="M132 126 L144 182 L131 182 L119 132 Z M268 114 L286 182 L273 182 L256 120 Z" fill="${ds.dogLegs}"/>
        <!-- Tail -->
        <path d="M68 116 C44 126, 34 152, 42 174" fill="none" stroke="${ds.dogBody}" stroke-width="6" stroke-linecap="round"/>
        <!-- Main Sighthound Silhouette -->
        <path d="M66 124 C60 106, 74 86, 114 82 C150 78, 198 76, 236 82 C258 85, 278 64, 302 46 C316 37, 334 36, 354 44 L360 51 C344 56, 330 59, 318 67 C300 79, 290 100, 282 118 C266 128, 234 136, 210 124 C188 110, 142 116, 126 134 L110 182 L96 182 L103 136 C92 132, 78 134, 66 124 Z" fill="${ds.dogBody}"/>
        <!-- Near Front Leg -->
        <path d="M248 118 L260 182 L246 182 L232 124 Z" fill="${ds.dogBody}"/>
        <!-- Eye -->
        <circle cx="332" cy="46" r="2.2" fill="#0B252E"/>
        ${coatEl}
        <!-- Anti-Slip Martingale Collar -->
        <path d="M255 77 L274 96" stroke="${ds.collar}" stroke-width="11" stroke-linecap="round"/>
        <circle cx="268" cy="94" r="3.5" fill="#FFFFFF"/>
        ${snoodEl}
      </svg>
    `;
  },

  teeStudioPreview(ts) {
    const ink = ts.ink;
    const acc = ts.accent;
    let printLayer = '';

    if (ts.side === 'back') {
      printLayer = `
        <text x="130" y="96" text-anchor="middle" fill="${ink}" font-size="10.5" font-weight="700" letter-spacing="1.8">FUNDACIÓN GALGOS CHILE</text>
        <path d="M98 128 C110 116, 126 114, 142 115 L158 104 L164 108 L148 124 L152 138 H144 L138 126 C126 125, 114 128, 108 138 H100 Z" fill="${acc}"/>
        <text x="130" y="160" text-anchor="middle" fill="${ink}" font-size="8.5" opacity="0.88">EST. 2018 · QUILICURA TO NATIONWIDE</text>
        <text x="130" y="176" text-anchor="middle" fill="${acc}" font-size="8.5" font-weight="700">100% FUNDS RESCUES</text>
      `;
    } else {
      const prints = {
        runfree: `
          <text x="130" y="102" text-anchor="middle" fill="${ink}" font-size="19" font-weight="700" letter-spacing="1">RUN FREE</text>
          <path d="M96 126 C110 114, 126 112, 144 114 L160 102 L166 107 L149 122 L154 138 H145 L139 125 C126 124, 114 128, 108 138 H99 Z" fill="${acc}"/>
          <text x="130" y="156" text-anchor="middle" fill="${ink}" font-size="8.5" letter-spacing="1.8">NOT FOR RACING</text>
        `,
        pongamos: `
          <rect x="82" y="88" width="96" height="24" rx="12" fill="${acc}"/>
          <text x="130" y="104" text-anchor="middle" fill="#0B252E" font-size="8.5" font-weight="700">#PONGAMOSLAPATA</text>
          <text x="130" y="135" text-anchor="middle" fill="${ink}" font-size="12.5" font-weight="700">NO MÁS CARRERAS</text>
          <text x="130" y="153" text-anchor="middle" fill="${ink}" font-size="8.5" opacity="0.85">GALGOS CHILE</text>
        `,
        couch: `
          <text x="130" y="98" text-anchor="middle" fill="${acc}" font-size="22" font-weight="700">45 MPH</text>
          <text x="130" y="119" text-anchor="middle" fill="${ink}" font-size="11" font-weight="700">COUCH POTATO</text>
          <rect x="96" y="132" width="68" height="14" rx="7" fill="${ink}" opacity="0.22"/>
          <text x="130" y="162" text-anchor="middle" fill="${ink}" font-size="8" letter-spacing="1.2">ADOPT A SIGHTHOUND</text>
        `,
        heritage: `
          <circle cx="130" cy="118" r="35" fill="none" stroke="${acc}" stroke-width="2.4"/>
          <text x="130" y="110" text-anchor="middle" fill="${ink}" font-size="8.5" font-weight="700">QUILICURA · CHILE</text>
          <text x="130" y="128" text-anchor="middle" fill="${acc}" font-size="14" font-weight="700">2018</text>
          <text x="130" y="142" text-anchor="middle" fill="${ink}" font-size="7.5">FOR MERLÍN</text>
        `,
        feb1: `
          <text x="130" y="98" text-anchor="middle" fill="${acc}" font-size="10.5" font-weight="700">WORLD GALGO DAY</text>
          <text x="130" y="126" text-anchor="middle" fill="${ink}" font-size="22" font-weight="700">FEB 01</text>
          <text x="130" y="148" text-anchor="middle" fill="${ink}" font-size="8.5" letter-spacing="1">SUMMER GALGO-A-THON</text>
        `
      };
      printLayer = prints[ts.design] || prints.runfree;
    }

    const bodyPath = ts.fit === 'Classic Fitted'
      ? 'M78 28 L104 20 C115 34, 145 34, 156 20 L182 28 L228 66 L206 98 L184 82 L182 220 L78 220 L76 82 L54 98 L32 66 Z'
      : 'M72 28 L104 20 C115 34, 145 34, 156 20 L188 28 L238 70 L212 106 L190 88 L190 220 L70 220 L70 88 L48 106 L22 70 Z';

    return `
      <svg viewBox="0 0 260 240" style="width:225px; height:auto;" aria-label="Custom Run Free T-Shirt preview">
        <path d="${bodyPath}" fill="${ts.color}" stroke="rgba(11,37,46,0.14)" stroke-width="2"/>
        <path d="M104 20 C116 38, 144 38, 156 20" fill="none" stroke="${ink}" opacity="0.28" stroke-width="2.5"/>
        ${printLayer}
      </svg>
    `;
  },

  merlinEmblem: `
    <svg width="160" height="160" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <linearGradient id="merlinRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0C5A5C"/>
          <stop offset="55%" stop-color="#0EA5A4"/>
          <stop offset="100%" stop-color="#C7F25A"/>
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r="72" fill="#0B252E"/>
      <circle cx="80" cy="80" r="66" fill="none" stroke="url(#merlinRing)" stroke-width="4"/>
      <circle cx="80" cy="80" r="56" fill="none" stroke="rgba(199,242,90,0.35)" stroke-width="1.2" stroke-dasharray="4 4"/>
      <!-- Running Merlín Silhouette -->
      <path d="M36 96 C46 82, 64 74, 86 75 C100 76, 110 62, 120 52 L131 56 L120 68 C113 78, 111 92, 116 108 H106 L99 90 C87 89, 71 92, 61 108 H50 L58 92 C49 92, 42 95, 36 96 Z" fill="#C7F25A"/>
      <text x="80" y="42" text-anchor="middle" fill="#FFFFFF" font-size="9" font-weight="700" letter-spacing="2">QUILICURA · 2018</text>
      <text x="80" y="128" text-anchor="middle" fill="#D9FF74" font-size="11" font-weight="700" letter-spacing="1.6">FOR MERLÍN</text>
    </svg>
  `,

  assetPreview(assetId) {
    const thumbs = {
      shield: `
        <svg viewBox="0 0 160 100" style="width:100%; height:92px; border-radius:10px;" aria-hidden="true">
          <defs><linearGradient id="ag1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#09353B"/><stop offset="100%" stop-color="#127A7D"/></linearGradient></defs>
          <rect width="160" height="100" rx="10" fill="url(#ag1)"/>
          <circle cx="136" cy="18" r="24" fill="rgba(199,242,90,0.28)"/>
          <rect x="14" y="14" width="66" height="14" rx="7" fill="#C7F25A"/>
          <text x="47" y="24" text-anchor="middle" fill="#0B252E" font-size="7" font-weight="700">$12.000 / MO</text>
          <text x="14" y="50" fill="#FFFFFF" font-size="12" font-weight="700">MONTHLY SHIELD</text>
          <text x="14" y="65" fill="#D9FF74" font-size="7.5">100% Open-Book Vet Care</text>
          <rect x="14" y="76" width="54" height="12" rx="6" fill="#EE6C35"/>
          <text x="41" y="85" text-anchor="middle" fill="#FFFFFF" font-size="6.5" font-weight="700">GALGOS.CL</text>
        </svg>
      `,
      feb1: `
        <svg viewBox="0 0 160 100" style="width:100%; height:92px; border-radius:10px;" aria-hidden="true">
          <defs><linearGradient id="ag2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EE6C35"/><stop offset="100%" stop-color="#0C5A5C"/></linearGradient></defs>
          <rect width="160" height="100" rx="10" fill="url(#ag2)"/>
          <text x="80" y="28" text-anchor="middle" fill="#D9FF74" font-size="8" font-weight="700" letter-spacing="1.4">WORLD GALGO DAY</text>
          <text x="80" y="56" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="700">FEB 01</text>
          <text x="80" y="74" text-anchor="middle" fill="#FFFFFF" font-size="7.5">Rancagua Summer Galgo-a-thon</text>
          <rect x="42" y="82" width="76" height="8" rx="4" fill="#C7F25A"/>
        </svg>
      `,
      foster: `
        <svg viewBox="0 0 160 100" style="width:100%; height:92px; border-radius:10px;" aria-hidden="true">
          <rect width="160" height="100" rx="10" fill="#F4FAF8" stroke="#0C5A5C" stroke-width="1.5"/>
          <rect x="12" y="12" width="70" height="15" rx="7.5" fill="#EE6C35"/>
          <text x="47" y="22" text-anchor="middle" fill="#FFFFFF" font-size="6.8" font-weight="700">URGENT $0 COST</text>
          <text x="12" y="48" fill="#0B252E" font-size="11.5" font-weight="700">FOSTER A GALGO</text>
          <text x="12" y="63" fill="#0C5A5C" font-size="8" font-weight="600">Rancagua · Lampa · Chile</text>
          <text x="12" y="80" fill="#3D5863" font-size="7">We cover 100% vet + food</text>
        </svg>
      `,
      bingo: `
        <svg viewBox="0 0 160 100" style="width:100%; height:92px; border-radius:10px;" aria-hidden="true">
          <rect width="160" height="100" rx="10" fill="#0B252E"/>
          <circle cx="134" cy="76" r="26" fill="rgba(238,108,53,0.32)"/>
          <text x="14" y="26" fill="#C7F25A" font-size="7.5" font-weight="700" letter-spacing="1">JAN 24 · RANCAGUA</text>
          <text x="14" y="50" fill="#FFFFFF" font-size="14" font-weight="700">BINGO POR LOS</text>
          <text x="14" y="67" fill="#C7F25A" font-size="14" font-weight="700">GALGOS 2026</text>
          <text x="14" y="85" fill="rgba(255,255,255,0.75)" font-size="7">100% funds vet surgeries</text>
        </svg>
      `
    };
    return thumbs[assetId] || thumbs.shield;
  }
};
