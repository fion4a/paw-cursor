// Kucing SVG dari file gg: cat_cursor_1.html (31 Dec 2026).
// Bagian SKINS + earShape/eyesSvg/renderTail/getCatSVG diambil apa adanya,
// tanpa CDN, tanpa jaringan. Dipakai overlay + panel kontrol.
'use strict';

const SKINS = [
  { id: 'black',   name: 'Midnight', body: '#1A1A1D', body2: '#0F0F12', belly: '#2E2E34', eye: '#F5C443', innerEar: '#383238', nose: '#3B363C' },
  { id: 'orange',  name: 'Ginger',   body: '#E07A2B', body2: '#B85A18', belly: '#F7D2A3', eye: '#4F772D', innerEar: '#F2A38C', nose: '#C96150', stripe: '#A84E12' },
  { id: 'calico',  name: 'Calico',   body: '#F7F3EA', body2: '#DFD7C8', belly: '#FFFFFF', eye: '#C9962D', innerEar: '#F2A3A0', nose: '#D47B7B', patchA: '#222226', patchB: '#E07A2B' },
  { id: 'siamese', name: 'Siamese',  body: '#EFE3CF', body2: '#D8C7AB', belly: '#FAF5EB', eye: '#5BA4E5', innerEar: '#5A4336', nose: '#4A362B', point: '#543E32' },
  { id: 'tuxedo',  name: 'Tuxedo',   body: '#1D1E22', body2: '#121316', belly: '#FFFFFF', eye: '#5BC04C', innerEar: '#3B3538', nose: '#F098A4', tux: true },
  { id: 'fox',     name: 'Fox',      body: '#D96426', body2: '#B24916', belly: '#FFF6E8', eye: '#3B281E', innerEar: '#FFF6E8', nose: '#241812', fox: true, soundText: 'GUK!' },
  { id: 'bunny',   name: 'Bunny',    body: '#A5ADB8', body2: '#868F9B', belly: '#ECEFF3', eye: '#2C2E33', innerEar: '#F2BAC4', nose: '#E598A5', bunny: true, soundText: 'SQUEAK!' },
  { id: 'hamster', name: 'Hamster',  body: '#E9BA79', body2: '#CE9B57', belly: '#FFF8EA', eye: '#2A221C', innerEar: '#F2B2A2', nose: '#E08E80', hamster: true, soundText: 'CIT!' },
];

function earShape(s, lx, ly, rx, ry) {
  const earFill = s.point || s.body;
  if (s.bunny) {
    return `
      <ellipse cx="${lx}" cy="${ly - 10}" rx="5.5" ry="15" transform="rotate(-10 ${lx} ${ly - 10})" fill="${earFill}"/>
      <ellipse cx="${lx}" cy="${ly - 10}" rx="2.8" ry="10" transform="rotate(-10 ${lx} ${ly - 10})" fill="${s.innerEar}"/>
      <ellipse cx="${rx}" cy="${ry - 10}" rx="5.5" ry="15" transform="rotate(10 ${rx} ${ry - 10})" fill="${earFill}"/>
      <ellipse cx="${rx}" cy="${ry - 10}" rx="2.8" ry="10" transform="rotate(10 ${rx} ${ry - 10})" fill="${s.innerEar}"/>
    `;
  }
  if (s.hamster) {
    return `
      <circle cx="${lx - 1}" cy="${ly}" r="7.5" fill="${earFill}"/>
      <circle cx="${lx - 1}" cy="${ly}" r="4.2" fill="${s.innerEar}"/>
      <circle cx="${rx + 1}" cy="${ry}" r="7.5" fill="${earFill}"/>
      <circle cx="${rx + 1}" cy="${ry}" r="4.2" fill="${s.innerEar}"/>
    `;
  }
  return `
    <path d="M${lx - 2} ${ly + 11} L${lx + 1} ${ly - 7} Q${lx + 2} ${ly - 9} ${lx + 4} ${ly - 7} L${lx + 12} ${ly + 6} Z" fill="${earFill}" stroke="${earFill}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${lx + 1} ${ly + 6} L${lx + 2.5} ${ly - 3} L${lx + 8.5} ${ly + 5} Z" fill="${s.innerEar}"/>
    <path d="M${rx - 12} ${ry + 6} L${rx - 4} ${ly - 7} Q${rx - 2} ${ly - 9} ${rx - 1} ${ly - 7} L${rx + 2} ${ry + 11} Z" fill="${earFill}" stroke="${earFill}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${rx - 8.5} ${ry + 5} L${rx - 2.5} ${ly - 3} L${rx - 1} ${ry + 6} Z" fill="${s.innerEar}"/>
  `;
}

function eyesSvg(s, mode = 'normal') {
  if (mode === 'happy') {
    return `
      <path d="M44 41 Q47 36.5 50 41" fill="none" stroke="${s.eye}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M58 41 Q61 36.5 64 41" fill="none" stroke="${s.eye}" stroke-width="2.4" stroke-linecap="round"/>
    `;
  }
  if (mode === 'sleep') {
    return `
      <path d="M44 41 Q47 44 50 41" fill="none" stroke="${s.eye}" stroke-width="2" stroke-linecap="round"/>
      <path d="M58 41 Q61 44 64 41" fill="none" stroke="${s.eye}" stroke-width="2" stroke-linecap="round"/>
    `;
  }
  if (mode === 'dizzy') {
    return `
      <path d="M44.5 38 L49.5 43 M49.5 38 L44.5 43" stroke="${s.eye}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M58.5 38 L63.5 43 M63.5 38 L58.5 43" stroke="${s.eye}" stroke-width="2.2" stroke-linecap="round"/>
    `;
  }
  const r = mode === 'wide' ? 4.3 : 3.7;
  return `
    <circle cx="47" cy="40.5" r="${r}" fill="${s.eye}"/>
    <circle cx="47.8" cy="40.5" r="${r * 0.45}" fill="#141414"/>
    <circle cx="45.8" cy="39" r="1.2" fill="#FFFFFF"/>
    <circle cx="61" cy="40.5" r="${r}" fill="${s.eye}"/>
    <circle cx="61.8" cy="40.5" r="${r * 0.45}" fill="#141414"/>
    <circle cx="59.8" cy="39" r="1.2" fill="#FFFFFF"/>
  `;
}

function renderTail(s, idAttr = '', mode = 'walk') {
  const color = s.point || s.body;
  if (s.bunny) {
    // Fluffy cotton-ball tail for Bunny
    const cx = mode === 'rest' ? 24 : mode === 'sit' ? 66 : 25;
    const cy = mode === 'rest' ? 58 : mode === 'sit' ? 67 : 56;
    return `<g ${idAttr}><circle cx="${cx}" cy="${cy}" r="6.5" fill="${s.belly}"/><circle cx="${cx - 2}" cy="${cy - 1.5}" r="4.5" fill="${color}" opacity="0.28"/></g>`;
  }
  if (s.hamster) {
    // Tiny stubby nub tail for Hamster
    const cx = mode === 'rest' ? 23 : mode === 'sit' ? 64 : 25;
    const cy = mode === 'rest' ? 60 : mode === 'sit' ? 68 : 58;
    return `<g ${idAttr}><circle cx="${cx}" cy="${cy}" r="3.4" fill="${color}"/></g>`;
  }
  if (s.fox) {
    // Bushy Fox tail with cream-white tip
    if (mode === 'rest') {
      return `<g ${idAttr}><path d="M26 61 Q10 56 16 42 Q21 35 30 44" fill="none" stroke="${color}" stroke-width="11.5" stroke-linecap="round"/><path d="M18 40 Q22 36 28 42" fill="none" stroke="#FFF6E8" stroke-width="9" stroke-linecap="round"/></g>`;
    }
    if (mode === 'sit') {
      return `<g ${idAttr}><path d="M60 66 Q79 62 76 46" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/><path d="M77 51 Q76 46 74 44" fill="none" stroke="#FFF6E8" stroke-width="8.5" stroke-linecap="round"/></g>`;
    }
    return `<g ${idAttr}><path d="M27 56 C13 48 9 32 16 20" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/><path d="M13.5 26 C14.5 23 15.5 21 16.5 19.5" fill="none" stroke="#FFF6E8" stroke-width="9" stroke-linecap="round"/></g>`;
  }
  // Classic Cat tail
  if (mode === 'rest') {
    return `<path ${idAttr} d="M25 60 Q12 56 16 45 Q20 37 30 44" fill="none" stroke="${color}" stroke-width="8.5" stroke-linecap="round"/>`;
  }
  if (mode === 'sit') {
    return `<path ${idAttr} d="M60 66 Q78 62 76 48" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`;
  }
  return `<path ${idAttr} d="M27 56 C15 48 11 33 17 21" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`;
}

function getCatSVG(skin, pose = 'move', isThumb = false) {
  const s = skin || SKINS[0];
  const rigPrefix = isThumb ? `thumb-${s.id}-${pose}-` : 'rig-';
  const filterId = `sticker-${rigPrefix}${s.id}-${pose}`;

  // Special expressive poses
  if (pose === 'rest') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})" transform="translate(0, 6)">
          <!-- Curled sleeping tail -->
          ${renderTail(s, '', 'rest')}
          <!-- Cozy loaf body -->
          <ellipse cx="47" cy="61" rx="${s.hamster ? 27 : 26}" ry="${s.hamster ? 17 : s.bunny ? 16 : 15}" fill="${s.body}"/>
          <ellipse cx="52" cy="67" rx="18" ry="6" fill="${s.belly}" opacity="0.16"/>
          <!-- Tucked paws -->
          <ellipse cx="53" cy="73" rx="6" ry="3.5" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
          <ellipse cx="64" cy="72" rx="5.5" ry="3.5" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
          <!-- Resting head -->
          <g transform="translate(0, 2)">
            ${earShape(s, 46, 40, 67, 40)}
            <ellipse cx="57" cy="52" rx="16" ry="13.5" fill="${s.body}"/>
            <g transform="translate(3, 10)">${eyesSvg(s, 'sleep')}</g>
            <ellipse cx="57" cy="56" rx="2.1" ry="1.5" fill="${s.nose}"/>
          </g>
          <text x="72" y="34" font-size="11" font-weight="800" fill="#64748B" class="zzz-anim">z</text>
          <text x="79" y="24" font-size="13" font-weight="800" fill="#475569" class="zzz-anim" style="animation-delay:0.4s">Z</text>
        </g>
      </svg>
    `;
  }

  if (pose === 'shakeHard') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})" transform="rotate(-14 50 54)">
          <!-- Wild tail -->
          ${renderTail(s, '', 'walk')}
          <!-- Connected back legs tucked out -->
          <path d="M32 58 L24 72 C22 76 28 79 31 75 L39 63 Z" fill="${s.body2}"/>
          ${s.tux ? `<circle cx="27.5" cy="73.5" r="3.6" fill="#E5E7EB"/>` : ''}
          <path d="M56 58 L64 72 C66 76 72 74 70 69 L62 56 Z" fill="${s.body}"/>
          ${s.tux ? `<circle cx="66.5" cy="70.5" r="3.6" fill="#FFFFFF"/>` : ''}
          <!-- Torso -->
          <ellipse cx="47" cy="56" rx="20" ry="${s.hamster ? 15 : s.bunny ? 14 : 12.5}" fill="${s.body}"/>
          <!-- Connected near paws flailing -->
          <path d="M38 60 L33 76 C32 80 39 81 41 77 L46 62 Z" fill="${s.body}"/>
          ${s.tux ? `<circle cx="37" cy="76.5" r="3.8" fill="#FFFFFF"/>` : ''}
          <path d="M52 57 L68 62 C72 64 74 58 70 55 L56 50 Z" fill="${s.body}"/>
          ${s.tux ? `<circle cx="69.5" cy="58.5" r="3.6" fill="#FFFFFF"/>` : ''}
          <!-- Dizzy head anchored on shoulders -->
          <g transform="translate(2, -3) rotate(12 54 41)">
            ${earShape(s, 42, 29, 66, 29)}
            <ellipse cx="54" cy="41" rx="16.5" ry="13.5" fill="${s.body}"/>
            ${eyesSvg(s, 'dizzy')}
            <ellipse cx="54" cy="45" rx="2.2" ry="1.6" fill="${s.nose}"/>
            <path d="M51 48 Q54 46 57 48" fill="none" stroke="${s.nose}" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Dizzy stars -->
        <text x="20" y="24" font-size="10" fill="#F59E0B">✦</text>
        <text x="72" y="22" font-size="11" fill="#F59E0B">✦</text>
      </svg>
    `;
  }

  if (pose === 'volume') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})" transform="translate(0, 6)">
          <!-- Happy swishing tail -->
          ${renderTail(s, '', 'sit')}
          <!-- Sitting body & tucked paws -->
          <ellipse cx="50" cy="61" rx="${s.hamster ? 17.5 : s.bunny ? 16.5 : 15}" ry="${s.hamster ? 15 : 14}" fill="${s.body}"/>
          ${(s.tux || s.fox || s.hamster) ? `<ellipse cx="50" cy="64" rx="9" ry="8" fill="${s.belly}"/>` : ''}
          <ellipse cx="43" cy="73" rx="5.2" ry="3.5" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
          <ellipse cx="57" cy="73" rx="5.2" ry="3.5" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
          <!-- Head (ears drawn behind head so they stay seamlessly fused) -->
          ${earShape(s, 39, 32, 61, 32)}
          <ellipse cx="50" cy="45" rx="16.5" ry="14" fill="${s.body}"/>
          ${s.tux ? `<path d="M42 49 Q50 46 58 49 Q56 57 50 57 Q44 57 42 49 Z" fill="#FFFFFF"/>` : ''}
          <g transform="translate(-4, 2.5)">${eyesSvg(s, 'happy')}</g>
          <!-- Rosy cheeks & whiskers -->
          <ellipse cx="38.5" cy="48.5" rx="3" ry="1.7" fill="#F48FB1" opacity="0.38"/>
          <ellipse cx="61.5" cy="48.5" rx="3" ry="1.7" fill="#F48FB1" opacity="0.38"/>
          <path d="M36 47.5 L29 46 M36 50 L29 51 M64 47.5 L71 46 M64 50 L71 51" stroke="${s.belly}" stroke-opacity="0.48" stroke-width="1.2" stroke-linecap="round"/>
          <!-- Open meowing mouth -->
          <ellipse cx="50" cy="53" rx="3.2" ry="3.6" fill="#E86A7A"/>
          <path d="M46.5 49 Q50 51.8 53.5 49" fill="none" stroke="${s.nose}" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <g id="${rigPrefix}meow-bubble" transform="translate(50, 14)">
          <rect x="-26" y="-10" width="52" height="17" rx="8.5" fill="#FFFFFF" stroke="#1F1F1F" stroke-width="1.6"/>
          <path d="M-3 7 L0 11 L3 7" fill="#FFFFFF" stroke="#1F1F1F" stroke-width="1.6" stroke-linejoin="round"/>
          <text x="0" y="2.2" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1F1F1F">${s.soundText || 'MEOW!'}</text>
        </g>
      </svg>
    `;
  }

  if (pose === 'scroll') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})" transform="translate(0, 6)">
          <!-- Little curled tail peeking behind -->
          ${renderTail(s, '', 'sit')}
          <!-- Compact peeking body so it never looks like a floating head -->
          <ellipse cx="50" cy="60" rx="${s.hamster ? 18 : 16.5}" ry="${s.hamster ? 13.5 : 12}" fill="${s.body}"/>
          <!-- Head sitting snugly on shoulders -->
          <g transform="translate(-4, 2)">
            ${earShape(s, 42, 29, 66, 29)}
            <ellipse cx="54" cy="43" rx="16.5" ry="13.5" fill="${s.body}"/>
            ${s.tux ? `<path d="M46 47 Q54 44 62 47 Q60 55 54 55 Q48 55 46 47 Z" fill="#FFFFFF"/>` : ''}
            ${eyesSvg(s, 'wide')}
            <!-- Rosy cheeks & whiskers -->
            <ellipse cx="42.5" cy="46" rx="3" ry="1.7" fill="#F48FB1" opacity="0.38"/>
            <ellipse cx="65.5" cy="46" rx="3" ry="1.7" fill="#F48FB1" opacity="0.38"/>
            <path d="M40 45 L33 43.5 M40 47.5 L33 48.5 M68 45 L75 43.5 M68 47.5 L75 48.5" stroke="${s.belly}" stroke-opacity="0.48" stroke-width="1.2" stroke-linecap="round"/>
            <!-- Nose & cute mouth -->
            <ellipse cx="54" cy="47" rx="2.2" ry="1.6" fill="${s.nose}"/>
            <path d="M51 49.5 Q54 52 57 49.5" fill="none" stroke="${s.nose}" stroke-width="1.5" stroke-linecap="round"/>
          </g>
          <!-- Cute peeking paws resting neatly below -->
          <ellipse cx="41" cy="70" rx="5.5" ry="3.8" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
          <ellipse cx="59" cy="70" rx="5.5" ry="3.8" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
        </g>
      </svg>
    `;
  }

  if (pose === 'middleClick' || pose === 'load') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})">
          ${renderTail(s, '', 'sit')}
          <rect x="${s.hamster ? 33 : 36}" y="48" width="${s.hamster ? 34 : 28}" height="28" rx="${s.hamster ? 16 : 13}" fill="${s.body}"/>
          ${(s.tux || s.fox || s.hamster) ? `<ellipse cx="50" cy="63" rx="9" ry="9" fill="${s.belly}"/>` : ''}
          <ellipse cx="42" cy="76" rx="5.5" ry="4" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
          <ellipse cx="58" cy="76" rx="5.5" ry="4" fill="${s.tux ? '#FFFFFF' : s.body2}"/>
          ${earShape(s, 38, 27, 62, 27)}
          <ellipse cx="50" cy="40" rx="16.5" ry="14" fill="${s.body}"/>
          <g transform="translate(-4, -1)">${pose === 'middleClick' ? eyesSvg(s, 'happy') : eyesSvg(s, 'normal')}</g>
          <ellipse cx="50" cy="44" rx="2.2" ry="1.6" fill="${s.nose}"/>
          ${pose === 'middleClick' ? `<path d="M47 47 Q50 49.5 53 47" fill="none" stroke="${s.nose}" stroke-width="1.5" stroke-linecap="round"/>` : ''}
        </g>
        ${pose === 'load' ? `
          <g transform="translate(50, 14)">
            <circle cx="0" cy="0" r="8" fill="none" stroke="#E5E7EB" stroke-width="2.5"/>
            <path d="M0 -8 A8 8 0 0 1 8 0" fill="none" stroke="#F5C443" stroke-width="2.8" stroke-linecap="round">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.9s" repeatCount="indefinite"/>
            </path>
          </g>
        ` : ''}
      </svg>
    `;
  }

  if (pose === 'dragYarn') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})">
          ${renderTail(s, '', 'walk')}
          <!-- Back leg -->
          <path d="M28 58 L26 74 C26 78 33 78 34 74 L37 59 Z" fill="${s.body2}"/>
          ${s.tux ? `<ellipse cx="30" cy="74.5" rx="4" ry="3.2" fill="#E5E7EB"/>` : ''}
          <!-- Body -->
          <ellipse cx="44" cy="58" rx="19" ry="${s.hamster ? 15 : s.bunny ? 14 : 12.5}" fill="${s.body}"/>
          <!-- Near back leg & front paw reaching for yarn -->
          <path d="M35 60 L34 75 C34 79 41 79 42 75 L44 61 Z" fill="${s.body}"/>
          ${s.tux ? `<ellipse cx="38" cy="75.5" rx="4" ry="3.2" fill="#FFFFFF"/>` : ''}
          <path d="M51 58 L62 67 C65 70 69 65 65 62 L55 53 Z" fill="${s.body}"/>
          ${s.tux ? `<circle cx="64" cy="65.5" r="3.6" fill="#FFFFFF"/>` : ''}
          <!-- Head looking at yarn -->
          ${earShape(s, 42, 29, 66, 29)}
          <ellipse cx="54" cy="42" rx="16.5" ry="14" fill="${s.body}"/>
          <g transform="translate(2, 2)">${eyesSvg(s, 'wide')}</g>
          <ellipse cx="54" cy="46" rx="2.2" ry="1.6" fill="${s.nose}"/>
          <!-- Detailed mini yarn ball -->
          <circle cx="74" cy="68" r="10.5" fill="#E6B422"/>
          <path d="M66 64 Q74 60 82 65" fill="none" stroke="#9C7108" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M66 71 Q74 67 82 72" fill="none" stroke="#F6D568" stroke-width="1.6" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  if (pose === 'shakeHard') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})" transform="rotate(-16 50 52)">
          <path d="M25 56 Q10 46 15 32" fill="none" stroke="${s.point || s.body}" stroke-width="8.5" stroke-linecap="round"/>
          <ellipse cx="48" cy="56" rx="21" ry="13" fill="${s.body}"/>
          <rect x="28" y="61" width="9" height="17" rx="4.5" transform="rotate(24 32 61)" fill="${s.body2}"/>
          <rect x="57" y="61" width="9" height="17" rx="4.5" transform="rotate(-24 61 61)" fill="${s.body}"/>
          <g transform="translate(8, -10) rotate(12 54 42)">
            <ellipse cx="54" cy="43" rx="16" ry="13.5" fill="${s.body}"/>
            ${earShape(s, 42, 30, 66, 30)}
            ${eyesSvg(s, 'dizzy')}
            <ellipse cx="54" cy="47" rx="2.2" ry="1.6" fill="${s.nose}"/>
          </g>
        </g>
      </svg>
    `;
  }

  if (pose === 'volume') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})">
          <rect x="36" y="54" width="28" height="24" rx="13" fill="${s.body}"/>
          <ellipse cx="50" cy="44" rx="16.5" ry="14" fill="${s.body}"/>
          ${earShape(s, 38, 31, 62, 31)}
          ${eyesSvg(s, 'happy')}
          <ellipse cx="50" cy="51" rx="3.4" ry="4.4" fill="#E86A7A"/>
          <path d="M47 47.5 Q50 50 53 47.5" fill="none" stroke="${s.nose}" stroke-width="1.5"/>
        </g>
        <g transform="translate(50, 14)">
          <rect x="-24" y="-10" width="48" height="17" rx="8.5" fill="#FFFFFF" stroke="#1F1F1F" stroke-width="1.6"/>
          <text x="0" y="2.2" text-anchor="middle" font-size="9" font-weight="800" fill="#1F1F1F">MEOW!</text>
        </g>
      </svg>
    `;
  }

  if (pose === 'scroll') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})" transform="translate(0, 10)">
          <ellipse cx="50" cy="50" rx="17" ry="15" fill="${s.body}"/>
          ${earShape(s, 37, 36, 63, 36)}
          <g transform="translate(-4, 6)">${eyesSvg(s, 'wide')}</g>
          <ellipse cx="50" cy="53" rx="2.2" ry="1.6" fill="${s.nose}"/>
        </g>
      </svg>
    `;
  }

  if (pose === 'middleClick' || pose === 'load') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})">
          <path d="M58 67 Q78 65 76 54" fill="none" stroke="${s.point || s.body}" stroke-width="8" stroke-linecap="round"/>
          <rect x="36" y="48" width="28" height="28" rx="13" fill="${s.body}"/>
          <ellipse cx="42" cy="76" rx="5.5" ry="4" fill="${s.tux ? '#FFFFFF' : s.body}"/>
          <ellipse cx="58" cy="76" rx="5.5" ry="4" fill="${s.tux ? '#FFFFFF' : s.body}"/>
          <ellipse cx="50" cy="40" rx="16.5" ry="14" fill="${s.body}"/>
          ${earShape(s, 38, 27, 62, 27)}
          ${pose === 'middleClick' ? eyesSvg(s, 'happy') : eyesSvg(s, 'normal')}
          <ellipse cx="50" cy="44" rx="2.2" ry="1.6" fill="${s.nose}"/>
          ${pose === 'load' ? '<circle cx="50" cy="40" r="10" fill="none" stroke="#F5C443" stroke-width="2" stroke-dasharray="6 4"/>' : ''}
        </g>
      </svg>
    `;
  }

  if (pose === 'dragYarn') {
    return `
      <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
        <defs>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood flood-color="#FFFFFF" result="WHITE"/>
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#${filterId})">
          <path d="M27 56 Q16 40 20 26" fill="none" stroke="${s.point || s.body}" stroke-width="8" stroke-linecap="round"/>
          <ellipse cx="44" cy="58" rx="18" ry="12.5" fill="${s.body}"/>
          <rect x="30" y="62" width="9" height="16" rx="4.5" fill="${s.body2}"/>
          <rect x="49" y="62" width="9" height="16" rx="4.5" transform="rotate(-32 53 62)" fill="${s.body}"/>
          <ellipse cx="54" cy="42" rx="16.5" ry="14" fill="${s.body}"/>
          ${earShape(s, 42, 29, 66, 29)}
          ${eyesSvg(s, 'wide')}
          <ellipse cx="54" cy="46" rx="2.2" ry="1.6" fill="${s.nose}"/>
          <circle cx="72" cy="68" r="10" fill="#E6B422"/>
        </g>
      </svg>
    `;
  }

  // Unified Cute 3/4 Sticker Rig (move, leftClick, rightClick, shakeGently)
  const isLeftClick = pose === 'leftClick';
  const isRightClick = pose === 'rightClick';
  const isShake = pose === 'shakeGently';
  const eyeMode = isShake ? 'wide' : isLeftClick ? 'happy' : 'normal';
  const headRot = isRightClick ? 'rotate(-8 54 42)' : isLeftClick ? 'rotate(5 54 42)' : '';

  // Plush, rounded, cohesive leg shapes (keep body color; only white sock tip on Tuxedo!)
  const rearLegD  = s.hamster
    ? 'M-4.2,-2 C-4.8,4 -4,10 -2.6,14 C-1.8,17.2 2.8,17.5 4.4,15.5 C5.4,14 4.6,11.2 3,10.5 C3.4,6.5 3.8,1.5 3.5,-2 Z'
    : 'M-4.5,-6 C-5.5,3 -4.5,13 -3.2,20 C-2.5,24 2.8,24.4 4.8,22.2 C6.2,20.8 5.2,17.6 3.2,16.8 C3.8,11 4.5,2 4.2,-6 Z';
  const frontLegD = s.hamster
    ? 'M-3.8,-2 C-4.4,4 -3.6,10.5 -2.2,14.5 C-1.4,17.6 2.8,18 4.4,15.8 C5.4,14.4 4.6,11.5 3,10.8 C3.4,6.8 3.6,1.5 3.3,-2 Z'
    : 'M-4.2,-6 C-4.8,4 -3.8,14 -2.6,21 C-1.9,24.8 3.2,25.2 5.1,23 C6.4,21.5 5.4,18.2 3.4,17.4 C3.6,11.5 4.2,2.5 3.9,-6 Z';
  const rearSock = s.tux ? `<ellipse cx="0.6" cy="20.4" rx="4.2" ry="3.4" fill="#FFFFFF"/>` : '';
  const rearSockDark = s.tux ? `<ellipse cx="0.6" cy="20.4" rx="4.2" ry="3.4" fill="#E5E7EB"/>` : '';
  const frontSock = s.tux ? `<ellipse cx="0.9" cy="21.2" rx="4.2" ry="3.4" fill="#FFFFFF"/>` : '';
  const frontSockDark = s.tux ? `<ellipse cx="0.9" cy="21.2" rx="4.2" ry="3.4" fill="#E5E7EB"/>` : '';
  const torsoRx = s.hamster ? 21 : s.bunny ? 20 : 19;
  const torsoRy = s.hamster ? 15.5 : s.bunny ? 14.2 : 12.5;
  const torsoCy = s.hamster ? 57 : 56;
  const tailIdAttr = s.bunny || s.hamster || s.fox ? `id="${rigPrefix}tail-group"` : `id="${rigPrefix}tail-fill"`;

  return `
    <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
      <defs>
        <filter id="${filterId}" x="-22%" y="-22%" width="144%" height="144%">
          <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
          <feFlood flood-color="#FFFFFF" result="WHITE"/>
          <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/>
          <feMerge>
            <feMergeNode in="OUTLINE"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#${filterId})">
        <!-- Whole body rig -->
        <g id="${rigPrefix}body-group">
          <!-- Articulated tail anchored deep inside rump -->
          ${renderTail(s, tailIdAttr, 'walk')}

          <!-- Back-side legs (darker shade for depth) -->
          <g id="${rigPrefix}leg-bl" transform="translate(32, 56)">
            <path d="${rearLegD}" fill="${s.body2}"/>
            ${rearSockDark}
          </g>
          <g id="${rigPrefix}leg-fl" transform="translate(52, 56)">
            <path d="${frontLegD}" fill="${s.body2}"/>
            ${frontSockDark}
          </g>

          <!-- Plush rounded torso -->
          <ellipse cx="44" cy="${torsoCy}" rx="${torsoRx}" ry="${torsoRy}" fill="${s.body}"/>
          <ellipse cx="52" cy="53" rx="11" ry="10.5" fill="${s.body}"/>
          ${(s.tux || s.fox || s.hamster) ? `<ellipse cx="48" cy="${s.hamster ? 63 : 61}" rx="11.5" ry="${s.hamster ? 7 : 5.5}" fill="${s.belly}" opacity="${s.tux ? 0.95 : 0.72}"/>` : ''}
          ${s.belly && !s.tux && !s.fox && !s.hamster ? `<ellipse cx="46" cy="61" rx="12" ry="5" fill="${s.belly}" opacity="0.22"/>` : ''}
          ${s.stripe ? `<path d="M36 45 L38 52 M43 44 L45 51 M50 45 L51 52" stroke="${s.stripe}" stroke-width="2.5" stroke-linecap="round"/>` : ''}
          ${s.patchA ? `<ellipse cx="36" cy="52" rx="7" ry="6" fill="${s.patchA}"/>` : ''}
          ${s.patchB ? `<ellipse cx="50" cy="58" rx="6" ry="4.5" fill="${s.patchB}"/>` : ''}

          <!-- Near-side legs with soft hip/shoulder blend caps -->
          <g id="${rigPrefix}leg-br" transform="translate(39, 57)">
            <ellipse cx="0" cy="-1" rx="6.5" ry="6.5" fill="${s.body}"/>
            <path d="${rearLegD}" fill="${s.body}"/>
            ${rearSock}
          </g>
          <g id="${rigPrefix}leg-fr" transform="translate(58, 57)">
            <ellipse cx="0" cy="-1" rx="6" ry="6" fill="${s.body}"/>
            <path d="${frontLegD}" fill="${s.body}"/>
            ${frontSock}
          </g>

          <!-- Head group -->
          <g id="${rigPrefix}head-group" transform="${headRot}">
            <g id="${rigPrefix}ears">
              ${earShape(s, 42, 29, 66, 29)}
            </g>
            <ellipse cx="54" cy="42" rx="17" ry="14" fill="${s.body}"/>
            ${s.tux ? `<path d="M46 46 Q54 43 62 46 Q60 55 54 55 Q48 55 46 46 Z" fill="#FFFFFF"/>` : ''}
            ${s.fox ? `<path d="M38 45 Q46 46 54 53 Q62 46 70 45 Q65 55 54 55 Q43 55 38 45 Z" fill="#FFF6E8"/>` : ''}
            ${s.hamster ? `<ellipse cx="42" cy="46" rx="5.5" ry="4.5" fill="#FFF8EA"/><ellipse cx="66" cy="46" rx="5.5" ry="4.5" fill="#FFF8EA"/>` : ''}
            ${s.point ? `<ellipse cx="54" cy="46" rx="8" ry="5.5" fill="${s.point}" opacity="0.88"/>` : ''}
            ${s.patchB ? `<ellipse cx="43" cy="34" rx="6" ry="5" fill="${s.patchB}"/>` : ''}
            ${s.patchA ? `<ellipse cx="64" cy="34" rx="6" ry="5" fill="${s.patchA}"/>` : ''}

            <!-- Eyes -->
            <g id="${rigPrefix}eyes" style="transform-origin: 54px 40px;">
              ${eyesSvg(s, eyeMode)}
            </g>

            <!-- Soft rosy cheeks & fine whiskers -->
            <ellipse cx="42" cy="45" rx="3.2" ry="1.8" fill="#F48FB1" opacity="0.38"/>
            <ellipse cx="66" cy="45" rx="3.2" ry="1.8" fill="#F48FB1" opacity="0.38"/>
            <path d="M40 44 L33 42.5 M40 46.5 L33 47.5 M68 44 L75 42.5 M68 46.5 L75 47.5" stroke="${s.belly}" stroke-opacity="0.48" stroke-width="1.2" stroke-linecap="round"/>

            <!-- Nose & mouth -->
            <ellipse cx="54" cy="46" rx="2.3" ry="1.7" fill="${s.nose}"/>
            <path d="M51 48 Q54 51 57 48" fill="none" stroke="${s.nose}" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        </g>

        ${isShake ? `<circle cx="38" cy="22" r="2.2" fill="#F59E0B"/><circle cx="71" cy="26" r="1.8" fill="#F59E0B"/>` : ''}
        ${isLeftClick ? `<text x="72" y="28" font-size="11" fill="#F59E0B">✦</text>` : ''}
      </g>
    </svg>
  `;
}
