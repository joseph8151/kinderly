/* ============================================================
 * Kinderly 그림 모듈 — 표지, 아이콘, 교재 미리보기 페이지 (모두 SVG)
 * 미리보기 페이지는 색 없이도 풀 수 있도록 모양·무늬·선·숫자로만 구분합니다.
 * ============================================================ */
(function () {
  'use strict';

  var INK = '#34403A';
  var C = { pista: '#C3D7AA', pista2: '#9DBB86', peach: '#F1CBB0', butter: '#F1DC9E', mist: '#C3D8E1',
            lilac: '#D7CBE5', rose: '#ECC6C2', beige: '#E9DDC7', sand: '#F6EFE3', leaf: '#7E9C6B' };
  var KR = "'Noto Sans KR', sans-serif";
  var SERIF = "'Gowun Batang', serif";
  var LATIN = "'Fraunces', 'Gowun Batang', serif";

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-family="' + (o.f || KR) + '" font-size="' + (o.s || 16) + '"' +
      (o.w ? ' font-weight="' + o.w + '"' : '') + ' fill="' + (o.c || INK) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') +
      (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + (o.st ? ' font-style="' + o.st + '"' : '') + (o.extra || '') + '>' + esc(s) + '</text>';
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- 작은 그림 (100×100 상자 기준) ---------- */
  var S = 'stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  var ICON = {
    tree: function (f) { return '<rect x="44" y="58" width="12" height="32" rx="3" fill="' + C.beige + '" ' + S + '/><circle cx="50" cy="40" r="28" fill="' + (f || C.pista) + '" ' + S + '/><path d="M40 36c4-6 12-8 18-4" fill="none" ' + S + '/>'; },
    moon: function (f) { return '<path d="M60 14a36 36 0 1 0 24 62A30 30 0 1 1 60 14z" fill="' + (f || C.butter) + '" ' + S + '/>'; },
    fish: function (f) { return '<ellipse cx="44" cy="50" rx="30" ry="19" fill="' + (f || C.mist) + '" ' + S + '/><path d="M72 50l20-15v30z" fill="' + (f || C.mist) + '" ' + S + '/><circle cx="30" cy="46" r="3.5" fill="' + INK + '"/><path d="M48 36c6 8 6 20 0 28" fill="none" ' + S + '/>'; },
    ball: function (f) { return '<circle cx="50" cy="50" r="34" fill="' + (f || C.peach) + '" ' + S + '/><path d="M16 50h68M50 16c-15 12-15 56 0 68M50 16c15 12 15 56 0 68" fill="none" ' + S + '/>'; },
    bus: function (f) { return '<rect x="10" y="26" width="80" height="46" rx="9" fill="' + (f || C.butter) + '" ' + S + '/><rect x="18" y="34" width="15" height="14" rx="2" fill="#fff" ' + S + '/><rect x="42" y="34" width="15" height="14" rx="2" fill="#fff" ' + S + '/><rect x="66" y="34" width="15" height="14" rx="2" fill="#fff" ' + S + '/><circle cx="28" cy="76" r="8" fill="#fff" ' + S + '/><circle cx="72" cy="76" r="8" fill="#fff" ' + S + '/>'; },
    sun: function (f) { var r = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; r += '<path d="M' + (50 + 26 * Math.cos(a)).toFixed(1) + ' ' + (50 + 26 * Math.sin(a)).toFixed(1) + 'L' + (50 + 38 * Math.cos(a)).toFixed(1) + ' ' + (50 + 38 * Math.sin(a)).toFixed(1) + '" ' + S + '/>'; } return r + '<circle cx="50" cy="50" r="18" fill="' + (f || C.butter) + '" ' + S + '/>'; },
    cat: function (f) { return '<path d="M26 44l4-26 16 14h8l16-14 4 26" fill="' + (f || C.beige) + '" ' + S + '/><circle cx="50" cy="56" r="28" fill="' + (f || C.beige) + '" ' + S + '/><circle cx="40" cy="52" r="3.5" fill="' + INK + '"/><circle cx="60" cy="52" r="3.5" fill="' + INK + '"/><path d="M46 62l4 4 4-4M22 60h14M22 68l14-3M78 60H64M78 68l-14-3" fill="none" ' + S + '/>'; },
    bee: function (f) { return '<ellipse cx="38" cy="30" rx="13" ry="10" fill="#fff" ' + S + '/><ellipse cx="62" cy="30" rx="13" ry="10" fill="#fff" ' + S + '/><ellipse cx="50" cy="56" rx="30" ry="21" fill="' + (f || C.butter) + '" ' + S + '/><path d="M42 36v40M58 36v40" ' + S + '/><circle cx="26" cy="52" r="3" fill="' + INK + '"/>'; },
    apple: function (f) { return '<path d="M50 32c-22-12-40 6-34 32 5 22 22 30 34 24 12 6 29-2 34-24 6-26-12-44-34-32z" fill="' + (f || C.rose) + '" ' + S + '/><path d="M50 32c0-9 3-15 9-18" fill="none" ' + S + '/><path d="M54 22c8-8 18-6 20-4-4 8-12 10-20 4z" fill="' + C.pista + '" ' + S + '/>'; },
    carrot: function (f) { return '<path d="M30 34c8-8 22-8 30 0L46 90z" fill="' + (f || C.peach) + '" ' + S + '/><path d="M38 48h10M36 60h8M42 72h6" ' + S + '/><path d="M45 28c-6-10-4-18 0-20M45 28c2-12 10-16 16-14M45 28c-8-6-18-4-20 0" fill="none" ' + S + '/>'; },
    rabbit: function (f) { return '<ellipse cx="38" cy="26" rx="8" ry="22" fill="#fff" ' + S + '/><ellipse cx="62" cy="26" rx="8" ry="22" fill="#fff" ' + S + '/><circle cx="50" cy="62" r="26" fill="' + (f || '#fff') + '" ' + S + '/><circle cx="41" cy="58" r="3.5" fill="' + INK + '"/><circle cx="59" cy="58" r="3.5" fill="' + INK + '"/><path d="M46 68l4 3 4-3" fill="none" ' + S + '/>'; },
    house: function (f) { return '<path d="M14 50L50 18l36 32v40H14z" fill="' + (f || C.sand) + '" ' + S + '/><rect x="42" y="62" width="16" height="28" fill="' + C.beige + '" ' + S + '/><rect x="22" y="56" width="13" height="13" fill="#fff" ' + S + '/><rect x="65" y="56" width="13" height="13" fill="#fff" ' + S + '/>'; },
    flower: function (f) { var p = ''; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; p += '<circle cx="' + (50 + 20 * Math.cos(a)).toFixed(1) + '" cy="' + (40 + 20 * Math.sin(a)).toFixed(1) + '" r="13" fill="' + (f || C.rose) + '" ' + S + '/>'; } return '<path d="M50 56v38M50 78c-8-10-20-10-24-6 6 8 16 10 24 6z" fill="' + C.pista + '" ' + S + '/>' + p + '<circle cx="50" cy="40" r="10" fill="' + C.butter + '" ' + S + '/>'; },
    heart: function (f) { return '<path d="M50 84C20 64 10 48 16 34c6-14 26-16 34-2 8-14 28-12 34 2 6 14-4 30-34 50z" fill="' + (f || C.rose) + '" ' + S + '/>'; },
    star: function (f) { return '<path d="' + starPath(50, 52, 38, 16, 5) + '" fill="' + (f || C.butter) + '" ' + S + '/>'; },
    hat: function (f) { return '<ellipse cx="50" cy="74" rx="40" ry="10" fill="' + (f || C.beige) + '" ' + S + '/><path d="M28 72V36c0-8 44-8 44 0v36" fill="' + (f || C.beige) + '" ' + S + '/><path d="M28 60h44" ' + S + '/>'; },
    kite: function (f) { return '<path d="M50 8l26 32-26 34-26-34z" fill="' + (f || C.lilac) + '" ' + S + '/><path d="M24 40h52M50 8v66" ' + S + '/><path d="M50 74c-6 6 6 10 0 16s4 8 2 10" fill="none" ' + S + '/>'; },
    pencil: function (f) { return '<path d="M20 80l8-22 40-40 14 14-40 40z" fill="' + (f || C.butter) + '" ' + S + '/><path d="M28 58l14 14M62 24l14 14" ' + S + '/><path d="M20 80l8-22 14 14z" fill="' + C.sand + '" ' + S + '/>'; },
    book: function (f) { return '<path d="M10 26c14-6 28-6 40 4 12-10 26-10 40-4v52c-14-6-28-6-40 4-12-10-26-10-40-4z" fill="' + (f || '#fff') + '" ' + S + '/><path d="M50 30v52M20 40c8-2 16-2 22 2M20 52c8-2 16-2 22 2M58 42c6-4 14-4 22-2M58 54c6-4 14-4 22-2" fill="none" ' + S + '/>'; },
    glass: function (f) { return '<circle cx="42" cy="42" r="26" fill="' + (f || C.mist) + '" ' + S + '/><circle cx="42" cy="42" r="18" fill="#fff" ' + S + '/><path d="M62 62l24 24" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/>'; },
    leaf: function (f) { return '<path d="M16 84C16 40 44 16 86 14c0 44-26 70-70 70z" fill="' + (f || C.pista) + '" ' + S + '/><path d="M16 84L66 34" ' + S + '/>'; },
    puzzle: function (f) { return '<path d="M18 22h22c-4-14 24-14 20 0h22v22c14-4 14 24 0 20v22H60c4 14-24 14-20 0H18V64c-14 4-14-24 0-20z" fill="' + (f || C.pista) + '" ' + S + '/>'; },
    crayon: function (f) { return '<path d="M24 86l-4-10 46-56 14 12-46 56z" fill="' + (f || C.peach) + '" ' + S + '/><path d="M66 20l6-8 14 12-6 8" fill="' + C.sand + '" ' + S + '/><path d="M32 64l14 12M44 50l14 12" ' + S + '/>'; },
    scissors: function () { return '<circle cx="26" cy="70" r="12" fill="#fff" ' + S + '/><circle cx="26" cy="34" r="12" fill="#fff" ' + S + '/><path d="M36 64L88 28M36 40l52 36" ' + S + '/>'; },
    owl: function (f) { return '<path d="M22 40c0-26 56-26 56 0v28c0 22-56 22-56 0z" fill="' + (f || C.beige) + '" ' + S + '/><path d="M22 30l8 8M78 30l-8 8" ' + S + '/><circle cx="38" cy="46" r="11" fill="#fff" ' + S + '/><circle cx="62" cy="46" r="11" fill="#fff" ' + S + '/><circle cx="38" cy="46" r="4" fill="' + INK + '"/><circle cx="62" cy="46" r="4" fill="' + INK + '"/><path d="M46 58l4 6 4-6z" fill="' + C.butter + '" ' + S + '/><path d="M36 74c4 3 8 3 12 0M52 74c4 3 8 3 12 0" fill="none" ' + S + '/>'; }
  };
  function ico(name, x, y, size, fill) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (size / 100) + ')">' + ICON[name](fill) + '</g>';
  }
  function starPath(cx, cy, R, r, n) {
    var d = '';
    for (var i = 0; i < n * 2; i++) {
      var a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  // 모양: 모양 자체로 구분 (색은 보조)
  function shape(t, x, y, r, fill) {
    var st = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"';
    if (t === 'circle') return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || C.mist) + '" ' + st + '/>';
    if (t === 'square') return '<rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" rx="3" fill="' + (fill || C.butter) + '" ' + st + '/>';
    if (t === 'tri') return '<path d="M' + x + ' ' + (y - r * 1.1) + 'L' + (x + r * 1.1) + ' ' + (y + r * .85) + 'H' + (x - r * 1.1) + 'Z" fill="' + (fill || C.pista) + '" ' + st + '/>';
    if (t === 'star') return '<path d="' + starPath(x, y, r * 1.15, r * .5, 5) + '" fill="' + (fill || C.peach) + '" ' + st + '/>';
    if (t === 'diamond') return '<path d="M' + x + ' ' + (y - r * 1.15) + 'L' + (x + r) + ' ' + y + 'L' + x + ' ' + (y + r * 1.15) + 'L' + (x - r) + ' ' + y + 'Z" fill="' + (fill || C.lilac) + '" ' + st + '/>';
    return '';
  }
  function box(x, y, w, h, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r == null ? 10 : o.r) + '" fill="' + (o.f || '#fff') + '" stroke="' + (o.s || INK) + '" stroke-width="' + (o.sw || 2.5) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>'; }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + INK + '"/>'; }

  /* ---------- 페이지 틀 (A4 비율 600×848) ---------- */
  function page(book, cat, n, unit, title, guide, body) {
    return '<svg class="pg" viewBox="0 0 600 848" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(book.title + ' 미리보기 ' + n + '쪽') + '">' +
      '<rect width="600" height="848" fill="#FFFEFB"/>' +
      '<rect x="0" y="0" width="600" height="8" fill="' + cat.tone + '"/>' +
      txt(40, 52, 'Kinderly', { f: LATIN, s: 15, st: 'italic', c: '#7C8578' }) +
      txt(560, 52, unit, { s: 13, a: 'end', c: '#7C8578' }) +
      '<line x1="40" y1="66" x2="560" y2="66" stroke="#E4DCCD" stroke-width="1.5"/>' +
      txt(40, 116, title, { f: SERIF, s: 30, w: 700 }) +
      txt(40, 148, guide, { s: 15, c: '#5D665F' }) +
      txt(560, 116, '이름', { s: 13, a: 'end', c: '#7C8578', extra: ' dx="-118"' }) +
      '<line x1="452" y1="120" x2="560" y2="120" stroke="#B9B1A2" stroke-width="1.5"/>' +
      body +
      '<circle cx="300" cy="806" r="17" fill="none" stroke="#D6CDBD" stroke-width="1.5"/>' +
      txt(300, 811, String(n), { s: 14, a: 'middle', c: '#7C8578' }) +
    '</svg>';
  }

  /* ---------- 카테고리별 미리보기 페이지 ---------- */
  var PAGES = {
    math: [
      function () {
        var rows = [['circle', 3], ['tri', 5], ['square', 4], ['star', 7]], b = '';
        rows.forEach(function (r, i) {
          var y = 230 + i * 135;
          b += box(40, y - 55, 520, 110, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 18 });
          for (var k = 0; k < r[1]; k++) b += shape(r[0], 92 + (k % 7) * 50, y, 17);
          b += box(468, y - 32, 64, 64, { r: 12 }) + txt(500, y + 50, '개', { s: 13, a: 'middle', c: '#7C8578' });
        });
        b += box(40, 720, 520, 46, { f: C.sand, s: 'none', r: 23 }) + txt(300, 749, '같은 모양끼리 세어 네모 칸에 수를 써요.', { s: 15, a: 'middle' });
        return ['1. 하나씩 세기', '몇 개일까요?', '모양을 하나씩 짚으며 세고, 알맞은 수를 쓰세요.', b];
      },
      function () {
        var seqs = [['circle', 'square', 'circle', 'square', 'circle'], ['tri', 'tri', 'star', 'tri', 'tri'], ['square', 'circle', 'circle', 'square', 'circle'], ['diamond', 'star', 'circle', 'diamond', 'star']];
        var b = '';
        seqs.forEach(function (s, i) {
          var y = 222 + i * 128;
          b += txt(44, y + 6, (i + 1) + '.', { s: 18, w: 700 });
          s.forEach(function (t, k) { b += shape(t, 104 + k * 70, y, 22); });
          b += box(452, y - 30, 60, 60, { dash: '7 6', r: 12 }) + txt(482, y + 9, '?', { f: SERIF, s: 28, a: 'middle', c: '#9A9F96' });
        });
        b += txt(40, 728, '보기', { s: 14, w: 700, c: '#5D665F' });
        ['circle', 'square', 'tri', 'star', 'diamond'].forEach(function (t, k) { b += shape(t, 120 + k * 90, 724, 18); });
        return ['3. 다음에 올 모양', '규칙을 찾아요', '모양이 놓인 규칙을 찾아 ? 자리에 올 모양을 그리세요.', b];
      }
    ],
    hangul: [
      function () {
        var L = ['ㄱ', 'ㄴ', 'ㄷ'], words = [['고양이', 'cat'], ['나무', 'tree'], ['달', 'moon']], b = '';
        L.forEach(function (ch, i) {
          var y = 190 + i * 170;
          b += ico(words[i][1], 44, y + 18, 70) + txt(79, y + 112, words[i][0], { s: 15, a: 'middle', w: 500 });
          for (var k = 0; k < 4; k++) {
            var x = 140 + k * 104;
            b += box(x, y, 92, 120, { s: '#CFC6B5', sw: 1.5, r: 6 }) + '<path d="M' + (x + 46) + ' ' + y + 'v120M' + x + ' ' + (y + 60) + 'h92" stroke="#E7E0D2" stroke-width="1.2" stroke-dasharray="4 5"/>';
            b += '<text x="' + (x + 46) + '" y="' + (y + 92) + '" font-family="' + SERIF + '" font-size="86" text-anchor="middle" ' +
              (k === 0 ? 'fill="' + INK + '"' : k === 1 ? 'fill="none" stroke="#8E968C" stroke-width="2" stroke-dasharray="5 5"' : 'fill="none" stroke="#C4BCAE" stroke-width="1.6" stroke-dasharray="3 6"') + '>' + ch + '</text>';
          }
        });
        return ['기본 자음 따라 쓰기', 'ㄱ ㄴ ㄷ 따라 쓰기', '첫 칸을 보고, 점선을 따라 획순대로 써 보세요.', b];
      },
      function () {
        var pics = ['tree', 'fish', 'apple'], words = ['사과', '나무', '물고기'], b = '';
        pics.forEach(function (p, i) {
          var y = 210 + i * 170;
          b += box(70, y - 10, 140, 130, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 }) + ico(p, 95, y + 5, 90) + dot(236, y + 55);
          b += dot(366, y + 55) + box(388, y + 20, 150, 70, { r: 35 }) + txt(463, y + 66, words[i], { f: SERIF, s: 28, a: 'middle', w: 700 });
        });
        b += box(40, 720, 520, 46, { f: C.sand, s: 'none', r: 23 }) + txt(300, 749, '낱말을 소리 내어 읽은 뒤, 점과 점을 선으로 이어요.', { s: 15, a: 'middle' });
        return ['그림과 낱말 잇기', '그림에 맞는 낱말', '그림을 보고 알맞은 낱말과 선으로 이으세요.', b];
      }
    ],
    phonics: [
      function () {
        var pics = [['ball', 'ball'], ['sun', 'sun'], ['bus', 'bus'], ['fish', 'fish'], ['bee', 'bee'], ['cat', 'cat']], b = '';
        b += box(40, 176, 160, 160, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 24 }) + txt(120, 286, 'Bb', { f: LATIN, s: 84, a: 'middle', w: 600 });
        b += txt(224, 236, '/b/ 소리로 시작해요', { s: 20, w: 700 }) + txt(224, 270, '소리 내어 읽고, b로 시작하는', { s: 15, c: '#5D665F' }) + txt(224, 296, '그림에 동그라미 하세요.', { s: 15, c: '#5D665F' });
        pics.forEach(function (p, i) {
          var x = 40 + (i % 3) * 178, y = 370 + Math.floor(i / 3) * 190;
          b += box(x, y, 164, 170, { r: 20 }) + ico(p[0], x + 37, y + 18, 90) + txt(x + 82, y + 150, p[1], { f: LATIN, s: 20, a: 'middle' });
        });
        return ['Aa ~ Ff 소리', 'Bb 소리 찾기', '같은 첫소리를 가진 그림을 모두 찾아보세요.', b];
      },
      function () {
        var w = [['cat', 'c', 'a', 't'], ['hat', 'h', 'a', 't'], ['sun', 's', 'u', 'n'], ['bus', 'b', 'u', 's']], b = '';
        w.forEach(function (r, i) {
          var y = 190 + i * 136;
          b += ico(r[0], 44, y + 6, 90);
          for (var k = 0; k < 3; k++) {
            b += box(160 + k * 76, y + 18, 64, 64, { r: 12, f: k === 1 ? C.sand : '#fff' }) + txt(192 + k * 76, y + 62, r[k + 1], { f: LATIN, s: 32, a: 'middle' });
            if (k < 2) b += txt(230 + k * 76, y + 58, '+', { s: 18, a: 'middle', c: '#9A9F96' });
          }
          b += '<path d="M396 ' + (y + 50) + 'h26l-8-7m8 7-8 7" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
          b += '<line x1="440" y1="' + (y + 72) + '" x2="556" y2="' + (y + 72) + '" stroke="#B9B1A2" stroke-width="2"/>';
          b += txt(498, y + 64, r[0], { f: LATIN, s: 28, a: 'middle', c: '#C4BCAE' });
        });
        return ['소리 상자로 블렌딩', '소리를 합쳐 읽어요', '세 소리를 차례로 읽고 합쳐서 단어를 쓰세요.', b];
      }
    ],
    abc: [
      function () {
        var rows = ['A', 'a', 'B', 'b'], b = '';
        rows.forEach(function (ch, i) {
          var y = 200 + i * 140, base = y + 80;
          b += '<line x1="40" y1="' + y + '" x2="560" y2="' + y + '" stroke="#CFC6B5" stroke-width="1.5"/>' +
            '<line x1="40" y1="' + (y + 40) + '" x2="560" y2="' + (y + 40) + '" stroke="#CFC6B5" stroke-width="1.2" stroke-dasharray="5 6"/>' +
            '<line x1="40" y1="' + base + '" x2="560" y2="' + base + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<line x1="40" y1="' + (base + 30) + '" x2="560" y2="' + (base + 30) + '" stroke="#CFC6B5" stroke-width="1.5"/>';
          var size = ch === ch.toUpperCase() ? 104 : 104;
          for (var k = 0; k < 6; k++) {
            b += '<text x="' + (76 + k * 86) + '" y="' + base + '" font-family="' + KR + '" font-size="' + size + '" font-weight="300" text-anchor="middle" ' +
              (k === 0 ? 'fill="' + INK + '"' : k < 3 ? 'fill="none" stroke="#8E968C" stroke-width="1.8" stroke-dasharray="5 5"' : 'fill="none" stroke="none"') + '>' + ch + '</text>';
          }
          b += '<circle cx="' + (ch === 'A' ? 76 : ch === 'B' ? 52 : ch === 'a' ? 96 : 52) + '" cy="' + (ch === 'A' ? y + 6 : ch === 'B' ? y + 6 : ch === 'a' ? y + 46 : y + 6) + '" r="6" fill="' + INK + '"/>';
        });
        return ['직선으로 쓰는 글자', 'Aa Bb 바르게 쓰기', '● 시작점에서 출발해 점선을 따라 쓰고, 빈칸에 혼자 써 보세요.', b];
      },
      function () {
        var w = [['apple', 'apple'], ['cat', 'cat'], ['fish', 'fish']], b = '';
        w.forEach(function (r, i) {
          var y = 190 + i * 180;
          b += box(40, y, 130, 140, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 }) + ico(r[0], 60, y + 18, 90);
          var base = y + 92;
          b += '<line x1="196" y1="' + (base - 62) + '" x2="560" y2="' + (base - 62) + '" stroke="#CFC6B5" stroke-width="1.3"/><line x1="196" y1="' + (base - 31) + '" x2="560" y2="' + (base - 31) + '" stroke="#CFC6B5" stroke-width="1.1" stroke-dasharray="5 6"/><line x1="196" y1="' + base + '" x2="560" y2="' + base + '" stroke="' + INK + '" stroke-width="2"/><line x1="196" y1="' + (base + 24) + '" x2="560" y2="' + (base + 24) + '" stroke="#CFC6B5" stroke-width="1.3"/>';
          b += txt(206, base, r[1], { f: KR, s: 64, w: 300 }) + '<text x="388" y="' + base + '" font-family="' + KR + '" font-size="64" font-weight="300" fill="none" stroke="#8E968C" stroke-width="1.6" stroke-dasharray="5 5">' + r[1] + '</text>';
        });
        b += box(40, 730, 520, 46, { f: C.sand, s: 'none', r: 23 }) + txt(300, 759, '그림 이름을 소리 내어 말하고, 단어를 따라 써요.', { s: 15, a: 'middle' });
        return ['동물·음식 단어', '단어 따라 쓰기', '그림을 보고 단어를 따라 쓴 뒤, 한 번 더 써 보세요.', b];
      }
    ],
    creative: [
      function () {
        var b = '';
        b += box(40, 176, 250, 300, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 24 }) + box(310, 176, 250, 300, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 24 });
        b += '<line x1="165" y1="196" x2="165" y2="456" stroke="#9A9F96" stroke-width="2" stroke-dasharray="6 6"/><line x1="435" y1="196" x2="435" y2="456" stroke="#9A9F96" stroke-width="2" stroke-dasharray="6 6"/>';
        b += '<path d="M165 250c-30-40-100-30-95 20 4 40 60 50 95 40M165 316c-30 10-80 20-80 60 0 40 60 40 80 0" fill="' + C.lilac + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><circle cx="118" cy="280" r="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M165 236c-6-20-18-30-30-34" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
        b += '<path d="M435 230L345 300h90M360 300v120h75" fill="' + C.sand + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><rect x="380" y="330" width="34" height="34" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
        b += txt(165, 506, '나비', { s: 16, a: 'middle', w: 500 }) + txt(435, 506, '집', { s: 16, a: 'middle', w: 500 });
        b += box(40, 540, 520, 220, { r: 24, s: '#CFC6B5', dash: '8 7' }) + txt(64, 578, '내가 완성한 그림에 이름을 붙여 주세요.', { s: 15, c: '#5D665F' });
        for (var i = 0; i < 3; i++) b += '<line x1="64" y1="' + (630 + i * 42) + '" x2="536" y2="' + (630 + i * 42) + '" stroke="#D6CDBD" stroke-width="1.5"/>';
        return ['나머지 반쪽 그리기', '반쪽을 그려 완성해요', '점선을 기준으로 반대쪽을 똑같이 그려 보세요.', b];
      },
      function () {
        var b = '';
        for (var i = 0; i < 6; i++) {
          var x = 130 + (i % 3) * 170, y = 270 + Math.floor(i / 3) * 230;
          b += '<circle cx="' + x + '" cy="' + y + '" r="62" fill="' + (i === 0 ? C.butter : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>';
          if (i === 0) {
            for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; b += '<path d="M' + (x + 72 * Math.cos(a)).toFixed(1) + ' ' + (y + 72 * Math.sin(a)).toFixed(1) + 'L' + (x + 92 * Math.cos(a)).toFixed(1) + ' ' + (y + 92 * Math.sin(a)).toFixed(1) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
            b += '<circle cx="' + (x - 20) + '" cy="' + (y - 10) + '" r="6" fill="' + INK + '"/><circle cx="' + (x + 20) + '" cy="' + (y - 10) + '" r="6" fill="' + INK + '"/><path d="M' + (x - 24) + ' ' + (y + 16) + 'c12 16 36 16 48 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
          }
          b += '<line x1="' + (x - 60) + '" y1="' + (y + 104) + '" x2="' + (x + 60) + '" y2="' + (y + 104) + '" stroke="#D6CDBD" stroke-width="1.5"/>';
        }
        b += txt(130, 368, '해님', { s: 15, a: 'middle', c: '#5D665F' });
        return ['모양에서 시작하는 그림', '동그라미로 그려요', '동그라미에 선을 더해 무엇이든 그리고, 이름을 쓰세요.', b];
      }
    ],
    maze: [
      function (book) {
        var W = 10, H = 11, cs = 48, ox = 60, oy = 190, R = rng(hash(book.id)), b = '';
        var vis = [], walls = [];
        for (var y = 0; y < H; y++) { vis.push([]); walls.push([]); for (var x = 0; x < W; x++) { vis[y].push(false); walls[y].push({ n: 1, e: 1, s: 1, w: 1 }); } }
        var st = [[0, 0]]; vis[0][0] = true;
        while (st.length) {
          var cur = st[st.length - 1], cx = cur[0], cy = cur[1], opts = [];
          [[0, -1, 'n', 's'], [1, 0, 'e', 'w'], [0, 1, 's', 'n'], [-1, 0, 'w', 'e']].forEach(function (d) {
            var nx = cx + d[0], ny = cy + d[1];
            if (nx >= 0 && ny >= 0 && nx < W && ny < H && !vis[ny][nx]) opts.push([nx, ny, d[2], d[3]]);
          });
          if (!opts.length) { st.pop(); continue; }
          var o = opts[Math.floor(R() * opts.length)];
          walls[cy][cx][o[2]] = 0; walls[o[1]][o[0]][o[3]] = 0; vis[o[1]][o[0]] = true; st.push([o[0], o[1]]);
        }
        walls[0][0].w = 0; walls[H - 1][W - 1].e = 0;
        var d = '';
        for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
          var X = ox + x * cs, Y = oy + y * cs, c = walls[y][x];
          if (c.n) d += 'M' + X + ' ' + Y + 'h' + cs;
          if (c.w) d += 'M' + X + ' ' + Y + 'v' + cs;
          if (y === H - 1 && c.s) d += 'M' + X + ' ' + (Y + cs) + 'h' + cs;
          if (x === W - 1 && c.e) d += 'M' + (X + cs) + ' ' + Y + 'v' + cs;
        }
        b += box(ox - 14, oy - 14, W * cs + 28, H * cs + 28, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 18 });
        b += '<path d="' + d + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" fill="none"/>';
        b += ico('rabbit', 4, oy - 6, 56) + ico('carrot', ox + W * cs + 6, oy + (H - 1) * cs - 4, 52);
        b += txt(32, oy + 66, '출발', { s: 13, a: 'middle', w: 700 }) + txt(ox + W * cs + 30, oy + H * cs + 22, '도착', { s: 13, a: 'middle', w: 700 });
        return ['네모 칸 미로', '토끼의 당근 찾기', '벽을 넘지 않고 출발에서 도착까지 선을 그어 보세요.', b];
      },
      function (book) {
        var R = rng(hash(book.id + 'h')), b = '';
        b += box(40, 176, 520, 470, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 24 });
        b += '<path d="M40 520c80-60 160-70 260-30s180 20 260-40v196a24 24 0 0 1-24 24H64a24 24 0 0 1-24-24z" fill="' + C.pista + '" stroke="' + INK + '" stroke-width="3"/>';
        b += ico('house', 300, 330, 170) + ico('tree', 70, 330, 170) + ico('tree', 190, 380, 120, C.pista2) + ico('sun', 450, 196, 90);
        b += '<path d="M110 250c20-14 40-14 60 0M380 280c16-10 32-10 48 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
        var spots = [[96, 300], [505, 330], [250, 560], [140, 470], [470, 590], [370, 470], [215, 250], [520, 470], [80, 600]];
        var kinds = ['star', 'star', 'star', 'heart', 'heart', 'moon', 'moon', 'star', 'heart'];
        spots.forEach(function (p, i) {
          var k = kinds[i], s = 26 + Math.floor(R() * 6);
          b += '<g transform="translate(' + (p[0] - s / 2) + ' ' + (p[1] - s / 2) + ') scale(' + (s / 100) + ')"><path d="' +
            (k === 'star' ? starPath(50, 52, 44, 19, 5) : k === 'heart' ? 'M50 86C18 64 8 48 14 32c6-14 28-16 36-2 8-14 30-12 36 2 6 16-4 32-36 54z' : 'M62 12a40 40 0 1 0 26 66A32 32 0 1 1 62 12z') +
            '" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/></g>';
        });
        b += txt(40, 694, '찾아야 할 모양', { s: 15, w: 700 });
        [['star', 4], ['heart', 3], ['moon', 2]].forEach(function (q, i) {
          var x = 60 + i * 170;
          b += box(x - 20, 712, 150, 56, { r: 28 }) + '<g transform="translate(' + (x - 4) + ' 724) scale(.32)"><path d="' + (q[0] === 'star' ? starPath(50, 52, 44, 19, 5) : q[0] === 'heart' ? 'M50 86C18 64 8 48 14 32c6-14 28-16 36-2 8-14 30-12 36 2 6 16-4 32-36 54z' : 'M62 12a40 40 0 1 0 26 66A32 32 0 1 1 62 12z') + '" fill="none" stroke="' + INK + '" stroke-width="7"/></g>' + txt(x + 60, 748, '× ' + q[1], { s: 17, w: 500 });
        });
        return ['우리 동네', '숨은 모양 찾기', '그림 속에 숨어 있는 모양을 찾아 ○ 하세요.', b];
      }
    ],
    coloring: [
      function () {
        var b = '';
        b += box(40, 176, 520, 590, { f: '#FFFEFB', s: '#E3DACB', sw: 1.5, r: 24 });
        b += '<path d="M60 600c120-30 360-30 480 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
        b += '<path d="M150 588c60-14 240-14 300 0" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/>';
        b += ico('owl', 160, 230, 280, C.beige);
        b += ico('leaf', 90, 520, 90, C.pista) + ico('leaf', 430, 500, 100, '#fff') + ico('flower', 410, 620, 110, '#fff') + ico('flower', 80, 620, 110, C.rose);
        b += ico('moon', 450, 200, 80, '#fff') + '<path d="' + starPath(100, 240, 16, 7, 5) + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="' + starPath(150, 200, 11, 5, 5) + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
        return ['숲속 동물', '밤 숲의 부엉이', '굵은 선 안쪽을 내가 고른 색으로 칠해 보세요.', b];
      },
      function () {
        var b = '', cx = 300, cy = 450, i;
        b += '<circle cx="' + cx + '" cy="' + cy + '" r="250" fill="#FFFEFB" stroke="' + INK + '" stroke-width="3"/>';
        for (i = 0; i < 12; i++) { var a = i * 30; b += '<path d="M300 450c-30-60-30-140 0-196 30 56 30 136 0 196z" transform="rotate(' + a + ' 300 450)" fill="' + (i % 3 === 0 ? C.mist : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
        for (i = 0; i < 12; i++) { b += '<circle cx="300" cy="216" r="14" transform="rotate(' + (i * 30 + 15) + ' 300 450)" fill="' + (i % 2 ? C.butter : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
        b += '<circle cx="300" cy="450" r="70" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
        for (i = 0; i < 8; i++) b += '<path d="M300 450l0-70" transform="rotate(' + (i * 45) + ' 300 450)" stroke="' + INK + '" stroke-width="2.5"/>';
        b += '<circle cx="300" cy="450" r="22" fill="' + C.rose + '" stroke="' + INK + '" stroke-width="3"/>';
        return ['꽃 만다라', '대칭 꽃 무늬', '같은 자리에 있는 조각을 같은 색으로 칠하면 대칭이 됩니다.', b];
      }
    ],
    literacy: [
      function () {
        var lines = ['토요일 아침, 지우는 동생과 함께 동네 도서관에', '갔습니다. 도서관 입구에는 "조용히 해 주세요"라는', '안내문이 붙어 있었습니다. 지우는 공룡 책을 두 권', '골랐고, 동생은 그림이 많은 동물 책을 골랐습니다.', '책을 빌린 두 사람은 집에 돌아와 나란히 앉아', '책을 읽었습니다.'];
        var b = box(40, 176, 520, 250, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 }) + txt(64, 214, '도서관에 간 날', { f: SERIF, s: 20, w: 700 });
        lines.forEach(function (l, i) { b += txt(64, 252 + i * 28, l, { s: 15.5 }); });
        var qs = [['1. 지우는 누구와 도서관에 갔나요?', null], ['2. 도서관 입구에 붙어 있던 안내문의 내용은?', null], ['3. 지우가 고른 책은 무엇인가요?', ['① 동물 책', '② 공룡 책', '③ 그림책']]];
        var y = 470;
        qs.forEach(function (q) {
          b += txt(44, y, q[0], { s: 16, w: 500 });
          if (q[1]) { q[1].forEach(function (o, k) { b += txt(64 + k * 150, y + 40, o, { s: 15 }); }); y += 88; }
          else { b += '<line x1="64" y1="' + (y + 40) + '" x2="556" y2="' + (y + 40) + '" stroke="#C9C0B0" stroke-width="1.5"/>'; y += 86; }
        });
        return ['짧은 글 요약하기', '읽고 답해요', '글을 소리 내어 읽고, 물음에 답하세요.', b];
      },
      function () {
        var pairs = [['크다', '작다'], ['밝다', '어둡다'], ['빠르다', '느리다']], b = '';
        b += txt(44, 200, '1. 뜻이 반대인 낱말끼리 이으세요.', { s: 17, w: 500 });
        var right = ['느리다', '작다', '어둡다'];
        pairs.forEach(function (p, i) {
          var y = 240 + i * 64;
          b += box(70, y, 130, 46, { r: 23 }) + txt(135, y + 30, p[0], { s: 17, a: 'middle' }) + dot(222, y + 23);
          b += dot(376, y + 23) + box(398, y, 130, 46, { r: 23 }) + txt(463, y + 30, right[i], { s: 17, a: 'middle' });
        });
        b += txt(44, 470, '2. 빈칸에 알맞은 낱말을 골라 쓰세요.', { s: 17, w: 500 });
        b += box(64, 492, 470, 50, { f: C.sand, s: 'none', r: 25 }) + txt(300, 524, '보기 :  씩씩하게   ·   조심스럽게   ·   반갑게', { s: 15, a: 'middle' });
        var ss = ['친구를 만나 (　　　　　　　) 인사했어요.', '유리컵을 (　　　　　　　) 옮겼어요.', '넘어졌지만 (　　　　　　　) 일어났어요.'];
        ss.forEach(function (s, i) { b += txt(64, 590 + i * 52, s, { s: 16 }); });
        return ['뜻이 비슷한 말, 반대인 말', '낱말의 뜻 알기', '낱말의 뜻을 생각하며 문제를 풀어 보세요.', b];
      }
    ],
    detective: [
      function () {
        function person(x, y, f, label) {
          var p = '<circle cx="' + x + '" cy="' + (y + 40) + '" r="26" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
            '<path d="M' + (x - 38) + ' ' + (y + 140) + 'c0-46 76-46 76 0z" fill="' + (f.stripe ? 'url(#stripe)' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' +
            '<circle cx="' + (x - 9) + '" cy="' + (y + 38) + '" r="3" fill="' + INK + '"/><circle cx="' + (x + 9) + '" cy="' + (y + 38) + '" r="3" fill="' + INK + '"/>';
          if (f.hat) p += '<path d="M' + (x - 34) + ' ' + (y + 22) + 'h68M' + (x - 20) + ' ' + (y + 22) + 'v-22h40v22" fill="' + C.beige + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
          if (f.glasses) p += '<circle cx="' + (x - 10) + '" cy="' + (y + 38) + '" r="9" fill="none" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + (x + 10) + '" cy="' + (y + 38) + '" r="9" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
          if (f.bag) p += '<rect x="' + (x + 30) + '" y="' + (y + 104) + '" width="26" height="30" rx="4" fill="' + C.butter + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x + 36) + ' ' + (y + 104) + 'c0-10 14-10 14 0" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
          return p + txt(x, y + 172, label, { s: 15, a: 'middle', w: 700 });
        }
        var b = '<defs><pattern id="stripe" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><rect width="4" height="10" fill="' + C.mist + '" stroke="none"/><line x1="0" y1="0" x2="0" y2="10" stroke="' + INK + '" stroke-width="1.6"/></pattern></defs>';
        b += box(40, 176, 520, 240, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 });
        var fs = [{ hat: 1, glasses: 1 }, { glasses: 1, bag: 1 }, { hat: 1, stripe: 1, bag: 1 }, { glasses: 1, stripe: 1, bag: 1 }];
        ['가', '나', '다', '라'].forEach(function (l, i) { b += person(110 + i * 127, 196, fs[i], l); });
        var clues = ['단서 1  범인은 안경을 썼어요.', '단서 2  범인은 가방을 들고 있어요.', '단서 3  범인은 모자를 쓰지 않았어요.', '단서 4  범인의 옷에는 줄무늬가 있어요.'];
        clues.forEach(function (c, i) { b += box(40, 444 + i * 62, 520, 50, { r: 14, f: i % 2 ? '#fff' : C.sand, s: '#E3DACB', sw: 1.2 }) + txt(62, 476 + i * 62, c, { s: 16 }); });
        b += txt(44, 730, '범인은 누구일까요?', { s: 17, w: 700 }) + box(240, 700, 120, 50, { r: 12 });
        return ['특징으로 사람 찾기', '사라진 케이크의 범인', '단서를 하나씩 읽으며 해당하지 않는 사람을 지워 보세요.', b];
      },
      function () {
        var kids = ['민지', '서준', '하윤'], pets = ['dog', 'cat', 'rabbit'], petKo = ['강아지', '고양이', '토끼'], b = '';
        var ox = 170, oy = 260, cs = 110;
        b += box(ox - 130, oy - 90, 130 + cs * 3 + 10, 90 + cs * 3 + 10, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 });
        pets.forEach(function (p, i) {
          var x = ox + i * cs + cs / 2;
          b += (p === 'dog' ? '<g transform="translate(' + (x - 26) + ' ' + (oy - 80) + ') scale(.52)"><path d="M22 30c-10 0-14 30-4 36l10-6M78 30c10 0 14 30 4 36l-10-6" fill="' + C.beige + '" ' + S + '/><circle cx="50" cy="52" r="28" fill="#fff" ' + S + '/><circle cx="40" cy="48" r="3.5" fill="' + INK + '"/><circle cx="60" cy="48" r="3.5" fill="' + INK + '"/><ellipse cx="50" cy="62" rx="7" ry="5" fill="' + INK + '"/></g>' : ico(p, x - 26, oy - 80, 52)) +
            txt(x, oy - 12, petKo[i], { s: 14, a: 'middle', w: 500 });
        });
        kids.forEach(function (k, j) { b += txt(ox - 64, oy + j * cs + cs / 2 + 6, k, { s: 17, a: 'middle', w: 700 }); });
        for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) b += '<rect x="' + (ox + c * cs) + '" y="' + (oy + r * cs) + '" width="' + cs + '" height="' + cs + '" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
        b += txt(ox + cs / 2, oy + cs / 2 + 12, '✕', { s: 32, a: 'middle', c: '#8E968C' });
        var cl = ['1. 민지는 강아지를 키우지 않아요.', '2. 하윤이는 토끼를 키우지 않아요.', '3. 서준이는 고양이를 키워요.'];
        cl.forEach(function (c, i) { b += txt(44, 640 + i * 38, c, { s: 16 }); });
        return ['3×3 논리 표', '누가 어떤 동물을 키울까?', '단서를 읽고 맞으면 ○, 아니면 ✕를 표에 쓰세요.', b];
      }
    ],
    emotion: [
      function () {
        function face(x, y, k) {
          var f = '<circle cx="' + x + '" cy="' + y + '" r="56" fill="' + C.sand + '" stroke="' + INK + '" stroke-width="3"/>';
          var e = '<circle cx="' + (x - 18) + '" cy="' + (y - 8) + '" r="5" fill="' + INK + '"/><circle cx="' + (x + 18) + '" cy="' + (y - 8) + '" r="5" fill="' + INK + '"/>';
          var ln = 'fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"';
          if (k === 0) return f + e + '<path d="M' + (x - 22) + ' ' + (y + 16) + 'c10 16 34 16 44 0" ' + ln + '/>';
          if (k === 1) return f + e + '<path d="M' + (x - 20) + ' ' + (y + 28) + 'c10-14 30-14 40 0M' + (x - 30) + ' ' + (y - 24) + 'l14 6M' + (x + 30) + ' ' + (y - 24) + 'l-14 6" ' + ln + '/><path d="M' + (x + 22) + ' ' + y + 'c-4 8-4 12 0 14 4-2 4-6 0-14z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
          if (k === 2) return f + e + '<path d="M' + (x - 20) + ' ' + (y + 22) + 'h40M' + (x - 32) + ' ' + (y - 30) + 'l20 12M' + (x + 32) + ' ' + (y - 30) + 'l-20 12" ' + ln + '/>';
          return f + '<circle cx="' + (x - 18) + '" cy="' + (y - 8) + '" r="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x + 18) + '" cy="' + (y - 8) + '" r="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (y + 24) + '" rx="10" ry="13" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 30) + ' ' + (y - 30) + 'c6-6 14-6 20 0M' + (x + 10) + ' ' + (y - 30) + 'c6-6 14-6 20 0" ' + ln + '/>';
        }
        var b = '', words = ['놀라요', '기뻐요', '화나요', '슬퍼요'];
        for (var i = 0; i < 4; i++) {
          var y = 236 + i * 136;
          b += face(130, y, i) + dot(222, y) + dot(378, y) + box(400, y - 26, 140, 52, { r: 26 }) + txt(470, y + 8, words[i], { s: 18, a: 'middle', w: 500 });
        }
        b += box(40, 740, 520, 34, { f: C.sand, s: 'none', r: 17 }) + txt(300, 763, '함께 이야기해요 · 나는 언제 이런 표정을 지었나요?', { s: 14, a: 'middle' });
        return ['표정 읽기', '어떤 마음일까요?', '눈썹, 눈, 입 모양을 살펴보고 알맞은 마음과 이으세요.', b];
      },
      function () {
        var b = box(40, 176, 520, 230, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 });
        b += ico('ball', 90, 236, 110) + '<path d="M240 250c40-30 120-30 160 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="6 7"/>';
        b += txt(230, 316, '친구가 내 공을 말없이 가져갔어요.', { s: 17, w: 500 }) + txt(230, 350, '그때 나는 어떤 마음이 들까요?', { s: 15, c: '#5D665F' });
        b += txt(44, 452, '1. 내 표정을 그려 보세요.', { s: 16, w: 500 }) + '<circle cx="150" cy="560" r="80" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-dasharray="7 7"/>';
        b += txt(270, 452, '2. 친구에게 어떻게 말할까요?', { s: 16, w: 500 });
        b += '<path d="M280 480h260a16 16 0 0 1 16 16v110a16 16 0 0 1-16 16H340l-30 26v-26h-30a16 16 0 0 1-16-16V496a16 16 0 0 1 16-16z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
        for (var i = 0; i < 3; i++) b += '<line x1="292" y1="' + (522 + i * 32) + '" x2="540" y2="' + (522 + i * 32) + '" stroke="#D6CDBD" stroke-width="1.5"/>';
        b += box(40, 690, 520, 72, { f: C.sand, s: 'none', r: 20 }) + txt(64, 720, '이렇게 말해 볼 수 있어요', { s: 14, w: 700 }) + txt(64, 746, '"그 공은 내 거야. 같이 놀고 싶으면 먼저 물어봐 줘."', { s: 14 });
        return ['마음을 말로 하기', '이럴 때 내 마음은?', '상황을 읽고 내 마음과 하고 싶은 말을 생각해 보세요.', b];
      }
    ],
    reading: [
      function () {
        var items = [['The cat is on the bed.', 0], ['I can see a big sun.', 1], ['The bus is on the road.', 2]], b = '';
        items.forEach(function (it, i) {
          var y = 186 + i * 196;
          b += txt(44, y + 24, (i + 1) + '.  ' + it[0], { f: LATIN, s: 22 });
          var opts = [['cat', 'fish', 'bee'], ['moon', 'sun', 'star'], ['house', 'kite', 'bus']][i];
          opts.forEach(function (o, k) { b += box(64 + k * 164, y + 46, 140, 120, { r: 18 }) + ico(o, 94 + k * 164, y + 56, 80) + '<circle cx="' + (84 + k * 164) + '" cy="' + (y + 66) + '" r="10" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; });
        });
        return ['그림 보고 문장 고르기', 'Read and Choose', '문장을 소리 내어 읽고, 알맞은 그림에 ○ 하세요.', b];
      },
      function () {
        var lines = ['Mia has a new kite. It is big and has a long tail.', 'On Sunday, Mia and her dad go to the park.', 'The wind is strong. The kite goes up, up, up!', 'Then the kite gets stuck in a tall tree.', 'Dad gets a ladder, and Mia gets her kite back.', '"Thank you, Dad!" says Mia with a big smile.'];
        var b = box(40, 176, 520, 300, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 }) + ico('kite', 470, 190, 70) + txt(64, 216, "Mia's Kite", { f: LATIN, s: 24, w: 600 });
        lines.forEach(function (l, i) { b += txt(64, 260 + i * 34, l, { f: LATIN, s: 17 }); });
        var qs = ['1. Where do Mia and her dad go?', '2. What happens to the kite?', '3. How does Mia feel at the end?'];
        qs.forEach(function (q, i) { b += txt(44, 530 + i * 86, q, { f: LATIN, s: 18 }) + '<line x1="64" y1="' + (568 + i * 86) + '" x2="556" y2="' + (568 + i * 86) + '" stroke="#C9C0B0" stroke-width="1.5"/>'; });
        return ['사건의 순서', 'Story Time', '이야기를 읽고 영어로 답해 보세요.', b];
      }
    ],
    brain: [
      function () {
        function obj(x, y, s, v, fill) {
          var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
          var f = fill ? 'fill="' + fill + '" stroke="' + INK + '" stroke-width="3"' : 'fill="' + INK + '"';
          g += '<circle cx="50" cy="56" r="28" ' + f + '/>';
          if (v !== 1) g += '<circle cx="28" cy="30" r="11" ' + f + '/>';
          g += '<circle cx="72" cy="30" r="11" ' + f + '/>';
          g += v === 2 ? '<path d="M24 70q-18 6-14 22" fill="none" stroke="' + (fill ? INK : INK) + '" stroke-width="7" stroke-linecap="round"/>' : '<path d="M76 70q18 6 14 22" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
          if (v === 3) g += '<rect x="38" y="80" width="24" height="12" ' + f + '/>';
          if (fill) g += '<circle cx="40" cy="52" r="4" fill="' + INK + '"/><circle cx="60" cy="52" r="4" fill="' + INK + '"/><ellipse cx="50" cy="64" rx="6" ry="4" fill="' + INK + '"/>';
          return g + '</g>';
        }
        var b = box(170, 176, 260, 230, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 24 }) + obj(205, 196, 1.9, 0, C.beige);
        var order = [2, 0, 1, 3];
        order.forEach(function (v, i) { var x = 40 + i * 132; b += box(x, 470, 118, 150, { r: 18 }) + obj(x + 9, 490, 1, v) + txt(x + 59, 604, ['①', '②', '③', '④'][i], { s: 18, a: 'middle' }); });
        b += box(40, 670, 520, 90, { f: C.sand, s: 'none', r: 20 }) + txt(64, 706, '살펴볼 곳', { s: 14, w: 700 }) + txt(64, 734, '귀는 몇 개인가요? 꼬리는 어느 쪽에 있나요?', { s: 14 });
        return ['그림자 맞추기', '꼭 맞는 그림자', '위의 곰과 똑같은 그림자를 찾아 ○ 하세요.', b];
      },
      function () {
        var seq = ['tri', 'circle', 'star', 'square', 'diamond'], b = '';
        b += box(40, 176, 520, 150, { f: '#FDFBF6', s: '#E3DACB', sw: 1.5, r: 20 }) + txt(64, 210, '잘 보고 기억해요', { s: 15, w: 700 });
        seq.forEach(function (t, i) { b += shape(t, 110 + i * 95, 268, 26); });
        b += '<path d="M64 352h472" stroke="#C9C0B0" stroke-width="1.5" stroke-dasharray="7 7"/>' + txt(300, 382, '✂ 위를 가리고 풀어요', { s: 13, a: 'middle', c: '#7C8578' });
        b += txt(44, 430, '1. 본 순서대로 모양을 그리세요.', { s: 16, w: 500 });
        for (var i = 0; i < 5; i++) b += box(64 + i * 96, 452, 80, 80, { r: 14, dash: '7 6' }) + txt(104 + i * 96, 552, String(i + 1), { s: 13, a: 'middle', c: '#7C8578' });
        b += txt(44, 610, '2. 세 번째에 있던 모양에 ○ 하세요.', { s: 16, w: 500 });
        ['square', 'star', 'circle', 'tri'].forEach(function (t, k) { b += box(64 + k * 120, 630, 100, 100, { r: 18 }) + shape(t, 114 + k * 120, 680, 24); });
        return ['보고 기억하기', '순서를 기억해요', '10초 동안 보고 기억한 뒤, 위를 가리고 문제를 풀어요.', b];
      }
    ]
  };

  /* ---------- 표지 ---------- */
  var MOTIF = {
    math: function () { return shape('circle', 112, 186, 30, C.mist) + shape('tri', 186, 176, 30, C.pista) + shape('square', 150, 246, 28, C.butter) + shape('star', 214, 248, 22, C.peach); },
    hangul: function () { return '<text x="150" y="262" font-family="' + SERIF + '" font-size="128" font-weight="700" text-anchor="middle" fill="#fff" stroke="' + INK + '" stroke-width="3">가</text>' + ico('pencil', 196, 230, 62); },
    phonics: function () { return '<text x="132" y="250" font-family="' + LATIN + '" font-size="104" font-weight="600" text-anchor="middle" fill="#fff" stroke="' + INK + '" stroke-width="3">Aa</text>' + ico('bee', 186, 150, 64); },
    abc: function () { return '<line x1="70" y1="246" x2="230" y2="246" stroke="' + INK + '" stroke-width="2.5"/><line x1="70" y1="196" x2="230" y2="196" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="5 5"/><text x="140" y="246" font-family="' + KR + '" font-size="84" font-weight="300" text-anchor="middle" fill="' + INK + '">abc</text>' + ico('pencil', 190, 160, 60); },
    creative: function () { return ico('crayon', 90, 150, 90) + ico('scissors', 160, 200, 70) + '<path d="' + starPath(196, 168, 18, 8, 5) + '" fill="' + C.butter + '" stroke="' + INK + '" stroke-width="3"/>'; },
    maze: function () { return '<rect x="86" y="146" width="128" height="128" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M118 146v64h32M182 178v96M118 242h32v-32M150 178h32" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + ico('rabbit', 60, 230, 50); },
    coloring: function () { return ico('flower', 96, 136, 120) + ico('leaf', 178, 210, 60); },
    literacy: function () { return ico('book', 80, 150, 140); },
    detective: function () { return ico('glass', 92, 140, 120) + ico('hat', 66, 128, 64); },
    emotion: function () { return '<circle cx="150" cy="208" r="58" fill="' + C.sand + '" stroke="' + INK + '" stroke-width="3.5"/><circle cx="130" cy="198" r="6" fill="' + INK + '"/><circle cx="170" cy="198" r="6" fill="' + INK + '"/><path d="M126 224c12 16 36 16 48 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + ico('heart', 196, 146, 46); },
    reading: function () { return ico('book', 86, 168, 120) + '<text x="150" y="160" font-family="' + LATIN + '" font-size="40" font-style="italic" text-anchor="middle" fill="' + INK + '">read</text>'; },
    brain: function () { return ico('puzzle', 96, 146, 108) + ico('star', 192, 222, 44); }
  };
  function wrapTitle(t) {
    if (t.indexOf(' · ') > -1) return t.split(' · ');
    if (t.length <= 9) return [t];
    var mid = Math.floor(t.length / 2), best = -1;
    for (var i = 0; i < t.length; i++) if (t[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
    return best > 0 ? [t.slice(0, best), t.slice(best + 1)] : [t];
  }
  function cover(book, cat, o) {
    o = o || {};
    var tone = book.tone || cat.tone, lines = wrapTitle(book.title), name = (o.name || '').trim();
    var coil = '';
    for (var i = 0; i < 15; i++) {
      var y = 30 + i * 25;
      coil += '<rect x="6" y="' + (y - 3) + '" width="26" height="7" rx="3.5" fill="#D8D2C6" stroke="' + INK + '" stroke-width="1.6"/><circle cx="26" cy="' + y + '" r="3" fill="#fff" stroke="' + INK + '" stroke-width="1.2"/>';
    }
    var t = lines.map(function (l, k) {
      return '<text x="164" y="' + (318 + k * 30 - (lines.length - 1) * 12) + '" font-family="' + SERIF + '" font-size="' + (Math.max.apply(null, lines.map(function (x) { return x.length; })) > 9 ? 21 : 24) + '" font-weight="700" text-anchor="middle" fill="' + INK + '">' + esc(l) + '</text>';
    }).join('');
    return '<svg class="cv" viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(book.title + ' 표지') + '">' +
      '<rect x="18" y="4" width="278" height="412" rx="12" fill="' + tone + '" stroke="' + INK + '" stroke-opacity=".22" stroke-width="1.5"/>' +
      '<rect x="38" y="20" width="244" height="380" rx="8" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"/>' +
      '<text x="164" y="56" font-family="' + LATIN + '" font-size="13" font-style="italic" letter-spacing="1" text-anchor="middle" fill="' + INK + '" fill-opacity=".7">' + esc(cat.en) + '</text>' +
      '<circle cx="164" cy="186" r="88" fill="#FFFDF8" fill-opacity=".72"/>' +
      '<g transform="translate(29 -14) scale(.9)">' + MOTIF[cat.id]() + '</g>' +
      t +
      (name ? '<rect x="84" y="354" width="160" height="28" rx="14" fill="#FFFDF8" stroke="' + INK + '" stroke-opacity=".35"/><text x="164" y="373" font-family="' + SERIF + '" font-size="14" font-weight="700" text-anchor="middle" fill="' + INK + '">' + esc(name.slice(0, 10)) + '의 책</text>'
        : '<text x="164" y="374" font-family="' + KR + '" font-size="12" letter-spacing="1" text-anchor="middle" fill="' + INK + '" fill-opacity=".65">' + esc(ageText(book.ages)) + '</text>') +
      '<text x="164" y="398" font-family="' + LATIN + '" font-size="14" font-style="italic" text-anchor="middle" fill="' + INK + '">Kinderly</text>' +
      coil + '</svg>';
  }

  /* ---------- UI 아이콘 (24×24 선) ---------- */
  var UI = {
    math: '<circle cx="7" cy="7" r="3.5"/><path d="M17 3.5l3.8 6.5h-7.6z"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><path d="M17 13v8M13 17h8"/>',
    hangul: '<path d="M4 6h6v9M15 4v16M15 11h4"/><path d="M4 20h7"/>',
    phonics: '<path d="M3 18l4-12 4 12M4.5 14h5"/><path d="M15 9c1.6 1.6 1.6 4.4 0 6M18 6.5c3 3 3 8 0 11"/>',
    abc: '<path d="M4 20l2.5-.6L18 8l-2-2L4.6 17.5z"/><path d="M14 6l2-2 2 2-2 2M12 20h8"/>',
    creative: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.4c.8.8 1 1.6 1 2.6h6c0-1 .2-1.8 1-2.6A6 6 0 0 0 12 3z"/>',
    maze: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M8 3.5V12h4M16 8v12.5M8 16h4v-4"/>',
    coloring: '<path d="M5 19l-1 2 2-1 11-11-1-1z"/><path d="M14 6l4 4M15 5l2-2 4 4-2 2"/>',
    literacy: '<path d="M3 6c3-1.3 6-1.3 9 .8 3-2.1 6-2.1 9-.8v12c-3-1.3-6-1.3-9 .8-3-2.1-6-2.1-9-.8z"/><path d="M12 6.8V19"/>',
    detective: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/>',
    emotion: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 9.5h.01M15 9.5h.01"/>',
    reading: '<path d="M5 4h10a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h10M19 7v13"/>',
    brain: '<path d="M7 4h3a2 2 0 1 1 4 0h3v4a2 2 0 1 1 0 4v5h-4a2 2 0 1 0-4 0H4v-5a2 2 0 1 0 0-4V4z"/>',
    pdf: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 10v6M9.5 13.5L12 16l2.5-2.5"/>',
    print: '<path d="M7 8V3h10v5"/><rect x="3.5" y="8" width="17" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    cover: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M10 8h5"/>',
    spring: '<rect x="8" y="3" width="12" height="18" rx="2"/><path d="M4 6h6M4 10h6M4 14h6M4 18h6"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    name: '<path d="M3 12l9-9h8v8l-9 9z"/><circle cx="15.5" cy="8.5" r="1.4"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'
  };
  function ui(name, cls) {
    return '<svg class="' + (cls || 'ui') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + UI[name] + '</svg>';
  }

  function ageLabel(a) { return a <= 7 ? a + '세' : '초' + (a - 7); }
  function ageText(ages) { return ageLabel(ages[0]) + '~' + ageLabel(ages[1]); }
  function levels(book) {
    var steps = ['입문', '기초', '발전', '심화', '응용'], out = [];
    for (var a = book.ages[0], i = 0; a <= book.ages[1]; a++, i++) out.push({ id: 'lv' + a, label: ageLabel(a), step: steps[Math.min(i, 4)] });
    return out;
  }

  function previews(book, cat) {
    return PAGES[cat.id].map(function (fn, i) {
      var r = fn(book);
      return page(book, cat, [4, 12][i], r[0], r[1], r[2], r[3]);
    });
  }

  window.KinderlyArt = { cover: cover, previews: previews, ui: ui, ico: ico, shape: shape, ageText: ageText, ageLabel: ageLabel, levels: levels, esc: esc, C: C };
})();
