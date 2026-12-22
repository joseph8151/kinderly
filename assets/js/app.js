(function () {
  'use strict';

  var CATS = window.KINDERLY_CATEGORIES;
  var PRODUCTS = window.KINDERLY_PRODUCTS;
  var SPECS = window.KINDERLY_SPECS;
  var SHIP = window.KINDERLY_SHIPPING;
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

  // 세트: 세트가 = 낱권 정가 합 × (1 - 할인율), 10,000원 단위 버림
  var SETS = [];
  var setById = {};
  function makeSet(def) {
    var ids = def.ids || PRODUCTS.filter(function (p) { return p.cat === def.series; }).map(function (p) { return p.id; });
    var list = ids.map(function (id) { return byId[id]; });
    var listPrice = list.reduce(function (n, p) { return n + p.spec.price; }, 0);
    var set = {
      id: def.id, name: def.name, ko: def.ko, desc: def.desc, ids: ids, books: list,
      listPrice: listPrice, price: Math.floor(listPrice * (1 - def.discount) / 10000) * 10000,
      age: def.age || [Math.min.apply(null, list.map(function (p) { return p.age[0]; })), Math.max.apply(null, list.map(function (p) { return p.age[1]; }))],
      kind: def.kind || (def.series ? 'series' : 'theme')
    };
    set.off = Math.round((1 - set.price / set.listPrice) * 100);
    setById[set.id] = set;
    return set;
  }
  function setsWith(pid) { return SETS.filter(function (s) { return s.ids.indexOf(pid) !== -1; }); }

  // 장바구니 키는 낱권 id 또는 세트 id
  function item(key) {
    var st = setById[key];
    if (st) return { name: st.name, sub: st.ko + ' · ' + st.ids.length + '권', price: st.price, code: 'SET', color: '#1B2420' };
    var p = byId[key];
    if (!p) return null;
    return { name: p.name, sub: ageText(p.age), price: p.spec.price, code: p.code, color: catById[p.cat].color };
  }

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
  var PASTEL = { A: '#DCE8F3', C: '#DDEBDA', E: '#F5E0D8', T: '#E8DFF1', R: '#F6E9C6' };
  function vars(c) { return '--c:' + c.color + ';--soft:' + c.soft + ';--pastel:' + PASTEL[c.letter]; }

  /* 시리즈 문장(紋章): 금박 선화 */
  var EMBLEM = {
    A: '<path d="M12 31c-5-4-6-11-3-17M28 31c5-4 6-11 3-17"/><path d="M9.5 26.5c-2 .2-3.6-.6-4.4-2 1.8-.6 3.5-.2 4.4 2zM8.6 21.5c-1.9-.4-3.2-1.6-3.6-3.2 1.9-.1 3.4.8 3.6 3.2zM9 16.5c-1.6-.9-2.5-2.4-2.4-4 1.8.4 2.9 1.7 2.4 4zM30.5 26.5c2 .2 3.6-.6 4.4-2-1.8-.6-3.5-.2-4.4 2zM31.4 21.5c1.9-.4 3.2-1.6 3.6-3.2-1.9-.1-3.4.8-3.6 3.2zM31 16.5c1.6-.9 2.5-2.4 2.4-4-1.8.4-2.9 1.7-2.4 4z"/><path d="M14.5 20.5l3.8 3.8 7.4-8"/>',
    C: '<path d="M20 12.5c-3.5-2.2-8-2.8-13-2v17c5-.8 9.5-.2 13 2 3.5-2.2 8-2.8 13-2v-17c-5-.8-9.5-.2-13 2zM20 12.5v17"/><path d="M10 15c2.6-.2 5 .2 7 1.2M10 19c2.6-.2 5 .2 7 1.2M23 16.2c2-1 4.4-1.4 7-1.2M23 20.2c2-1 4.4-1.4 7-1.2"/>',
    E: '<path d="M29 7c-8 2-14 9-16 19l-1.5 6.5 4-5c7-2 12-8 13.5-20.5z"/><path d="M13.5 26c3-6 7-11 12-15M10 33h20"/>',
    T: '<circle cx="20" cy="20" r="12"/><path d="M20 6v28M6 20h28"/><path d="M20 11l3 9-3 9-3-9z"/><circle cx="20" cy="20" r="1.4"/>',
    R: '<path d="M7 27h26M10 31h20"/><path d="M12 27a8 8 0 0 1 16 0"/><path d="M20 10v4M11.5 13.5l2.6 2.6M28.5 13.5l-2.6 2.6M6.5 21h3.5M30 21h3.5"/>'
  };
  var CORNER = '<svg viewBox="0 0 20 20"><path d="M1 19V6c0-2.8 2.2-5 5-5h13"/><path d="M4.5 19V8.5c0-2.2 1.8-4 4-4H19"/><circle cx="8.5" cy="8.5" r="1.3"/></svg>';
  function cover(p) {
    var c = catById[p.cat];
    return '<div class="cover cover--' + c.letter + '" style="' + vars(c) + '">' +
      '<span class="cover__spine"></span>' +
      '<span class="cover__frame"><i>' + CORNER + '</i><i>' + CORNER + '</i><i>' + CORNER + '</i><i>' + CORNER + '</i></span>' +
      '<span class="cover__top"><b>Kinderly</b><i>' + p.code + '</i></span>' +
      '<span class="cover__emblem"><svg viewBox="0 0 40 40">' + EMBLEM[c.letter] + '</svg></span>' +
      '<span class="cover__title">' + esc(p.name) + '</span>' +
      '<span class="cover__foot">Ages ' + ageShort(p.age) + '</span>' +
      '</div>';
  }

  /* ---------- Alphabet strip ---------- */
  (function () {
    var tones = ['r', 'y', 'b', 'g'];
    $('#abcRow').innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (L, i) {
      return '<li class="t-' + tones[i % 4] + '" style="--r:' + ((i * 7) % 9 - 4) + 'deg"><b>' + L + '</b>' + L.toLowerCase() + '</li>';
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
        (p.priority === 'top' ? '<span class="star"><b>Best</b>seller</span>' : '') + cover(p) +
      '</button>' +
      '<div class="card__body">' +
        '<span class="card__code">' + p.code + ' · ' + c.ko + '</span>' +
        '<h3 class="card__title"><button data-open="' + p.id + '">' + esc(p.name) + '</button></h3>' +
        '<p class="card__ko">' + esc(p.ko) + '</p>' +
        '<p class="card__age"><span class="age age--' + p.age[0] + '">' + ageText(p.age) + '</span>' + (p.note ? ' <em>· 만 6세부터</em>' : '') + '</p>' +
        '<button class="card__sample" data-sample="' + p.id + '">샘플 10쪽 보기</button>' +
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

  /* ---------- Sets ---------- */
  function spines(st, max) {
    return st.books.slice(0, max).map(function (p, i) {
      return '<i style="--b:' + catById[p.cat].color + ';width:' + (74 + ((i * 37) % 22)) + '%;margin-left:' + ((i * 53) % 9 - 4) + '%"><em>' + p.code + '</em></i>';
    }).join('');
  }
  function renderSets() {
    var order = ['age', 'theme', 'series'];
    var list = SETS.slice().sort(function (a, b) { return order.indexOf(a.kind) - order.indexOf(b.kind); });
    $('#setGrid').innerHTML = list.map(function (st) {
      return '<article class="set' + (st.kind === 'age' ? ' set--age' : '') + '">' +
        '<button class="set__pile" data-set="' + st.id + '" aria-label="' + esc(st.ko) + ' 구성 보기">' + spines(st, 7) + '</button>' +
        '<div class="set__body">' +
          '<p class="set__meta">' + st.ids.length + '권 · ' + ageText(st.age) + '</p>' +
          '<h3><button data-set="' + st.id + '">' + esc(st.ko) + '</button></h3>' +
          '<p class="set__en">' + esc(st.name) + '</p>' +
          '<p class="set__desc">' + esc(st.desc) + '</p>' +
          '<div class="set__foot">' +
            '<div class="set__price"><s>' + won(st.listPrice) + '</s><b>' + won(st.price) + '</b><em>' + st.off + '%</em></div>' +
            '<button class="add" data-add="' + st.id + '">세트 담기</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function openSet(id) {
    var st = setById[id];
    if (!st) return;
    $('#modalBody').innerHTML =
      '<div class="sd">' +
        '<p class="pd__code">' + st.ids.length + '권 세트 · ' + ageText(st.age) + '</p>' +
        '<h2 id="modalTitle">' + esc(st.ko) + '</h2>' +
        '<p class="pd__ko">' + esc(st.name) + '</p>' +
        '<p class="pd__desc">' + esc(st.desc) + '</p>' +
        '<ol class="sd__list">' + st.books.map(function (p) {
          return '<li style="' + vars(catById[p.cat]) + '"><button data-open="' + p.id + '"><i>' + p.code + '</i>' + esc(p.name) + '</button><span>' + won(p.spec.price) + '</span></li>';
        }).join('') + '</ol>' +
        '<div class="sd__sum"><span>낱권 정가 합계</span><s>' + won(st.listPrice) + '</s></div>' +
        '<div class="pd__buy"><div class="set__price"><b>' + won(st.price) + '</b><em>' + st.off + '% 할인</em></div>' +
          '<button class="btn" data-add="' + st.id + '" data-keep>세트 담기</button></div>' +
      '</div>';
    showModal();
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
    var st = setById['set-age-' + age];
    $('#ageSet').innerHTML = '<p>세 단계 9권을 한 번에</p>' +
      '<div class="set__price"><s>' + won(st.listPrice) + '</s><b>' + won(st.price) + '</b><em>' + st.off + '%</em></div>' +
      '<button class="btn btn--block" data-add="' + st.id + '">만 ' + age + '세 세트 담기</button>' +
      '<button class="link-btn" data-set="' + st.id + '">구성 보기</button>';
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
          '<div class="pd__samples"><button class="pd__sample" data-sample="' + p.id + '">샘플 10쪽 미리 보기 <span>→</span></button>' +
          '<a class="pd__pdf" href="' + sampleUrl(p, 'pdf') + '" download>PDF</a></div>' +
        '</div>' +
        (setsWith(p.id).length ? '<div class="pd__related pd__sets"><p>이 책이 들어 있는 세트</p><ul>' +
          setsWith(p.id).map(function (st) {
            return '<li><button data-set="' + st.id + '"><i>' + st.off + '%</i>' + esc(st.ko) + ' · ' + won(st.price) + '</button></li>';
          }).join('') + '</ul></div>' : '') +
        (related.length ? '<div class="pd__related"><p>같은 나이에 같이 많이 보는 책</p><ul>' +
          related.map(function (r) {
            var rc = catById[r.cat];
            return '<li><button data-open="' + r.id + '" style="' + vars(rc) + '"><i>' + r.code + '</i>' + esc(r.name) + '</button></li>';
          }).join('') + '</ul></div>' : '') +
      '</div>';
    showModal();
  }
  function showModal() {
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

  /* ---------- Samples ---------- */
  function sampleUrl(p, ext) { return 'samples/' + p.code + '-' + p.id + '.' + ext; }

  function renderSamples(catId) {
    catId = catId || CATS[0].id;
    var c = catById[catId];
    $('#smpTabs').innerHTML = CATS.map(function (x) {
      var on = x.id === catId;
      return '<button role="tab" aria-selected="' + on + '" class="smp__tab' + (on ? ' is-active' : '') + '" data-smp-tab="' + x.id + '" style="' + vars(x) + '">' +
        '<i>' + x.letter + '</i><span>' + x.ko + '<small>' + x.en + '</small></span><b>' + x.count + '</b></button>';
    }).join('');
    $('#smpIntro').innerHTML = '<p class="smp__series" style="' + vars(c) + '"><i>' + c.letter + '</i>' + c.en + ' Series</p><p>' + c.blurb + '</p>';
    $('#smpList').innerHTML = PRODUCTS.filter(function (p) { return p.cat === catId; }).map(function (p) {
      return '<li style="' + vars(c) + '"><button data-sample="' + p.id + '">' +
        '<span class="smp__code">' + p.code + '</span>' +
        '<span class="smp__name">' + esc(p.name) + '<small>' + esc(p.ko) + ' · ' + ageText(p.age) + '</small></span>' +
        '<span class="smp__go">10쪽 보기</span></button></li>';
    }).join('');
  }

  var sampleId = null, viewerFocus = null;
  function openSample(id) {
    var p = byId[id];
    if (!p) return;
    sampleId = id;
    var v = $('#viewer');
    if (v.hidden) viewerFocus = document.activeElement;
    $('#viewerCode').textContent = p.code;
    $('#viewerTitle').textContent = p.name;
    $('#viewerN').textContent = '1 / 10';
    $('#viewerPdf').href = sampleUrl(p, 'pdf');
    $('#viewerBuy').textContent = '담기 · ' + won(p.spec.price);
    $('#viewerFrame').src = sampleUrl(p, 'html') + '?embed=1';
    v.hidden = false;
    document.body.classList.add('lock');
    $('#viewer .x').focus();
  }
  function closeSample() {
    $('#viewer').hidden = true;
    $('#viewerFrame').src = 'about:blank';
    sampleId = null;
    if ($('#modal').hidden && $('#drawer').hidden) document.body.classList.remove('lock');
    if (viewerFocus) viewerFocus.focus();
  }
  window.addEventListener('message', function (e) {
    if (e.data && e.data.kinderlyPage && sampleId) $('#viewerN').textContent = e.data.kinderlyPage + ' / 10';
  });
  $('#viewerBuy').addEventListener('click', function () { if (sampleId) addToCart(sampleId); });

  /* ---------- Cart ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem('kinderly-cart')) || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem('kinderly-cart', JSON.stringify(cart)); } catch (e) { /* ignore */ }
  }
  function cartCount() {
    return Object.keys(cart).reduce(function (n, k) { return item(k) ? n + cart[k] : n; }, 0);
  }
  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    save();
    updateCart();
    toast(item(id).name + ' — 장바구니에 담았어요');
  }
  function updateCart() {
    $('#cartCount').textContent = cartCount();
    var ids = Object.keys(cart).filter(function (k) { return item(k); });
    var total = 0;
    if (!ids.length) {
      $('#cartItems').innerHTML = '<p class="drawer__empty">아직 담은 책이 없어요.</p>';
    } else {
      $('#cartItems').innerHTML = ids.map(function (id) {
        var it = item(id);
        total += it.price * cart[id];
        return '<div class="line" style="--c:' + it.color + '">' +
          '<span class="line__spine">' + it.code + '</span>' +
          '<div><div class="line__name">' + esc(it.name) + '</div>' +
            '<div class="line__price">' + won(it.price) + ' · ' + esc(it.sub) + '</div>' +
            '<div class="qty"><button data-dec="' + id + '" aria-label="하나 빼기">−</button><span>' + cart[id] + '</span><button data-inc="' + id + '" aria-label="하나 더">+</button></div>' +
          '</div>' +
          '<button class="line__rm" data-rm="' + id + '">빼기</button>' +
        '</div>';
      }).join('');
    }
    var n = cartCount();
    var ship = n === 0 || total >= SHIP.freeOver ? 0 : SHIP.fee;
    $('#cartSub').textContent = won(total);
    $('#cartShip').textContent = n === 0 ? '—' : ship ? won(ship) : '무료';
    $('#cartTotal').textContent = won(total + ship);
    var left = SHIP.freeOver - total;
    $('#cartBundle').innerHTML = n === 0 ? '' : left > 0
      ? '<b>' + won(left) + '</b> 더 담으면 무료배송이에요.<span class="bar"><i style="width:' + Math.round(total / SHIP.freeOver * 100) + '%"></i></span>'
      : '무료배송으로 보내 드려요.';
    $('#checkout').disabled = n === 0;
    renderGrid();
  }
  function openCart() {
    orderView('cart');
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
    var t = e.target.closest('[data-sample],[data-open],[data-set],[data-add],[data-inc],[data-dec],[data-rm],[data-close],[data-close-cart],[data-close-viewer],[data-smp-tab]');
    if (!t) return;
    var d = t.dataset;
    if (d.sample) openSample(d.sample);
    else if (t.hasAttribute('data-close-viewer')) closeSample();
    else if (d.smpTab) renderSamples(d.smpTab);
    else if (d.open) openProduct(d.open);
    else if (d.set) openSet(d.set);
    else if (d.add) {
      addToCart(d.add);
      if (t.hasAttribute('data-keep') && byId[d.add]) t.textContent = '한 권 더 담기';
    }
    else if (d.inc) { cart[d.inc]++; save(); updateCart(); }
    else if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; save(); updateCart(); }
    else if (d.rm) { delete cart[d.rm]; save(); updateCart(); }
    else if (t.hasAttribute('data-close')) closeModal();
    else if (t.hasAttribute('data-close-cart')) closeCart();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#viewer').hidden) closeSample();
    else if (!$('#modal').hidden) closeModal();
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

  /* ---------- Formspree ---------- */
  var FORM_ID = window.KINDERLY_FORMSPREE_ID;
  function sendForm(form) {
    if (!FORM_ID) return Promise.reject(new Error('문의 접수 준비 중이에요. 잠시 뒤 다시 시도해 주세요.'));
    return fetch('https://formspree.io/f/' + FORM_ID, {
      method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.ok) return d;
        var msg = d.errors && d.errors.length ? d.errors.map(function (x) { return x.message; }).join(' ') : '';
        throw new Error(msg || '보내지 못했어요. 잠시 뒤 다시 시도해 주세요.');
      });
    }, function () { throw new Error('인터넷 연결을 확인하고 다시 시도해 주세요.'); });
  }
  function firstInvalid(form) {
    return $$('input, textarea', form).filter(function (el) { return !el.checkValidity(); })[0];
  }

  function orderLines() {
    var total = 0;
    var lines = Object.keys(cart).filter(function (k) { return item(k); }).map(function (id) {
      var it = item(id), sum = it.price * cart[id];
      total += sum;
      return { code: it.code, name: it.name, qty: cart[id], sum: sum };
    });
    var ship = !lines.length || total >= SHIP.freeOver ? 0 : SHIP.fee;
    return { lines: lines, total: total + ship, ship: ship };
  }
  function orderView(v) {
    $('#cartItems').hidden = v !== 'cart';
    $('.drawer__foot').hidden = v !== 'cart';
    $('#orderForm').hidden = v !== 'form';
    $('#orderDone').hidden = v !== 'done';
    $('#cartTitle').textContent = v === 'cart' ? '장바구니' : '주문 문의';
  }
  $('#checkout').addEventListener('click', function () {
    var o = orderLines();
    if (!o.lines.length) return;
    $('#orderSum').innerHTML = o.lines.map(function (l) {
      return '<li><span>' + esc(l.code) + ' ' + esc(l.name) + ' × ' + l.qty + '</span><b>' + won(l.sum) + '</b></li>';
    }).join('') + '<li class="tot"><span>합계' + (o.ship ? ' (배송비 ' + won(o.ship) + ' 포함)' : ' · 무료배송') + '</span><b>' + won(o.total) + '</b></li>';
    $('#orderText').value = o.lines.map(function (l) {
      return l.code + ' ' + l.name + ' x ' + l.qty + ' = ' + won(l.sum);
    }).join('\n') + (o.ship ? '\n배송비 ' + won(o.ship) : '\n무료배송');
    $('#orderTotal').value = won(o.total);
    $('#orderErr').textContent = '';
    orderView('form');
    $('#orderForm input[name=name]').focus();
  });
  $('#orderBack').addEventListener('click', function () { orderView('cart'); $('#checkout').focus(); });
  $('#orderForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, bad = firstInvalid(f), btn = $('#orderSubmit');
    if (bad) {
      $('#orderErr').textContent = bad.type === 'checkbox' ? '개인정보 수집에 동의해 주세요.'
        : bad.type === 'email' && bad.value ? '이메일 주소를 확인해 주세요.' : '* 표시한 칸을 채워 주세요.';
      bad.focus();
      return;
    }
    $('#orderSubject').value = '[Kinderly] 주문 문의 · ' + f.name.value + (f.organization.value ? ' (' + f.organization.value + ')' : '') + ' · ' + $('#orderTotal').value;
    btn.disabled = true; btn.textContent = '보내는 중…';
    $('#orderErr').textContent = '';
    sendForm(f).then(function () {
      f.reset();
      cart = {}; save(); updateCart();
      orderView('done');
      $('#orderDone .btn').focus();
    }, function (err) {
      $('#orderErr').textContent = err.message;
    }).then(function () { btn.disabled = false; btn.textContent = '문의 보내기'; });
  });

  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, bad = firstInvalid(f), btn = $('button', f);
    if (bad) { toast('이메일 주소를 확인해 주세요.'); bad.focus(); return; }
    btn.disabled = true;
    sendForm(f).then(function () {
      f.reset();
      toast('알림 신청이 완료됐어요. 새 책이 나오면 메일로 알려 드릴게요.');
    }, function (err) { toast(err.message); }).then(function () { btn.disabled = false; });
  });

  /* ---------- Init ---------- */
  [4, 5, 6].forEach(function (age) {
    var ids = [];
    ROADMAP[age].forEach(function (s) { ids = ids.concat(s.ids); });
    SETS.push(makeSet({ id: 'set-age-' + age, kind: 'age', discount: 0.15, ids: ids, age: [age, age],
      name: 'Age ' + age + ' Starter Set', ko: '만 ' + age + '세 로드맵 세트',
      desc: '나이별로 보기의 세 단계 ' + ids.length + '권을 순서대로 담았습니다.' }));
  });
  window.KINDERLY_SETS.forEach(function (def) { SETS.push(makeSet(def)); });
  renderSeries();
  renderSamples();
  renderSets();
  renderRoadmap(4);
  updateCart();
})();
