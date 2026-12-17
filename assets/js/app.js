(function () {
  'use strict';

  var CATS = window.KINDERLY_CATEGORIES;
  var PRODUCTS = window.KINDERLY_PRODUCTS;
  var SPECS = window.KINDERLY_SPECS;
  var catById = {};
  CATS.forEach(function (c) { catById[c.id] = c; });

  // 시리즈별 번호(A-01, C-02 …)를 붙인다
  var seq = {};
  var byId = {};
  PRODUCTS.forEach(function (p, i) {
    var c = catById[p.cat];
    seq[p.cat] = (seq[p.cat] || 0) + 1;
    p.code = c.letter + '-' + (seq[p.cat] < 10 ? '0' : '') + seq[p.cat];
    p.order = i;
    p.spec = SPECS[p.cat];
    byId[p.id] = p;
  });

  // 내부 출시 우선순위는 화면에 그대로 보이지 않고 정렬과 BEST 표시에만 쓴다
  var RANK = { top: 0, high: 1, mid: 2 };
  function rank(p) { return p.priority ? RANK[p.priority] : 3; }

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
  function ageShort(a) { return a[0] === a[1] ? String(a[0]) : a[0] + '–' + a[1]; }
  function vars(c) { return '--c:' + c.color + ';--soft:' + c.soft; }

  function cover(p) {
    var c = catById[p.cat];
    return '<div class="cover cover--' + c.letter + '" style="' + vars(c) + '">' +
      '<span class="cover__top"><b>Kinderly</b><i>' + p.code + '</i></span>' +
      '<span class="cover__title">' + esc(p.name) + '</span>' +
      '<span class="cover__foot">Ages ' + ageShort(p.age) + '</span>' +
      '</div>';
  }

  /* ---------- Alphabet strip ---------- */
  (function () {
    var tones = ['r', 'y', 'b', 'g'];
    $('#abcRow').innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (L, i) {
      return '<li class="t-' + tones[i % 4] + '"><b>' + L + '</b>' + L.toLowerCase() + '</li>';
    }).join('');
  })();

  /* ---------- Series list ---------- */
  function renderSeries() {
    $('#seriesList').innerHTML = CATS.map(function (c) {
      var items = PRODUCTS.filter(function (p) { return p.cat === c.id; });
      var sample = items.slice().sort(function (a, b) { return rank(a) - rank(b) || a.order - b.order; }).slice(0, 3);
      return '<li class="series__row" style="' + vars(c) + '">' +
        '<span class="series__letter">' + c.letter + '</span>' +
        '<div class="series__text">' +
          '<h3>' + c.ko + ' <small>' + c.en + '</small></h3>' +
          '<p>' + c.blurb + '</p>' +
        '</div>' +
        '<ul class="series__sample">' + sample.map(function (p) {
          return '<li><button data-open="' + p.id + '">' + esc(p.name) + '</button></li>';
        }).join('') + '</ul>' +
        '<button class="series__more" data-cat="' + c.id + '">' + items.length + '권 보기</button>' +
      '</li>';
    }).join('');
    $$('#seriesList .series__more').forEach(function (b) {
      b.addEventListener('click', function () {
        setCat(b.dataset.cat);
        $('#shop').scrollIntoView({ behavior: 'smooth' });
      });
    });

    $('#catChips').innerHTML = '<button class="chip is-active" data-cat="all">전체</button>' +
      CATS.map(function (c) {
        return '<button class="chip" data-cat="' + c.id + '" style="' + vars(c) + '"><i>' + c.letter + '</i>' + c.ko + '</button>';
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
        var hay = [p.name, p.ko, p.desc, p.code, c.ko, c.en].concat(p.skills).join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var sorters = {
      'default': function (a, b) { return a.order - b.order; },
      best: function (a, b) { return rank(a) - rank(b) || a.order - b.order; },
      age: function (a, b) { return a.age[0] - b.age[0] || a.age[1] - b.age[1] || a.order - b.order; },
      name: function (a, b) { return a.name.localeCompare(b.name); }
    };
    return list.sort(sorters[state.sort]);
  }

  function card(p) {
    var c = catById[p.cat];
    var inCart = !!cart[p.id];
    return '<article class="card" style="' + vars(c) + '">' +
      '<button class="card__cover" data-open="' + p.id + '" aria-label="' + esc(p.name) + ' 자세히 보기">' +
        (p.priority === 'top' ? '<span class="star">Bestseller</span>' : '') + cover(p) +
      '</button>' +
      '<div class="card__body">' +
        '<span class="card__code">' + p.code + ' · ' + c.ko + '</span>' +
        '<h3 class="card__title"><button data-open="' + p.id + '">' + esc(p.name) + '</button></h3>' +
        '<p class="card__ko">' + esc(p.ko) + '</p>' +
        '<p class="card__age">' + ageText(p.age) + (p.note ? ' <em>· 만 6세부터</em>' : '') + '</p>' +
        '<div class="card__foot">' +
          '<span class="price">' + won(p.spec.price) + '</span>' +
          '<button class="add' + (inCart ? ' is-in' : '') + '" data-add="' + p.id + '">' + (inCart ? '담김 ' + cart[p.id] : '담기') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderGrid() {
    var list = filtered();
    $('#productGrid').innerHTML = list.map(card).join('');
    $('#empty').hidden = list.length > 0;
    var parts = [];
    if (state.cat !== 'all') parts.push(catById[state.cat].ko);
    if (state.age !== 'all') parts.push('만 ' + state.age + '세');
    if (state.q.trim()) parts.push('“' + esc(state.q.trim()) + '”');
    $('#resultCount').innerHTML = (parts.length ? parts.join(' · ') + ' — ' : '') + list.length + '권';
  }

  /* ---------- Age guide ---------- */
  var ROADMAP = {
    4: [
      { t: '소리와 모양 구별하기', d: '읽기 전에 듣는 귀, 보는 눈부터.', ids: ['phonemic-awareness', 'listening-comprehension', 'visual-discrimination'] },
      { t: '교과 맛보기', d: '영국·Cambridge·싱가포르식 Reception 수업과 비슷한 활동.', ids: ['eyfs-reception-english', 'cambridge-ey2', 'sg-k1-math'] },
      { t: '첫 평가, 입학 준비', d: '킨더 전에 보는 평가와 입학 준비.', ids: ['star-preschool-literacy', 'cambridge-check-together', 'prek-to-k-bridge'] }
    ],
    5: [
      { t: '파닉스 마무리', d: '빈출 단어까지 익히고 짧은 글을 혼자 읽기.', ids: ['advanced-phonics', 'sight-words-300', 'early-reading-comprehension'] },
      { t: '수업 따라가기', d: '킨더 수학·교과와 비언어 추론.', ids: ['cc-k-math', 'cambridge-ey3', 'non-verbal-reasoning-jr'] },
      { t: 'MAP·Star 대비', d: '킨더에서 가장 많이 보는 두 평가.', ids: ['map-k-reading', 'map-k-math', 'star-early-literacy'] }
    ],
    6: [
      { t: '읽고 생각하고 쓰기', d: '추론 독해, 교과 어휘, 짧은 글쓰기.', ids: ['reading-inference', 'academic-vocab-k', 'k-creative-writing'] },
      { t: '진급 평가', d: '만 6세부터 보는 CAT4·NGRT와 Star Reading.', ids: ['star-reading-foundations', 'cat4-level-x', 'ngrt-early-reading'] },
      { t: 'Grade 1 준비', d: '문장제 수학과 근거 대며 말하기.', ids: ['k-to-g1-bridge', 'sg-k2-math', 'critical-thinking-jr'] }
    ]
  };

  function renderRoadmap(age) {
    $('#roadmap').innerHTML = ROADMAP[age].map(function (s, i) {
      return '<li class="stage">' +
        '<span class="stage__n">' + (i + 1) + '</span>' +
        '<h3>' + s.t + '</h3><p>' + s.d + '</p>' +
        '<ul>' + s.ids.map(function (id) {
          var p = byId[id], c = catById[p.cat];
          return '<li><button data-open="' + id + '" style="' + vars(c) + '"><i>' + p.code + '</i>' + esc(p.name) + '</button></li>';
        }).join('') + '</ul>' +
      '</li>';
    }).join('');
  }

  /* ---------- Modal ---------- */
  var lastFocus = null;
  function openProduct(id) {
    var p = byId[id];
    if (!p) return;
    var c = catById[p.cat];
    var related = PRODUCTS.filter(function (r) {
      return r.id !== p.id && r.cat !== p.cat && r.age[0] <= p.age[1] && r.age[1] >= p.age[0];
    }).sort(function (a, b) { return rank(a) - rank(b) || a.order - b.order; }).slice(0, 3);

    $('#modalBody').innerHTML =
      '<div class="pd" style="' + vars(c) + '">' +
        '<div class="pd__visual">' + cover(p) + '</div>' +
        '<div class="pd__info">' +
          '<p class="pd__code">' + p.code + ' · ' + c.ko + ' 시리즈</p>' +
          '<h2 id="modalTitle">' + esc(p.name) + '</h2>' +
          '<p class="pd__ko">' + esc(p.ko) + ' · ' + ageText(p.age) + '</p>' +
          (p.note ? '<p class="pd__note">' + esc(p.note) + '</p>' : '') +
          '<p class="pd__desc">' + esc(p.desc) + '</p>' +
          '<dl class="pd__spec">' +
            '<dt>다루는 내용</dt><dd>' + p.skills.map(esc).join(', ') + '</dd>' +
            '<dt>분량</dt><dd>' + p.spec.pages + '쪽, 영어 지시문</dd>' +
            '<dt>함께 드려요</dt><dd>' + p.spec.extras.join(', ') + '</dd>' +
          '</dl>' +
          '<div class="pd__buy"><span class="price">' + won(p.spec.price) + '</span>' +
            '<button class="btn" data-add="' + p.id + '" data-keep>' + (cart[p.id] ? '한 권 더 담기' : '장바구니에 담기') + '</button></div>' +
        '</div>' +
        (related.length ? '<div class="pd__related"><p>같은 나이에 같이 많이 보는 책</p><ul>' +
          related.map(function (r) {
            var rc = catById[r.cat];
            return '<li><button data-open="' + r.id + '" style="' + vars(rc) + '"><i>' + r.code + '</i>' + esc(r.name) + '</button></li>';
          }).join('') + '</ul></div>' : '') +
      '</div>';

    var m = $('#modal');
    if (m.hidden) lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('lock');
    $('.modal__dialog').scrollTop = 0;
    $('.modal__dialog .x').focus();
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
    toast(byId[id].name + ' — 장바구니에 담았어요');
  }
  function updateCart() {
    $('#cartCount').textContent = cartCount();
    var ids = Object.keys(cart).filter(function (k) { return byId[k]; });
    var total = 0;
    if (!ids.length) {
      $('#cartItems').innerHTML = '<p class="drawer__empty">아직 담은 책이 없어요.</p>';
    } else {
      $('#cartItems').innerHTML = ids.map(function (id) {
        var p = byId[id], c = catById[p.cat];
        total += p.spec.price * cart[id];
        return '<div class="line" style="' + vars(c) + '">' +
          '<span class="line__spine">' + p.code + '</span>' +
          '<div><div class="line__name">' + esc(p.name) + '</div>' +
            '<div class="line__price">' + won(p.spec.price) + ' · ' + ageText(p.age) + '</div>' +
            '<div class="qty"><button data-dec="' + id + '" aria-label="한 권 빼기">−</button><span>' + cart[id] + '</span><button data-inc="' + id + '" aria-label="한 권 더">+</button></div>' +
          '</div>' +
          '<button class="line__rm" data-rm="' + id + '">빼기</button>' +
        '</div>';
      }).join('');
    }
    $('#cartTotal').textContent = won(total);
    var n = cartCount();
    $('#cartBundle').textContent = n >= 10 ? '10권 이상은 기관 견적으로 안내해 드려요.' : n > 0 ? n + '권' : '';
    $('#checkout').disabled = n === 0;
    renderGrid();
  }
  function openCart() {
    $('#drawer').hidden = false;
    document.body.classList.add('lock');
    $('#drawer .x').focus();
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
  $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; renderGrid(); });

  $$('#ageChips button').forEach(function (b) {
    b.addEventListener('click', function () {
      state.age = b.dataset.age;
      $$('#ageChips button').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderGrid();
    });
  });
  $$('#ageTabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#ageTabs button').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
        x.setAttribute('aria-selected', x === b);
      });
      renderRoadmap(b.dataset.age);
    });
  });

  $('#checkout').addEventListener('click', function () {
    toast('주문 문의는 결제·문의 시스템을 연결한 뒤 열립니다.');
  });
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    e.target.reset();
    toast('알림 신청은 메일 발송 시스템을 연결한 뒤 열립니다.');
  });

  /* ---------- Init ---------- */
  var bd = $('#boardDate');
  if (bd) bd.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  renderSeries();
  renderRoadmap(4);
  updateCart();
})();
