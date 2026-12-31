'use strict';
// Panel kontrol: ON/OFF besar, pilih kucing, ukuran, sembunyikan, keluar.
const S = { on: true, skin: 0, size: 112, shortcutStatus: '', mouseStatus: '' };
const $ = (id) => document.getElementById(id);

function faceSVG(s) {
  return '<svg viewBox="0 0 64 64">' +
    '<path d="M16 28 L18 10 L30 22 Z" fill="' + (s.point || s.body) + '" stroke="#2e2018" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M48 28 L46 10 L34 22 Z" fill="' + (s.point || s.body) + '" stroke="#2e2018" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle cx="32" cy="36" r="18" fill="' + s.body + '" stroke="#2e2018" stroke-width="2.5"/>' +
    '<circle cx="25" cy="36" r="3.2" fill="' + s.eye + '"/>' +
    '<circle cx="39" cy="36" r="3.2" fill="' + s.eye + '"/>' +
    '<circle cx="19" cy="42" r="3" fill="#ffb3ab" opacity=".85"/>' +
    '<circle cx="45" cy="42" r="3" fill="#ffb3ab" opacity=".85"/></svg>';
}

function render() {
  const skin = SKINS[S.skin];
  $('preview-cat').innerHTML = getCatSVG(skin, S.on ? 'move' : 'rest', false);
  $('preview-cat').className = S.on ? '' : 'off';
  $('preview-name').textContent = skin.name;
  $('title-name').textContent = 'CATS.EXE — ' + skin.name;
  $('preview-fx').innerHTML = effectHTML(S.skin);
  $('chip-status').firstChild.textContent = S.on ? 'ON' : 'OFF';
  $('chip-size').textContent = S.size;
  $('chip-effect').firstChild.textContent = EFFECTS[S.skin].label;
  $('preview-status').textContent = S.on
    ? 'Kucing lagi jalan-jalan ngikutin kursor kamu.'
    : 'Kucing lagi tidur. Tekan ON buat bangunin.';
  const btn = $('btn-toggle');
  btn.className = S.on ? 'on' : 'off';
  $('toggle-label').textContent = S.on ? '▶ KURSOR: ON' : '▶ KURSOR: OFF';
  $('size').value = S.size;
  $('size-label').textContent = S.size;
  $('shortcut-status').textContent = S.shortcutStatus || '';
  $('mouse-status').textContent = S.mouseStatus || '';
  document.querySelectorAll('.skin-btn').forEach((el, i) => {
    el.classList.toggle('active', i === S.skin);
  });
}

function renderSkins() {
  const wrap = $('skins');
  wrap.innerHTML = '';
  SKINS.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'skin-btn';
    b.title = s.name;
    b.innerHTML = '<div class="face">' + faceSVG(s) + '</div><span>' + s.name.toUpperCase() + '</span>';
    b.addEventListener('click', () => {
      S.skin = i;
      render();
      if (window.catAPI) window.catAPI.setSkin(i);
    });
    wrap.appendChild(b);
  });
}

$('btn-toggle').addEventListener('click', () => {
  S.on = !S.on;
  render();
  if (window.catAPI) window.catAPI.setOn(S.on);
});
$('size').addEventListener('input', (e) => {
  S.size = Number(e.target.value);
  $('size-label').textContent = S.size;
  if (window.catAPI) window.catAPI.setSize(S.size);
});
$('btn-hide').addEventListener('click', () => {
  if (window.catAPI) window.catAPI.hidePanel();
});
$('btn-quit').addEventListener('click', () => {
  if (window.catAPI) window.catAPI.quit();
});
$('title-x').addEventListener('click', () => {
  if (window.catAPI) window.catAPI.quit();
});

if (window.catAPI) {
  window.catAPI.onState((s) => {
    if (typeof s.on === 'boolean') S.on = s.on;
    if (Number.isInteger(s.skin)) S.skin = s.skin;
    if (Number.isFinite(s.size)) S.size = s.size;
    S.shortcutStatus = s.shortcutStatus || '';
    S.mouseStatus = s.mouseStatus || '';
    render();
  });
}

renderSkins();
render();
window.__controlState = S;
