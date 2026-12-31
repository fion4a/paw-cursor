'use strict';
// Efek khas tiap hewan: label + simbol yang melayang mengelilingi hewan.
const EFFECTS = [
  { label: 'Bulan ✦', glyphs: ['☾', '✦', '✦'], color: '#e8a13d' },
  { label: 'Matahari ☀', glyphs: ['☀', '✦', '✦'], color: '#f59e0b' },
  { label: 'Sparkle ✿', glyphs: ['✿', '✦', '✿'], color: '#e2483d' },
  { label: 'Gelembung ○', glyphs: ['○', '○', '○'], color: '#4a90d9' },
  { label: 'Musik ♪', glyphs: ['♪', '♫', '♪'], color: '#7c5cbf' },
  { label: 'Daun ❧', glyphs: ['❧', '🍂', '❧'], color: '#d97b29' },
  { label: 'Hati ♥', glyphs: ['♥', '♥', '✦'], color: '#f43f7f' },
  { label: 'Biji ●', glyphs: ['●', '●', '✦'], color: '#b08968' },
];
function effectHTML(i) {
  const e = EFFECTS[i] || EFFECTS[0];
  return e.glyphs.map((g, k) =>
    '<span class="fx fx' + k + '" style="color:' + e.color + '">' + g + '</span>').join('');
}
