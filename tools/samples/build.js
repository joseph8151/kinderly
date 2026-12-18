/* Kinderly 샘플북 PDF 생성기
   사용법: node tools/samples/build.js [book-id ...]
   결과: samples/<code>-<book-id>.pdf (10쪽: 표지, 소개, 활동 7쪽, 정답) */
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..', '..');
global.window = {};
require(path.join(ROOT, 'assets/js/products.js'));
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

function pageFrame(p, cat, n, a) {
  return `<section class="page sheet" style="--c:${cat.color};--soft:${cat.soft}">
    <header class="ph"><span class="ph-code">${p.code}</span><span class="ph-title">${esc(p.name)}</span><span class="ph-name">Name <i></i></span></header>
    <div class="act-head"><span class="act-no">${n}</span><div><p class="act-skill">Activity ${n} · ${esc(a.skill)}</p><h2>${esc(a.title)}</h2></div></div>
    <p class="act-en">${a.en}</p>
    <p class="act-kr"><b>부모님께</b>${esc(a.kr)}</p>
    <div class="act-body">${a.body}</div>
    <footer class="pf"><span>Kinderly · Sample Edition</span><span class="pn">${n + 2}</span><span class="selfcheck">How did I do? ${icon('star', 16)}${icon('star', 16)}${icon('star', 16)}</span></footer>
  </section>`;
}

function cover(p, cat, book) {
  return `<section class="page cover" style="--c:${cat.color}">
    <div class="cv-frame"></div>
    <div class="cv-top"><span>Kinderly</span><i>${cat.en} Series · ${p.code}</i></div>
    <div class="cv-emblem">${icon(book.emblem || 'book', 86)}</div>
    <h1 class="cv-title">${esc(p.name)}</h1>
    <p class="cv-ko">${esc(p.ko)}</p>
    <div class="cv-rule"></div>
    <p class="cv-age">${ageEn(p.age)}</p>
    <div class="cv-bottom"><span>Sample Edition · 10 of 100 pages</span><span>kinderlyprep.com</span></div>
    <span class="cv-ribbon">SAMPLE</span>
  </section>`;
}

function intro(p, cat, book, acts) {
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
      </div>
      <div>
        <h3>샘플 차례</h3>
        <table class="toc">${acts.map((a, i) => `<tr><td class="tn">${i + 1}</td><td><b>${esc(a.title)}</b><small>${esc(a.skill)}</small></td><td class="tp">${i + 3}</td></tr>`).join('')}<tr><td class="tn">✓</td><td><b>Answer Key</b><small>정답과 듣기 대본</small></td><td class="tp">10</td></tr></table>
        <div class="in-full"><h3>정식본 구성</h3><p>${spec.pages}쪽 · 영어 지시문 · ${spec.extras.join(' · ')}</p><p class="in-small">이 샘플은 정식본에서 고른 7개 활동입니다.</p></div>
      </div>
    </div>
    ${p.cat === 'assessment' ? `<p class="legal">${ASSESS_NOTE}</p>` : ''}
    <footer class="pf"><span>Kinderly · Sample Edition</span><span class="pn">2</span><span></span></footer>
  </section>`;
}

function answerKey(p, cat, acts) {
  return `<section class="page key" style="--c:${cat.color};--soft:${cat.soft}">
    <header class="ph"><span class="ph-code">${p.code}</span><span class="ph-title">${esc(p.name)}</span><span></span></header>
    <h1 class="key-h">Answer Key <small>정답과 풀이</small></h1>
    <div class="key-list">${acts.map((a, i) => `<div class="key-item"><h4><span>${i + 1}</span>${esc(a.title)} <small>p.${i + 3}</small></h4>${a.answers ? `<p>${a.answers.map(esc).join('<br>')}</p>` : `<p class="open">정답이 정해지지 않은 활동입니다. 끝까지 해낸 것을 칭찬해 주세요.</p>`}</div>`).join('')}</div>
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
  const pages = [cover(p, cat, book), intro(p, cat, book, acts), ...acts.map((a, i) => pageFrame(p, cat, i + 1, a)), answerKey(p, cat, acts)];
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>${esc(p.name)} — Kinderly Sample</title>
<link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Nanum+Myeongjo:wght@400;700&family=Noto+Sans+KR:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>${fs.readFileSync(path.join(__dirname, 'book.css'), 'utf8')}</style></head><body>${pages.join('\n')}</body></html>`;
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
    const tmp = path.join(out, '.tmp.html');
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(out, `${p.code}-${p.id}.pdf`);
    await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
    if (pngs) {
      await page.setViewportSize({ width: 794, height: 1123 });
      const n = await page.$$eval('.page', x => x.length);
      for (let i = 0; i < n; i++) await page.locator('.page').nth(i).screenshot({ path: path.join(pngDir, `${p.code}-${String(i + 1).padStart(2, '0')}.png`) });
    }
    const overflow = await page.$$eval('.page', ps => ps.map((x, i) => [i + 1, x.scrollHeight > x.clientHeight + 2]).filter(v => v[1]).map(v => v[0]));
    console.log(`${p.code} ${p.id}${overflow.length ? '  ⚠ overflow pages ' + overflow.join(',') : ''}`);
    fs.unlinkSync(tmp);
  }
  await browser.close();
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { bookHtml };
