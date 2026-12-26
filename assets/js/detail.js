/* Kinderly 상품 상세 + 주문서 */
(function () {
  'use strict';
  var K = window.Kinderly, A = window.KinderlyArt, $ = K.$, $$ = K.$$, esc = A.esc, won = K.won, CFG = K.CFG;
  var params = new URLSearchParams(location.search);
  var st = {
    book: K.bookById[params.get('id')] || K.BOOKS[0],
    level: null,
    pages: K.PAGE_COUNTS.indexOf(Number(params.get('pages'))) > -1 ? Number(params.get('pages')) : CFG.defaultPages,
    binding: 'bw',
    name: '',
    gal: 0,
    mode: 'color'
  };

  /* ---------- 주문서 고정 옵션 ---------- */
  $('#fBook').innerHTML = K.CATS.map(function (c) {
    return '<optgroup label="' + esc(c.name) + '">' + K.BOOKS.filter(function (b) { return b.cat === c.id; }).map(function (b) {
      return '<option value="' + b.id + '">' + esc(b.title) + ' (' + A.ageText(b.ages) + ')</option>';
    }).join('') + '</optgroup>';
  }).join('');
  $('#fPages').innerHTML = K.PAGE_COUNTS.map(function (p) {
    return '<label class="opt"><input type="radio" name="페이지수" value="' + p + '쪽"' + (p === st.pages ? ' checked' : '') + ' data-pages="' + p + '"><span><b>' + p + '쪽</b><span class="amt">' + won(CFG.prices[p]) + '</span><small>약 ' + K.weeks(p) + '주 분량</small></span></label>';
  }).join('');
  var BIND = [
    ['pdf', 'PDF 원본만 받기', '풀컬러 PDF를 이메일로 받습니다. 실물 배송 없음'],
    ['bw', '흑백 인쇄 + 무료 제본', '흑백 내지 · 컬러 표지 · 스프링 제본 · 무료 배송'],
    ['color', '풀컬러 인쇄 + 제본', '내지까지 풀컬러 인쇄 · 컬러 표지 · 스프링 제본']
  ];
  $('#fBinding').innerHTML = BIND.map(function (b) {
    return '<label class="opt opt--bind"><input type="radio" name="제본방식" value="' + b[1] + '" data-binding="' + b[0] + '"' + (b[0] === st.binding ? ' checked' : '') + '><span><span class="dotr"></span>' +
      '<span class="txt"><b>' + b[1] + (b[0] === 'bw' ? '<span class="badge">기본 선택</span>' : '') + '</b><small>' + b[2] + '</small></span>' +
      '<span class="px" data-px="' + b[0] + '"></span></span></label>';
  }).join('');
  $('#payNote').textContent = CFG.paymentNote;

  /* ---------- 교재 바꾸기 ---------- */
  function renderBook() {
    var b = st.book, c = K.catById[b.cat];
    document.title = b.title + ' | Kinderly';
    $('#fBook').value = b.id;
    $('#crumbs').innerHTML = '<a href="./">홈</a><span><a href="./?cat=' + c.id + '#books">' + esc(c.name) + '</a></span><span aria-current="page">' + esc(b.title) + '</span>';
    $('#pdCat').textContent = c.name;
    $('#pdTitle').textContent = b.title;
    $('#pdEn').textContent = b.en;
    $('#pdMeta').innerHTML = '<span class="pill pill--g">' + A.ageText(b.ages) + '</span><span class="pill">50~500쪽 선택</span><span class="pill">흑백 인쇄 최적화</span>';
    $('#pdDesc').textContent = b.desc;
    $('#pdFrom').innerHTML = '<b>' + won(CFG.prices[K.PAGE_COUNTS[0]]) + '</b><span>부터 · ' + K.PAGE_COUNTS[0] + '쪽 기준, 무료 제본·무료 배송</span>';
    $('#pdIncl').innerHTML = ['풀컬러 PDF 원본', '흑백 내지 무료 인쇄', '고급 컬러 표지', '스프링 제본', '국내 무료 배송', '아이 이름 표지 무료'].map(function (t) { return '<li>' + A.ui('check') + t + '</li>'; }).join('');

    var lv = A.levels(b);
    if (!st.level || !lv.some(function (l) { return l.id === st.level; })) st.level = lv[0].id;
    $('#fLevels').innerHTML = lv.map(function (l) {
      return '<label class="opt"><input type="radio" name="연령난이도" value="' + l.label + ' · ' + l.step + '" data-level="' + l.id + '"' + (l.id === st.level ? ' checked' : '') + '><span><b>' + l.label + '</b><small>' + l.step + '</small></span></label>';
    }).join('');

    $('#aboutDesc').textContent = b.desc + ' ' + c.blurb;
    $('#aboutUnits').innerHTML = b.units.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('');
    var pv = A.previews(b, c);
    $('#prevPages').innerHTML = [A.cover(b, c, { name: st.name })].concat(pv).map(function (s, i) {
      return '<button type="button" data-open="' + i + '" aria-label="' + (i ? '본문 ' + [4, 12][i - 1] + '쪽' : '표지') + ' 크게 보기">' + s + '</button>';
    }).join('') + pv.map(function (s, i) { return '<button type="button" data-open="' + (i + 1) + '" data-open-mode="bw" aria-label="흑백으로 크게 보기" class="bw">' + s + '</button>'; }).join('');

    var rel = K.BOOKS.filter(function (x) { return x.id !== b.id && x.cat === b.cat; })
      .concat(K.BOOKS.filter(function (x) { return x.cat !== b.cat && x.ages[0] <= b.ages[1] && x.ages[1] >= b.ages[0]; })).slice(0, 4);
    $('#related').innerHTML = rel.map(function (x) {
      var xc = K.catById[x.cat];
      return '<article class="card"><a class="card__cover" href="product.html?id=' + x.id + '">' + A.cover(x, xc) + '</a><div class="card__body"><span class="card__cat">' + esc(xc.name) + '</span><h3 class="card__title"><a href="product.html?id=' + x.id + '">' + esc(x.title) + '</a></h3><span class="card__meta">' + A.ageText(x.ages) + '</span></div></article>';
    }).join('');

    st.gal = 0;
    renderGallery();
  }

  /* ---------- 미리보기 ---------- */
  function galItems() {
    var c = K.catById[st.book.cat];
    return [{ svg: A.cover(st.book, c, { name: st.name }), label: '표지' }].concat(A.previews(st.book, c).map(function (s, i) { return { svg: s, label: '본문 ' + [4, 12][i] + '쪽' }; }));
  }
  function renderGallery() {
    var items = galItems();
    $('#galMain').innerHTML = items[st.gal].svg + '<span class="gallery__tag">' + items[st.gal].label + (st.mode === 'bw' ? ' · 흑백 인쇄' : '') + '</span><button type="button" class="gallery__zoom" data-zoom>크게 보기</button>';
    $('#galMain').classList.toggle('bw', st.mode === 'bw');
    $('#galThumbs').innerHTML = items.map(function (it, i) {
      return '<button type="button" class="thumb' + (i === st.gal ? ' is-on' : '') + (st.mode === 'bw' ? ' bw' : '') + '" data-gal="' + i + '" aria-label="' + it.label + ' 보기">' + it.svg + '<small>' + it.label + '</small></button>';
    }).join('');
  }

  /* ---------- 금액 ---------- */
  function update() {
    var q = K.quote(st.pages, st.binding), b = st.book;
    $$('[data-px]').forEach(function (el) {
      var k = el.getAttribute('data-px'), add = K.quote(st.pages, k).add;
      el.className = 'px' + (add ? ' plus' : '');
      el.textContent = k === 'color' ? '+' + won(add) : k === 'bw' ? '무료' : '추가 없음';
    });
    var pdf = st.binding === 'pdf';
    $('#addrBox').hidden = pdf;
    $('#fAddr').required = !pdf;
    $('#pdfNote').classList.toggle('on', pdf);
    $('#step6Title').textContent = pdf ? '받으실 분 정보' : '배송지 입력';
    var lv = A.levels(b).filter(function (l) { return l.id === st.level; })[0];
    var rows = [
      ['교재', b.title], ['연령·난이도', lv.label + ' · ' + lv.step], ['페이지 수', st.pages + '쪽'], ['제본 방식', K.BINDINGS[st.binding].label],
      ['아이 이름', st.name ? st.name + ' (표지 무료)' : '넣지 않음'], ['판매가', won(q.base)]
    ];
    var html = rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') +
      '<dt>풀컬러 인쇄</dt><dd' + (q.add ? ' class="plus"' : '') + '>' + (q.add ? '+' + won(q.add) : '선택 안 함') + '</dd>' +
      '<dt>배송비</dt><dd>' + (pdf ? '배송 없음' : q.ship ? won(q.ship) : '무료') + '</dd>' +
      '<div class="tot"><span>총 결제 금액</span><b>' + won(q.total) + '</b></div>';
    $('#fSum').innerHTML = html;
    $('#fSubmit').textContent = won(q.total) + ' 주문하기';
    $('#bbSel').textContent = st.pages + '쪽 · ' + K.BINDINGS[st.binding].short + (q.add ? ' (+' + won(q.add) + ')' : '');
    $('#bbTotal').textContent = won(q.total);
    $('#fCode').value = b.id;
    $('#fBookTitle').value = b.title + ' (' + K.catById[b.cat].name + ')';
    $('#fBase').value = won(q.base);
    $('#fAdd').value = q.add ? won(q.add) : '0원';
    $('#fShip').value = pdf ? '배송 없음' : q.ship ? won(q.ship) : '무료';
    $('#fTotal').value = won(q.total);
    $('#fSubject').value = '[Kinderly 주문] ' + b.title + ' · ' + st.pages + '쪽 · ' + K.BINDINGS[st.binding].short + ' · ' + won(q.total);
    $$('#pdPrice tbody tr').forEach(function (tr) { tr.classList.toggle('is-sel', Number(tr.getAttribute('data-p')) === st.pages); });
    return html;
  }
  $('#pdPrice tbody').innerHTML = K.PAGE_COUNTS.map(function (p) {
    var bw = K.quote(p, 'bw'), col = K.quote(p, 'color');
    return '<tr data-p="' + p + '"><td><b>' + p + '</b>쪽</td><td class="base">' + won(bw.base) + '</td><td class="add">+' + won(col.add) + '</td><td class="tot">' + won(col.total) + '</td></tr>';
  }).join('');

  /* ---------- 이벤트 ---------- */
  $('#order').addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'fBook') {
      st.book = K.bookById[t.value];
      history.replaceState(null, '', '?id=' + st.book.id);
      renderBook();
    } else if (t.hasAttribute('data-level')) st.level = t.getAttribute('data-level');
    else if (t.hasAttribute('data-pages')) st.pages = Number(t.getAttribute('data-pages'));
    else if (t.hasAttribute('data-binding')) st.binding = t.getAttribute('data-binding');
    update();
  });
  $('#fName').addEventListener('input', function (e) {
    st.name = e.target.value.trim();
    if (st.gal !== 0) st.gal = 0;
    renderGallery();
    var first = $('#prevPages button');
    if (first) first.innerHTML = A.cover(st.book, K.catById[st.book.cat], { name: st.name });
    update();
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-gal],[data-gmode],[data-zoom],[data-open]');
    if (!t) {
      if (e.target.closest('#galMain')) K.openViewer(st.book, { start: st.gal, name: st.name, mode: st.mode });
      return;
    }
    if (t.hasAttribute('data-gal')) { st.gal = Number(t.getAttribute('data-gal')); renderGallery(); }
    else if (t.hasAttribute('data-gmode')) {
      st.mode = t.getAttribute('data-gmode');
      $$('#galToggle button').forEach(function (b) { b.classList.toggle('is-on', b === t); });
      renderGallery();
    } else if (t.hasAttribute('data-zoom')) K.openViewer(st.book, { start: st.gal, name: st.name, mode: st.mode });
    else if (t.hasAttribute('data-open')) K.openViewer(st.book, { start: Number(t.getAttribute('data-open')), name: st.name, mode: t.getAttribute('data-open-mode') || 'color' });
  });

  /* ---------- 제출 ---------- */
  function invalid() {
    return $$('#order input[required], #order textarea[required]').filter(function (el) {
      var ok = el.closest('[hidden]') ? true : el.checkValidity();
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return !ok;
    });
  }
  $('#order').addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = invalid(), err = $('#fErr'), btn = $('#fSubmit');
    if (bad.length) {
      var el = bad[0];
      err.textContent = el.type === 'checkbox' ? '주문 내용 확인 및 개인정보 수집에 동의해 주세요.'
        : el.type === 'email' && el.value ? '이메일 주소 형식을 확인해 주세요.' : '* 표시된 항목을 입력해 주세요.';
      el.focus();
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    err.textContent = '';
    var html = update();
    btn.disabled = true;
    btn.textContent = '주문서를 보내는 중…';
    K.sendForm(e.target).then(function () {
      $('#order').hidden = true;
      $('#doneSum').innerHTML = html;
      $('#doneNote').textContent = CFG.paymentNote;
      $('#done').hidden = false;
      $('#buybar').hidden = true;
      document.body.classList.remove('has-buybar');
      $('#done').focus();
      $('#done').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, function (er) {
      err.textContent = er.message;
    }).then(function () { btn.disabled = false; update(); });
  });

  /* ---------- 모바일 하단 바 ---------- */
  var s7Visible = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      s7Visible = en[0].isIntersecting;
      $('#bbGo').textContent = s7Visible ? '주문하기' : '주문서 작성';
    }, { threshold: 0.25 }).observe($('#step7'));
  }
  $('#bbGo').addEventListener('click', function () {
    if (s7Visible) { $('#order').requestSubmit ? $('#order').requestSubmit() : $('#fSubmit').click(); return; }
    var inForm = $('#order').getBoundingClientRect().top < 120;
    $(inForm ? '#step7' : '#order').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  renderBook();
  update();
})();
