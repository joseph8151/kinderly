/* Kinderly 홈 */
(function () {
  'use strict';
  var K = window.Kinderly, A = window.KinderlyArt, $ = K.$, $$ = K.$$, esc = A.esc;
  var CFG = K.CFG;
  var state = { age: 'all', cat: 'all' };

  /* ---------- 히어로 ---------- */
  var heroBook = K.bookById['math-number'];
  $('#heroTicks').innerHTML = ['전 상품 무료 제본', '전 상품 무료 배송', '풀컬러 PDF 원본 제공', '아이 이름 맞춤형 표지'].map(function (t) {
    return '<li>' + A.ui('check') + t + '</li>';
  }).join('');
  function leaf(cls, fill) { return '<svg class="stage__leaf ' + cls + '" viewBox="0 0 100 100" aria-hidden="true">' + A.ico('leaf', 0, 0, 100, fill) + '</svg>'; }
  function renderHero(name) {
    $('#heroStage').innerHTML = leaf('stage__leaf--l', A.C.pista) + leaf('stage__leaf--r', A.C.pista2) +
      '<div class="stage__book">' + A.cover(heroBook, K.catById[heroBook.cat], { name: name }) + '</div>' +
      '<svg class="stage__pencil" viewBox="0 0 100 100" aria-hidden="true">' + A.ico('pencil', 0, 0, 100, A.C.butter) + '</svg>';
  }
  renderHero('');
  $('#heroName').addEventListener('input', function (e) { renderHero(e.target.value); });

  /* ---------- 혜택 ---------- */
  var BEN = [
    ['pdf', '풀컬러 PDF 원본', '주문하신 교재의 풀컬러 PDF를 이메일로 보내 드립니다.'],
    ['print', '흑백 내지 무료 인쇄', '학습용 내지를 선명한 흑백으로 인쇄해 드립니다.'],
    ['cover', '고급 컬러 표지', '표지는 컬러로 인쇄해 무료로 제작합니다.'],
    ['spring', '스프링 제본', '활짝 펼쳐져 쓰기 편한 스프링 제본을 무료로 드립니다.'],
    ['truck', '국내 무료 배송', '모든 주문을 배송비 없이 보내 드립니다.'],
    ['name', '아이 이름 맞춤 표지', '원하시면 아이 이름을 표지에 넣어 드립니다.'],
    ['repeat', '개인 학습용 반복 출력', 'PDF는 가정에서 필요한 만큼 다시 출력하실 수 있습니다.']
  ];
  $('#benefitList').innerHTML = BEN.map(function (b) {
    return '<li class="benefit">' + A.ui(b[0]) + '<h3>' + b[1] + '</h3><p>' + b[2] + '</p></li>';
  }).join('') + '<li class="benefit benefit--wide">' + A.ui('shield') + '<div><h3>풀컬러 인쇄는 선택 사항입니다</h3><p>흑백 제본만으로 학습할 수 있도록 만들고, 컬러는 원하실 때만 더합니다.</p></div></li>';

  /* ---------- 카테고리 ---------- */
  $('#catList').innerHTML = K.CATS.map(function (c) {
    return '<li><button type="button" class="cat" data-cat="' + c.id + '"><span class="cat__ic" style="--tone:' + c.tone + '">' + A.ui(c.id) + '</span><b>' + esc(c.name) + '</b><small>' + esc(c.en) + '</small></button></li>';
  }).join('');
  $('#catChips').innerHTML = '<button type="button" class="chip is-on" data-chip="all">전체 분야</button>' + K.CATS.map(function (c) {
    return '<button type="button" class="chip" data-chip="' + c.id + '">' + esc(c.name) + '</button>';
  }).join('');

  /* ---------- 교재 목록 ---------- */
  var minPrice = Math.min.apply(null, K.PAGE_COUNTS.map(function (p) { return CFG.prices[p]; }));
  function card(b) {
    var c = K.catById[b.cat], url = 'product.html?id=' + b.id;
    return '<article class="card">' +
      '<a class="card__cover" href="' + url + '" aria-label="' + esc(b.title) + ' 자세히 보기">' + A.cover(b, c) + '</a>' +
      '<div class="card__body">' +
        '<span class="card__cat">' + esc(c.name) + '</span>' +
        '<h3 class="card__title"><a href="' + url + '">' + esc(b.title) + '</a></h3>' +
        '<span class="card__meta">' + A.ageText(b.ages) + ' · 50~500쪽</span>' +
        '<span class="card__price">' + K.won(minPrice) + '부터<small>무료 제본</small></span>' +
      '</div>' +
      '<button type="button" class="card__peek" data-peek="' + b.id + '">미리보기</button>' +
    '</article>';
  }
  function renderGrid() {
    var list = K.BOOKS.filter(function (b) {
      if (state.cat !== 'all' && b.cat !== state.cat) return false;
      if (state.age === 'kids' && b.ages[0] > 7) return false;
      if (state.age === 'school' && b.ages[1] < 8) return false;
      return true;
    });
    $('#bookGrid').innerHTML = list.map(card).join('');
    $('#bookEmpty').hidden = list.length > 0;
    $('#bookCount').textContent = list.length + '권';
  }
  function setCat(id, scroll) {
    state.cat = id;
    $$('#catChips .chip').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-chip') === id); });
    renderGrid();
    if (scroll) $('#books').scrollIntoView({ behavior: 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cat],[data-chip],[data-age],[data-peek],[data-mode]');
    if (!t) return;
    if (t.hasAttribute('data-cat')) setCat(t.getAttribute('data-cat'), true);
    else if (t.hasAttribute('data-chip')) setCat(t.getAttribute('data-chip'));
    else if (t.hasAttribute('data-age')) {
      state.age = t.getAttribute('data-age');
      $$('#ageSeg button').forEach(function (b) { b.classList.toggle('is-on', b === t); });
      renderGrid();
    } else if (t.hasAttribute('data-peek')) K.openViewer(K.bookById[t.getAttribute('data-peek')], { start: 1 });
    else if (t.hasAttribute('data-mode')) {
      $$('#demoToggle button').forEach(function (b) { b.classList.toggle('is-on', b === t); });
      $('#demoPage').classList.toggle('bw', t.getAttribute('data-mode') === 'bw');
    }
  });
  var qCat = new URLSearchParams(location.search).get('cat');
  if (qCat && K.catById[qCat]) state.cat = qCat;
  setCat(state.cat);

  /* ---------- 가격표 ---------- */
  $('#priceTable tbody').innerHTML = K.PAGE_COUNTS.map(function (p) {
    var bw = K.quote(p, 'bw'), col = K.quote(p, 'color');
    return '<tr><td><b>' + p + '</b>쪽<small>하루 2쪽 · 약 ' + K.weeks(p) + '주</small></td>' +
      '<td class="base">' + K.won(bw.total) + '</td><td class="add">+' + K.won(col.add) + '</td><td class="tot">' + K.won(col.total) + '</td></tr>';
  }).join('');
  var d = CFG.defaultPages;
  $('#bindCards').innerHTML = [
    ['pdf', 'PDF 원본만 받기', '실물 없이 풀컬러 PDF만 이메일로 받습니다. 판매가는 같습니다.', '판매가 동일'],
    ['bw', '흑백 인쇄 + 무료 제본', '흑백 내지, 컬러 표지, 스프링 제본, 배송까지 추가 비용 없이 받습니다.', '기본 선택'],
    ['color', '풀컬러 인쇄 + 제본', '내지까지 풀컬러로 인쇄합니다. ' + d + '쪽 기준 +' + K.won(CFG.colorAddon[d]) + '입니다.', '추가 비용']
  ].map(function (x) {
    return '<div class="bind-card' + (x[0] === 'bw' ? ' bind-card--on' : '') + '"><div><span class="bind-card__tag">' + x[3] + '</span><h3 style="margin-top:10px">' + x[1] + '</h3><p>' + x[2] + '</p></div></div>';
  }).join('');

  /* ---------- 흑백 데모 ---------- */
  var demoBook = K.bookById['math-shape'];
  $('#demoPage').innerHTML = A.previews(demoBook, K.catById[demoBook.cat])[1];
})();
