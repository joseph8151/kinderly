(function () {
  'use strict';

  var CATS = window.KINDERLY_CATEGORIES;
  var PRODUCTS = window.KINDERLY_PRODUCTS;
  var SPECS = window.KINDERLY_SPECS;
  var catById = {};
  CATS.forEach(function (c) { catById[c.id] = c; });
  var byId = {};
  PRODUCTS.forEach(function (p, i) {
    p.order = i;
    p.spec = SPECS[p.cat];
    byId[p.id] = p;
  });

  var PRIORITY = { top: { label: '최우선', rank: 0 }, high: { label: '높음', rank: 1 }, mid: { label: '중간', rank: 2 } };

  var state = { cat: 'all', age: 'all', sort: 'default', q: '' };
  var cart = load();

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function ageText(a) { return a[0] === a[1] ? '만 ' + a[0] + '세' : '만 ' + a[0] + '~' + a[1] + '세'; }
  function vars(c) { return '--c:' + c.color + ';--soft:' + c.soft; }

  function cover(p) {
    var c = catById[p.cat];
    return '<div class="cover" style="' + vars(c) + '">' +
      '<span class="cover__brand">Kinderly</span>' +
      '<span class="cover__age">' + (p.age[0] === p.age[1] ? p.age[0] : p.age[0] + '–' + p.age[1]) + '세</span>' +
      '<span class="cover__title">' + esc(p.name) + '</span>' +
      '<span class="cover__icon">' + c.icon + '</span>' +
      '</div>';
  }

  /* ---------- Categories ---------- */
  function renderCats() {
    $('#catGrid').innerHTML = CATS.map(function (c) {
      return '<button class="cat" style="' + vars(c) + '" data-cat="' + c.id + '">' +
        '<span class="cat__icon">' + c.icon + '</span>' +
        '<span class="cat__en">' + c.en + '</span>' +
        '<h3>' + c.ko + '</h3>' +
        '<p>' + c.blurb + '</p>' +
        '<span class="cat__count"><b>' + c.count + '</b>종 보기 →</span>' +
        '</button>';
    }).join('');
    $$('#catGrid .cat').forEach(function (b) {
      b.addEventListener('click', function () {
        setCat(b.dataset.cat);
        $('#shop').scrollIntoView({ behavior: 'smooth' });
      });
    });

    $('#catChips').innerHTML = '<button class="chip is-active" data-cat="all">전체 <small>' + PRODUCTS.length + '</small></button>' +
      CATS.map(function (c) {
        return '<button class="chip" data-cat="' + c.id + '"><span class="dot" style="background:' + c.color + '"></span>' + c.ko + '</button>';
      }).join('');
    $$('#catChips .chip').forEach(function (b) {
      b.addEventListener('click', function () { setCat(b.dataset.cat); });
    });
  }

  function setCat(id) {
    state.cat = id;
    $$('#catChips .chip').forEach(function (b) { b.classList.toggle('is-active', b.dataset.cat === id); });
    renderGrid();
  }

  /* ---------- Product grid ---------- */
  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.age !== 'all') {
        var a = +state.age;
        if (a < p.age[0] || a > p.age[1]) return false;
      }
      if (q) {
        var c = catById[p.cat];
        var hay = [p.name, p.ko, p.desc, c.ko, c.en].concat(p.skills).join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var sorters = {
      'default': function (a, b) { return a.order - b.order; },
      priority: function (a, b) {
        var ra = a.priority ? PRIORITY[a.priority].rank : 9, rb = b.priority ? PRIORITY[b.priority].rank : 9;
        return ra - rb || a.order - b.order;
      },
      age: function (a, b) { return a.age[0] - b.age[0] || a.age[1] - b.age[1] || a.order - b.order; },
      name: function (a, b) { return a.name.localeCompare(b.name); }
    };
    return list.sort(sorters[state.sort]);
  }

  function card(p, i) {
    var c = catById[p.cat];
    var inCart = !!cart[p.id];
    var tags = '<span class="tag tag--age">' + ageText(p.age) + '</span>';
    if (p.priority) tags += '<span class="tag tag--' + p.priority + '">우선순위 ' + PRIORITY[p.priority].label + '</span>';
    if (p.note) tags += '<span class="tag tag--warn">연령 주의</span>';
    return '<article class="card" style="' + vars(c) + ';animation-delay:' + Math.min(i * 25, 400) + 'ms">' +
      '<button class="card__cover" data-open="' + p.id + '" aria-label="' + esc(p.name) + ' 자세히 보기">' +
        (p.priority === 'top' ? '<span class="ribbon">BEST</span>' : '') + cover(p) +
      '</button>' +
      '<div class="card__body">' +
        '<span class="card__cat">' + c.ko + '</span>' +
        '<h3 class="card__title"><button data-open="' + p.id + '">' + esc(p.name) + '</button></h3>' +
        '<p class="card__ko">' + esc(p.ko) + '</p>' +
        '<div class="card__meta">' + tags + '</div>' +
        '<div class="card__foot">' +
          '<span class="price">' + won(p.spec.price) + '</span>' +
          '<button class="add' + (inCart ? ' is-in' : '') + '" data-add="' + p.id + '" aria-label="' + esc(p.name) + (inCart ? ' 장바구니에 담김' : ' 장바구니 담기') + '">' + (inCart ? '✓' : '+') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderGrid() {
    var list = filtered();
    $('#productGrid').innerHTML = list.map(card).join('');
    $('#empty').hidden = list.length > 0;
    var label = state.cat === 'all' ? '전체' : catById[state.cat].ko;
    $('#resultCount').innerHTML = label + (state.age !== 'all' ? ' · 만 ' + state.age + '세' : '') + ' 교재 <b>' + list.length + '</b>종';
  }

  /* ---------- Age guide ---------- */
  var ROADMAP = {
    4: [
      { t: '귀와 눈 열기', d: '소리와 모양을 구별하는 힘이 모든 학습의 출발점입니다.', ids: ['phonemic-awareness', 'listening-comprehension', 'visual-discrimination'] },
      { t: '교과 첫걸음', d: '영국·Cambridge·싱가포르식 유아 교과로 학교 수업에 익숙해집니다.', ids: ['eyfs-reception-english', 'cambridge-ey2', 'sg-k1-math'] },
      { t: '첫 평가·입학 준비', d: '킨더 이전 연령 대상 평가와 입학 준비를 함께 시작합니다.', ids: ['star-preschool-literacy', 'cambridge-check-together', 'prek-to-k-bridge'] }
    ],
    5: [
      { t: '영어 기초 완성', d: '파닉스와 빈출 단어를 끝내고 짧은 글을 스스로 읽습니다.', ids: ['advanced-phonics', 'sight-words-300', 'early-reading-comprehension'] },
      { t: '교과 + 사고력', d: '킨더 교과와 비언어 추론으로 학교 수업의 기초 체력을 기릅니다.', ids: ['cc-k-math', 'cambridge-ey3', 'non-verbal-reasoning-jr'] },
      { t: '평가 대비', d: '킨더에서 가장 많이 치르는 MAP·Star 평가를 미리 경험합니다.', ids: ['map-k-reading', 'map-k-math', 'star-early-literacy'] }
    ],
    6: [
      { t: '심화 영어', d: '추론 독해, 교과 어휘, 글쓰기로 Grade 1 수준을 준비합니다.', ids: ['reading-inference', 'academic-vocab-k', 'k-creative-writing'] },
      { t: '진급 평가 대비', d: '만 6세부터 치르는 CAT4·NGRT와 Star Reading을 대비합니다.', ids: ['star-reading-foundations', 'cat4-level-x', 'ngrt-early-reading'] },
      { t: '초등 진급 준비', d: '수학 문제해결과 비판적 사고로 Grade 1을 자신 있게 시작합니다.', ids: ['k-to-g1-bridge', 'sg-k2-math', 'critical-thinking-jr'] }
    ]
  };

  function renderRoadmap(age) {
    $('#roadmap').innerHTML = ROADMAP[age].map(function (s, i) {
      return '<div class="step">' +
        '<span class="step__num">STEP ' + (i + 1) + '</span>' +
        '<h3>' + s.t + '</h3><p>' + s.d + '</p>' +
        '<ul>' + s.ids.map(function (id) {
          var p = byId[id], c = catById[p.cat];
          return '<li><button data-open="' + id + '" style="' + vars(c) + '"><span class="sw"></span><span class="nm">' + esc(p.name) + '<span class="ko">' + esc(p.ko) + ' · ' + ageText(p.age) + '</span></span></button></li>';
        }).join('') + '</ul>' +
      '</div>';
    }).join('');
  }

  /* ---------- Modal ---------- */
  var lastFocus = null;
  function openProduct(id) {
    var p = byId[id];
    if (!p) return;
    var c = catById[p.cat];
    var related = PRODUCTS.filter(function (r) {
      return r.id !== p.id && r.age[0] <= p.age[1] && r.age[1] >= p.age[0] && r.cat !== p.cat;
    }).sort(function (a, b) {
      var ra = a.priority ? PRIORITY[a.priority].rank : 5, rb = b.priority ? PRIORITY[b.priority].rank : 5;
      return ra - rb || a.order - b.order;
    }).slice(0, 3);

    $('#modalBody').innerHTML =
      '<div class="pd" style="' + vars(c) + '">' +
        '<div class="pd__visual">' + cover(p) + '</div>' +
        '<div class="pd__info">' +
          '<span class="pd__cat">' + c.icon + ' ' + c.ko + ' · ' + c.en + '</span>' +
          '<h2 id="modalTitle">' + esc(p.name) + '</h2>' +
          '<p class="pd__ko">' + esc(p.ko) + '</p>' +
          '<div class="card__meta"><span class="tag tag--age">권장 ' + ageText(p.age) + '</span>' +
            (p.priority ? '<span class="tag tag--' + p.priority + '">출시 우선순위 ' + PRIORITY[p.priority].label + '</span>' : '') + '</div>' +
          (p.note ? '<p class="pd__note">⚠️ ' + esc(p.note) + '</p>' : '') +
          '<p class="pd__desc">' + esc(p.desc) + '</p>' +
          '<p class="pd__h">학습 영역</p>' +
          '<div class="pd__skills">' + p.skills.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' +
          '<p class="pd__h">구성</p>' +
          '<dl class="pd__spec">' +
            '<div><dt>분량</dt><dd>' + p.spec.pages + '쪽</dd></div>' +
            '<div><dt>권장 연령</dt><dd>' + ageText(p.age) + '</dd></div>' +
            '<div><dt>지시문</dt><dd>영어</dd></div>' +
          '</dl>' +
          '<p class="pd__h">함께 제공</p>' +
          '<ul class="pd__extras">' + p.spec.extras.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul>' +
          '<div class="pd__buy"><span class="price">' + won(p.spec.price) + '</span>' +
            '<button class="btn btn--primary" data-add="' + p.id + '" data-keep>' + (cart[p.id] ? '한 권 더 담기' : '장바구니 담기') + '</button></div>' +
        '</div>' +
        (related.length ? '<div class="pd__related"><p class="pd__h">같은 연령에 함께 보면 좋은 교재</p><div class="pd__related-list">' +
          related.map(function (r) {
            var rc = catById[r.cat];
            return '<button data-open="' + r.id + '" style="' + vars(rc) + '"><span class="sw"></span>' + esc(r.name) + '</button>';
          }).join('') + '</div></div>' : '') +
      '</div>';

    var m = $('#modal');
    if (m.hidden) lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('lock');
    $('.modal__dialog').scrollTop = 0;
    $('.modal__close').focus();
  }
  function closeModal() {
    $('#modal').hidden = true;
    if ($('#drawer').hidden) document.body.classList.remove('lock');
    if (lastFocus) lastFocus.focus();
  }

  /* ---------- Cart ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem('kinderly-cart')) || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem('kinderly-cart', JSON.stringify(cart)); } catch (e) { /* ignore */ }
  }
  function cartCount() {
    return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0);
  }
  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    save();
    updateCart();
    var btn = $('#cartOpen');
    btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    toast('“' + byId[id].name + '”을(를) 장바구니에 담았어요');
  }
  function updateCart() {
    $('#cartCount').textContent = cartCount();
    var ids = Object.keys(cart).filter(function (k) { return byId[k]; });
    var total = 0;
    if (!ids.length) {
      $('#cartItems').innerHTML = '<div class="drawer__empty"><span>📚</span>아직 담은 교재가 없어요.</div>';
    } else {
      $('#cartItems').innerHTML = ids.map(function (id) {
        var p = byId[id], c = catById[p.cat];
        total += p.spec.price * cart[id];
        return '<div class="line" style="' + vars(c) + '">' +
          '<span class="line__sw">' + c.icon + '</span>' +
          '<div><div class="line__name">' + esc(p.name) + '</div>' +
            '<div class="line__price">' + won(p.spec.price) + ' · ' + ageText(p.age) + '</div>' +
            '<div class="qty"><button data-dec="' + id + '" aria-label="수량 줄이기">−</button><span>' + cart[id] + '</span><button data-inc="' + id + '" aria-label="수량 늘리기">+</button></div>' +
          '</div>' +
          '<button class="line__rm" data-rm="' + id + '">삭제</button>' +
        '</div>';
      }).join('');
    }
    $('#cartTotal').textContent = won(total);
    var n = cartCount();
    $('#cartBundle').textContent = n >= 10 ? '10권 이상은 기관·세트 견적으로 안내해 드려요.' : n > 0 ? '총 ' + n + '권' : '';
    $('#checkout').disabled = n === 0;
    renderGrid();
  }
  function openCart() {
    $('#drawer').hidden = false;
    document.body.classList.add('lock');
    $('#drawer .icon-btn').focus();
  }
  function closeCart() {
    $('#drawer').hidden = true;
    if ($('#modal').hidden) document.body.classList.remove('lock');
    $('#cartOpen').focus();
  }

  /* ---------- Toast ---------- */
  var tTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open],[data-add],[data-inc],[data-dec],[data-rm],[data-close],[data-close-cart]');
    if (!t) return;
    var d = t.dataset;
    if (d.open) openProduct(d.open);
    else if (d.add) {
      addToCart(d.add);
      if (t.hasAttribute('data-keep')) t.textContent = '한 권 더 담기';
    }
    else if (d.inc) { cart[d.inc]++; save(); updateCart(); }
    else if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; save(); updateCart(); }
    else if (d.rm) { delete cart[d.rm]; save(); updateCart(); }
    else if (t.hasAttribute('data-close')) closeModal();
    else if (t.hasAttribute('data-close-cart')) closeCart();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#modal').hidden) closeModal();
    else if (!$('#drawer').hidden) closeCart();
  });

  $('#cartOpen').addEventListener('click', openCart);

  $('#search').addEventListener('input', function (e) { state.q = e.target.value; renderGrid(); });

  $$('#ageChips .chip').forEach(function (b) {
    b.addEventListener('click', function () {
      state.age = b.dataset.age;
      $$('#ageChips .chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderGrid();
    });
  });
  $$('#sortChips .chip').forEach(function (b) {
    b.addEventListener('click', function () {
      state.sort = b.dataset.sort;
      $$('#sortChips .chip').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderGrid();
    });
  });
  $$('#ageTabs .tab').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#ageTabs .tab').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
        x.setAttribute('aria-selected', x === b);
      });
      renderRoadmap(b.dataset.age);
    });
  });

  $('#checkout').addEventListener('click', function () {
    toast('주문 문의 기능은 결제·문의 시스템 연동 후 열립니다.');
  });
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    e.target.reset();
    toast('알림 신청은 이메일 발송 시스템 연동 후 열립니다.');
  });

  /* ---------- Init ---------- */
  var today = document.getElementById('today');
  if (today) today.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  renderCats();
  renderRoadmap(4);
  updateCart();
})();
