/* Kinderly 샘플북 PDF 생성기
   사용법: node tools/samples/build.js [book-id ...]
   결과: samples/<code>-<book-id>.pdf (10쪽: 표지, 소개, 활동 7쪽, 정답)
         samples/<code>-<book-id>.html (홈페이지 안에서 보는 화면용 샘플) */
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..', '..');
global.window = {};
require(path.join(__dirname, 'legacy-products.js')); // 이전 카탈로그(50권) 데이터
const CATS = window.KINDERLY_CATEGORIES, PRODUCTS = window.KINDERLY_PRODUCTS, SPECS = window.KINDERLY_SPECS;
const { A, seed } = require('./activities');
const { icon } = require('./icons');
const BOOKS = require('./books');

const catById = Object.fromEntries(CATS.map(c => [c.id, c]));
const seq = {};
PRODUCTS.forEach(p => { const c = catById[p.cat]; seq[p.cat] = (seq[p.cat] || 0) + 1; p.code = c.letter + '-' + String(seq[p.cat]).padStart(2, '0'); });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ageText = a => a[0] === a[1] ? `만 ${a[0]}세` : `만 ${a[0]}~${a[1]}세`;
const ageEn = a => a[0] === a[1] ? `Age ${a[0]}` : `Ages ${a[0]}–${a[1]}`;
const ASSESS_NOTE = 'Star, MAP Growth, WIDA, CAT4, NGRT, DIBELS, i-Ready, Cambridge 등은 각 소유자의 상표입니다. 이 책은 해당 평가의 공개된 영역과 형식을 참고해 만든 독립 연습 교재이며, 평가 기관과 제휴하거나 승인을 받지 않았습니다. 실제 평가 문항을 옮기지 않았습니다.';

const SERIES_TIPS = {
  assessment: ['실제 평가처럼 조용한 곳에서 한 번에 한 쪽씩 풀게 하세요.', '틀린 문항은 바로 고치지 말고, 다 푼 뒤 함께 다시 봅니다.', '정답보다 “문제를 끝까지 읽는 습관”을 칭찬해 주세요.'],
  curriculum: ['학교에서 배우는 단원 순서대로 구성했습니다. 학교 진도에 맞춰 골라 풀어도 됩니다.', '영어 지시문은 부모님이 먼저 읽어 주고, 아이가 따라 읽게 하세요.', '활동 뒤에는 오늘 배운 단어로 한 문장을 말해 보게 하세요.'],
  english: ['소리 내어 말하는 활동이 많습니다. 조용히 풀기보다 크게 읽게 하세요.', '하루 2쪽 이하로, 짧고 자주 하는 편이 효과적입니다.', '틀린 발음은 고쳐 주기보다 올바른 발음으로 한 번 더 말해 주세요.'],
  cognitive: ['답보다 “왜 그렇게 생각했어?”라는 질문이 더 중요합니다.', '어려운 문제는 블록, 종이, 거울처럼 손으로 만질 수 있는 물건으로 바꿔 보세요.', '한 문제에 3분 이상 막히면 힌트를 주고 넘어가도 괜찮습니다.'],
  readiness: ['정해진 시간에 매일 조금씩 하는 습관을 만드는 책입니다.', '끝낸 쪽에는 별을 색칠해 성취감을 느끼게 해 주세요.', '주말에는 한 주 동안 푼 쪽을 함께 넘겨 보며 칭찬해 주세요.']
};

const RING = {
  assessment: ['pencil', 'book', 'star', 'ruler', 'apple', 'bell', 'crayon', 'watch'],
  curriculum: ['book', 'ruler', 'leaf', 'sun', 'apple', 'flower', 'house', 'sprout'],
  english: ['book', 'cat', 'hat', 'fish', 'kite', 'bee', 'apple', 'pen'],
  cognitive: ['box', 'key', 'magnet', 'rocket', 'crown', 'star', 'ball', 'ruler'],
  readiness: ['bag', 'sun', 'bus', 'crayon', 'house', 'snowman', 'apple', 'kite']
};

/* 정식본 100쪽 안에서 샘플 활동이 놓이는 자리: 활동의 영역(skill)을 단원으로 묶는다 */
function plan(acts) {
  const units = [];
  acts.forEach((a, i) => {
    let u = units.find(x => x.title === a.skill);
    if (!u) units.push(u = { title: a.skill, acts: [] });
    u.acts.push(i);
  });
  const first = 5, last = 92, span = (last - first + 1) / units.length;
  const pageOf = [];
  units.forEach((u, k) => {
    u.no = k + 1;
    u.from = Math.round(first + k * span);
    u.to = Math.round(first + (k + 1) * span) - 1;
    const room = u.to - u.from - 1;
    u.acts.forEach((ai, j) => { pageOf[ai] = u.from + 1 + Math.round(room * (j + 1) / (u.acts.length + 1)); });
    u.pages = u.acts.map(ai => pageOf[ai]);
  });
  const unitOf = [];
  units.forEach(u => u.acts.forEach(ai => { unitOf[ai] = u; }));
  return { units, pageOf, unitOf };
}

function pageFrame(p, cat, n, a, pl) {
  const u = pl.unitOf[n - 1], bp = pl.pageOf[n - 1];
  return `<section class="page sheet" style="--c:${cat.color};--soft:${cat.soft}">
    <header class="ph"><span class="ph-code">${p.code}</span><span class="ph-title">${esc(p.name)}</span><span class="ph-name">Name <i></i></span></header>
    <div class="act-head"><span class="act-no">${n}</span><div class="act-tt"><p class="act-skill">Unit ${u.no} · ${esc(a.skill)}</p><h2>${esc(a.title)}</h2></div><div class="act-bp"><small>Book page</small><b>${bp}</b><i>of 100</i></div></div>
    <div class="act-prog"><span style="width:${bp}%"></span>${pl.units.map(x => `<em style="left:${x.from}%"></em>`).join('')}</div>
    <p class="act-en">${a.en}</p>
    <p class="act-kr"><b>부모님께</b>${esc(a.kr)}</p>
    <div class="act-body">${a.body}</div>
    <footer class="pf"><span>Kinderly · Sample ${n + 2} / 10</span><span class="pn">${bp}</span><span class="selfcheck">How did I do? ${icon('star', 16)}${icon('star', 16)}${icon('star', 16)}</span></footer>
  </section>`;
}

function coverArt(p, book) {
  const ring = RING[p.cat].filter(x => x !== book.emblem).slice(0, 8);
  const R = 37;
  return `<div class="cv-art"><svg class="cv-orbit" viewBox="0 0 100 100"><circle cx="50" cy="50" r="${R}" fill="none" stroke="currentColor" stroke-width=".25" stroke-dasharray=".8 1.6"/><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width=".18"/></svg>
    <div class="cv-core">${icon(book.emblem || 'book', 120)}</div>
    ${ring.map((k, i) => { const a = -Math.PI / 2 + i * Math.PI / 4; return `<div class="cv-sat" style="left:${50 + Math.cos(a) * R}%;top:${50 + Math.sin(a) * R}%">${icon(k, 40)}</div>`; }).join('')}
  </div>`;
}

function cover(p, cat, book) {
  return `<section class="page cover" style="--c:${cat.color}">
    <div class="cv-frame"></div>
    <div class="cv-top"><span>Kinderly</span><i>${cat.en} Series · ${p.code}</i></div>
    ${coverArt(p, book)}
    <h1 class="cv-title">${esc(p.name)}</h1>
    <p class="cv-ko">${esc(p.ko)}</p>
    <div class="cv-rule"></div>
    <p class="cv-age">${ageEn(p.age)}</p>
    <div class="cv-bottom"><span>Sample Edition · 10 of 100 pages</span><span>kinderlyprep.com</span></div>
    <span class="cv-ribbon">SAMPLE</span>
  </section>`;
}

function intro(p, cat, book, acts, pl) {
  const spec = SPECS[p.cat];
  return `<section class="page intro" style="--c:${cat.color};--soft:${cat.soft}">
    <header class="ph"><span class="ph-code">${p.code}</span><span class="ph-title">${esc(p.name)}</span><span></span></header>
    <div class="in-head">
      <p class="in-series">${cat.letter} · ${esc(cat.en)} Series — ${esc(cat.ko)}</p>
      <h1>${esc(p.name)}</h1>
      <p class="in-ko">${esc(p.ko)} · ${ageText(p.age)}</p>
    </div>
    ${p.note ? `<p class="in-note">${esc(p.note)}</p>` : ''}
    <div class="in-cols">
      <div>
        <h3>이 책은</h3>
        <p class="in-desc">${esc(p.desc)}</p>
        ${book.about ? `<p class="in-desc">${esc(book.about)}</p>` : ''}
        <h3>다루는 내용</h3>
        <ul class="in-skills">${p.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        <h3>이렇게 사용하세요</h3>
        <ol class="in-tips">${SERIES_TIPS[p.cat].map(t => `<li>${esc(t)}</li>`).join('')}</ol>
        <div class="in-full"><h3>정식본 구성</h3><p>${spec.pages}쪽 · 영어 지시문 · ${spec.extras.join(' · ')}</p><p class="in-small">이 샘플은 정식본에서 고른 7개 활동입니다.</p></div>
      </div>
      <div>
        <h3>정식본 100쪽 구성 <small>샘플에 담긴 쪽 표시</small></h3>
        <table class="toc map">
          <tr class="fm"><td class="tn">·</td><td><b>Welcome &amp; How to Use</b><small>책 소개 · 공부 계획표</small></td><td class="tp">1–4</td></tr>
          ${pl.units.map(u => `<tr><td class="tn">${u.no}</td><td><b>${esc(u.title)}</b><small>${u.acts.map(i => `<span class="pg">p.${pl.pageOf[i]} ${esc(acts[i].title)}</span>`).join('')}</small></td><td class="tp">${u.from}–${u.to}</td></tr>`).join('')}
          <tr class="fm"><td class="tn">✓</td><td><b>Review Test · Answer Key</b><small>단원 종합 평가 93–96 · 정답과 수료증 97–100</small></td><td class="tp">93–100</td></tr>
        </table>
      </div>
    </div>
    ${p.cat === 'assessment' ? `<p class="legal">${ASSESS_NOTE}</p>` : ''}
    <footer class="pf"><span>Kinderly · Sample Edition</span><span class="pn">2</span><span></span></footer>
  </section>`;
}

function answerKey(p, cat, acts, pl) {
  return `<section class="page key" style="--c:${cat.color};--soft:${cat.soft}">
    <header class="ph"><span class="ph-code">${p.code}</span><span class="ph-title">${esc(p.name)}</span><span></span></header>
    <h1 class="key-h">Answer Key <small>정답과 풀이</small></h1>
    <div class="key-list">${acts.map((a, i) => `<div class="key-item"><h4><span>${i + 1}</span>${esc(a.title)} <small>p.${pl.pageOf[i]}</small></h4>${a.answers ? `<p>${a.answers.map(esc).join('<br>')}</p>` : `<p class="open">정답이 정해지지 않은 활동입니다. 끝까지 해낸 것을 칭찬해 주세요.</p>`}</div>`).join('')}</div>
    <div class="track opt"><h4>My Learning Path <small>다 푼 활동에 별을 색칠해요</small></h4><ol>${acts.map((a, i) => `<li><span class="t-no">${i + 1}</span><b>${esc(a.title)}</b><small>p.${pl.pageOf[i]}</small><svg class="t-star" viewBox="0 0 24 24" width="26" height="26"><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20.1l1.4-6.4L2.7 9.3l6.5-.7z" fill="none" stroke="#B8AE98" stroke-width="1.3" stroke-linejoin="round"/></svg></li>`).join('')}</ol></div>
    <div class="key-foot">
      <div class="cert"><p class="c-small">This is to certify that</p><p class="c-line"></p><p class="c-small">has finished the <b>${esc(p.name)}</b> sample.</p><div class="c-stars">${icon('star', 26)}${icon('star', 26)}${icon('star', 26)}</div></div>
      <div class="key-more"><h4>정식본에서 계속됩니다</h4><p>${SPECS[p.cat].pages}쪽 정식본에는 이 샘플의 활동을 포함해 단계별 연습과 ${SPECS[p.cat].extras.join(', ')}이 들어 있습니다.</p><p class="url">kinderlyprep.com</p></div>
    </div>
    ${p.cat === 'assessment' ? `<p class="legal">${ASSESS_NOTE}</p>` : ''}
    <footer class="pf"><span>Kinderly · Sample Edition</span><span class="pn">10</span><span></span></footer>
  </section>`;
}

function bookHtml(p) {
  const cat = catById[p.cat];
  const book = BOOKS[p.id];
  if (!book) throw new Error('no book config: ' + p.id);
  if (book.acts.length !== 7) throw new Error(p.id + ': needs 7 activities, has ' + book.acts.length);
  seed(p.id);
  const acts = book.acts.map(([type, opts], i) => {
    if (!A[type]) throw new Error(p.id + ': unknown activity ' + type);
    return A[type](opts || {});
  });
  const pl = plan(acts);
  const pages = [cover(p, cat, book), intro(p, cat, book, acts, pl), ...acts.map((a, i) => pageFrame(p, cat, i + 1, a, pl)), answerKey(p, cat, acts, pl)];
  const file = `${p.code}-${p.id}`;
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.name)} 샘플 — Kinderly</title>
<meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Nanum+Myeongjo:wght@400;700&family=Noto+Sans+KR:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>${fs.readFileSync(path.join(__dirname, 'book.css'), 'utf8')}</style></head><body>
<nav class="vbar" style="--c:${cat.color}"><a class="vb-home" href="../index.html">Kinderly</a><span class="vb-t"><b>${p.code}</b> ${esc(p.name)}</span><span class="vb-n"><span id="vbN">1</span> / ${pages.length}</span><a class="vb-pdf" href="${file}.pdf" download>PDF</a></nav>
<div class="pages">${pages.join('\n')}</div>
<script>
(function(){
  var root=document.documentElement;
  if(/[?&]embed/.test(location.search)) root.classList.add('embed');
  function fit(){ root.style.setProperty('--z', Math.min(1,(window.innerWidth-(window.innerWidth<600?16:48))/794).toFixed(4)); }
  fit(); window.addEventListener('resize',fit);
  var pg=[].slice.call(document.querySelectorAll('.page')), n=document.getElementById('vbN');
  if('IntersectionObserver' in window){ var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ n.textContent=pg.indexOf(e.target)+1; try{parent.postMessage({kinderlyPage:pg.indexOf(e.target)+1},'*');}catch(x){} } });},{rootMargin:'-45% 0px -45% 0px'}); pg.forEach(function(x){io.observe(x);}); }
})();
</script></body></html>`;
}

async function main() {
  const only = process.argv.slice(2).filter(a => !a.startsWith('--'));
  const pngs = process.argv.includes('--png');
  const out = path.join(ROOT, 'samples');
  fs.mkdirSync(out, { recursive: true });
  const pngDir = process.env.PNG_DIR || path.join(out, '.png');
  if (pngs) fs.mkdirSync(pngDir, { recursive: true });
  const list = PRODUCTS.filter(p => !only.length || only.includes(p.id) || only.includes(p.code));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const p of list) {
    const html = bookHtml(p);
    const htmlFile = path.join(out, `${p.code}-${p.id}.html`);
    fs.writeFileSync(htmlFile, html);
    await page.goto('file://' + htmlFile, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: 'print' });
    const dropped = await page.evaluate(() => [...document.querySelectorAll('.opt')].filter(o => { const pg = o.closest('.page'); if (pg.scrollHeight > pg.clientHeight + 2) { o.remove(); return true; } return false; }).length);
    if (dropped) fs.writeFileSync(htmlFile, html.replace(/<div class="track opt">[\s\S]*?<\/ol><\/div>/, ''));
    const file = path.join(out, `${p.code}-${p.id}.pdf`);
    await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
    await page.emulateMedia({ media: 'screen' });
    await page.evaluate(() => document.documentElement.classList.add('embed'));
    if (pngs) {
      await page.setViewportSize({ width: 1000, height: 1123 });
      const n = await page.$$eval('.page', x => x.length);
      for (let i = 0; i < n; i++) await page.locator('.page').nth(i).screenshot({ path: path.join(pngDir, `${p.code}-${String(i + 1).padStart(2, '0')}.png`) });
    }
    const overflow = await page.$$eval('.page', ps => ps.map((x, i) => [i + 1, x.scrollHeight > x.clientHeight + 2]).filter(v => v[1]).map(v => v[0]));
    console.log(`${p.code} ${p.id}${overflow.length ? '  ⚠ overflow pages ' + overflow.join(',') : ''}`);
  }
  await browser.close();
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { bookHtml };
