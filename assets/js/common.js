/* Kinderly 공통 — 가격 계산, 미리보기 뷰어, 하단 사업자 정보 */
(function () {
  'use strict';
  var CFG = window.KINDERLY_CONFIG, A = window.KinderlyArt;
  var CATS = window.KINDERLY_CATEGORIES, BOOKS = window.KINDERLY_BOOKS;
  var catById = {}, bookById = {};
  CATS.forEach(function (c) { catById[c.id] = c; });
  BOOKS.forEach(function (b) { bookById[b.id] = b; b.group = b.ages[1] <= 7 ? 'kids' : b.ages[0] >= 8 ? 'school' : 'both'; });

  var PAGE_COUNTS = Object.keys(CFG.prices).map(Number).sort(function (a, b) { return a - b; });
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function quote(pages, binding) {
    var base = CFG.prices[pages], add = binding === 'color' ? CFG.colorAddon[pages] : 0;
    var ship = binding === 'pdf' ? 0 : CFG.shippingFee;
    return { base: base, add: add, ship: ship, total: base + add + ship };
  }
  function weeks(pages) { return Math.max(1, Math.round(pages / 2 / 7)); }
  var BINDINGS = {
    pdf: { label: 'PDF 원본만 받기', short: 'PDF 원본' },
    bw: { label: '흑백 인쇄 + 무료 제본', short: '흑백 제본' },
    color: { label: '풀컬러 인쇄 + 제본', short: '풀컬러 제본' }
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------- 미리보기 뷰어 ---------- */
  var V = null, vPages = [], vIdx = 0, vLast = null;
  function buildViewer() {
    V = document.createElement('div');
    V.className = 'viewer';
    V.hidden = true;
    V.setAttribute('role', 'dialog');
    V.setAttribute('aria-modal', 'true');
    V.setAttribute('aria-label', '교재 미리보기');
    V.innerHTML = '<div class="viewer__bar"><span class="viewer__title"></span>' +
      '<span class="toggle" role="group" aria-label="인쇄 색상"><button type="button" class="is-on" data-v-mode="color">컬러</button><button type="button" data-v-mode="bw">흑백</button></span>' +
      '<button type="button" class="viewer__x" data-v-close aria-label="닫기">×</button></div>' +
      '<div class="viewer__stage"></div>' +
      '<div class="viewer__nav"><button type="button" data-v-step="-1" aria-label="이전 쪽">‹</button><span class="viewer__n"></span><button type="button" data-v-step="1" aria-label="다음 쪽">›</button></div>';
    document.body.appendChild(V);
    V.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (e.target === V || e.target.classList.contains('viewer__stage')) return closeViewer();
      if (!t) return;
      if (t.hasAttribute('data-v-close')) closeViewer();
      if (t.hasAttribute('data-v-step')) showPage(vIdx + Number(t.getAttribute('data-v-step')));
      if (t.hasAttribute('data-v-mode')) setMode(t.getAttribute('data-v-mode'));
    });
    var sx = null;
    V.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    V.addEventListener('touchend', function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) showPage(vIdx + (dx < 0 ? 1 : -1));
      sx = null;
    });
    document.addEventListener('keydown', function (e) {
      if (V.hidden) return;
      if (e.key === 'Escape') closeViewer();
      if (e.key === 'ArrowRight') showPage(vIdx + 1);
      if (e.key === 'ArrowLeft') showPage(vIdx - 1);
    });
  }
  function setMode(m) {
    $$('[data-v-mode]', V).forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-v-mode') === m); });
    $('.viewer__stage', V).classList.toggle('bw', m === 'bw');
  }
  function showPage(i) {
    if (i < 0 || i >= vPages.length) return;
    vIdx = i;
    $('.viewer__stage', V).innerHTML = vPages[i].svg;
    $('.viewer__n', V).textContent = vPages[i].label + ' · ' + (i + 1) + ' / ' + vPages.length;
    $('[data-v-step="-1"]', V).disabled = i === 0;
    $('[data-v-step="1"]', V).disabled = i === vPages.length - 1;
  }
  function pagesFor(book, name) {
    var cat = catById[book.cat], pv = A.previews(book, cat);
    return [{ svg: A.cover(book, cat, { name: name }), label: '표지' }].concat(pv.map(function (s, i) { return { svg: s, label: '본문 ' + [4, 12][i] + '쪽' }; }));
  }
  function openViewer(book, opts) {
    opts = opts || {};
    if (!V) buildViewer();
    vLast = document.activeElement;
    vPages = pagesFor(book, opts.name);
    $('.viewer__title', V).textContent = book.title + ' 미리보기';
    setMode(opts.mode || 'color');
    V.hidden = false;
    document.body.classList.add('lock');
    showPage(opts.start || 0);
    $('.viewer__x', V).focus();
  }
  function closeViewer() {
    V.hidden = true;
    document.body.classList.remove('lock');
    if (vLast) vLast.focus();
  }

  /* ---------- 하단 사업자 정보 ---------- */
  function renderFooter() {
    var el = $('#ftBiz');
    if (!el) return;
    var b = CFG.business || {}, rows = [];
    if (b.name) rows.push('상호 ' + b.name);
    if (b.ceo) rows.push('대표 ' + b.ceo);
    if (b.regNo) rows.push('사업자등록번호 ' + b.regNo);
    if (b.mailOrderNo) rows.push('통신판매업 신고 ' + b.mailOrderNo);
    if (b.address) rows.push('주소 ' + b.address);
    if (b.phone) rows.push('고객센터 ' + b.phone);
    if (b.email) rows.push('이메일 ' + b.email);
    el.innerHTML = rows.map(function (r) { return '<span>' + A.esc(r) + '</span>'; }).join('');
    el.hidden = !rows.length;
    var y = $('#ftYear');
    if (y) y.textContent = new Date().getFullYear();
  }

  function sendForm(form) {
    if (!CFG.formspreeId) return Promise.reject(new Error('주문 접수 준비 중입니다. 잠시 뒤 다시 시도해 주세요.'));
    return fetch('https://formspree.io/f/' + CFG.formspreeId, {
      method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.ok) return d;
        var msg = d.errors && d.errors.length ? d.errors.map(function (x) { return x.message; }).join(' ') : '';
        throw new Error(msg || '주문서를 보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.');
      });
    }, function () { throw new Error('인터넷 연결을 확인한 뒤 다시 시도해 주세요.'); });
  }

  document.addEventListener('DOMContentLoaded', renderFooter);

  window.Kinderly = {
    CFG: CFG, CATS: CATS, BOOKS: BOOKS, catById: catById, bookById: bookById, PAGE_COUNTS: PAGE_COUNTS, BINDINGS: BINDINGS,
    won: won, quote: quote, weeks: weeks, openViewer: openViewer, pagesFor: pagesFor, sendForm: sendForm, $: $, $$: $$
  };
})();
