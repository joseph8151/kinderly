/* Kinderly 샘플북 활동지 렌더러.
   각 함수는 { title, skill, en, kr, body, answers } 를 돌려준다.
   answers: 답지에 들어갈 문자열 배열 (없으면 '답 예시' 문장). */
'use strict';
const { C, icon, shape, blocks, clock } = require('./icons');

/* ---------- helpers ---------- */
let rnd = Math.random;
function seed(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  rnd = function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = arr => arr[Math.floor(rnd() * arr.length)];
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const L = i => 'ABCDEF'[i];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const bubble = (i, label) => `<span class="bub">${label || L(i)}</span>`;
const lines = (n, cls = '') => `<div class="wl ${cls}">${'<i></i>'.repeat(n)}</div>`;
const nums = n => Array.from({ length: n }, (_, i) => i);
const write = (w = 18) => `<span class="blank" style="width:${w}mm"></span>`;
const box = (w = 14) => `<span class="wbox" style="width:${w}mm;height:${w}mm"></span>`;
const COLORS = { red: C.red, blue: C.blue, green: C.green, yellow: C.yellow, navy: C.navy, orange: C.orange, purple: C.purple };

/* 4선 쓰기 칸 + 점선 글자 */
function traceRow(text, repeat = 4, opts = {}) {
  const W = opts.W || 680, fs = opts.fs || 74;
  const items = [];
  const unit = opts.unit || (W - 20) / (repeat + 1);
  for (let i = 0; i <= repeat; i++) {
    const x = 18 + i * unit + unit / 2 - 8;
    const solid = i === 0 && !opts.dashed;
    items.push(`<text x="${x}" y="74" font-size="${fs}" text-anchor="middle" font-family="Andika, sans-serif" ${solid ? `fill="${C.ink}"` : `fill="none" stroke="${C.grey}" stroke-width="1.6" stroke-dasharray="4 4"`}>${esc(text)}</text>`);
  }
  return `<svg class="trace" viewBox="0 0 ${W} 92" preserveAspectRatio="none"><path d="M0 16H${W}M0 74H${W}" stroke="${C.navy}" stroke-width="1.4" opacity=".55"/><path d="M0 45H${W}" stroke="${C.red}" stroke-width="1.2" stroke-dasharray="7 6" opacity=".6"/><path d="M0 90H${W}" stroke="${C.navy}" stroke-width=".8" opacity=".25"/>${items.join('')}</svg>`;
}
function writeRow(W = 680) {
  return `<svg class="trace" viewBox="0 0 ${W} 92" preserveAspectRatio="none"><path d="M0 16H${W}M0 74H${W}" stroke="${C.navy}" stroke-width="1.4" opacity=".55"/><path d="M0 45H${W}" stroke="${C.red}" stroke-width="1.2" stroke-dasharray="7 6" opacity=".6"/><path d="M0 90H${W}" stroke="${C.navy}" stroke-width=".8" opacity=".25"/></svg>`;
}
function tok(t, size = 46) {
  // 'circle:red' | 'icon:apple' | 'txt:7'
  const [k, v, extra] = t.split(':');
  if (k === 'icon') return icon(v, size);
  if (k === 'txt') return `<span class="tok-txt" style="font-size:${size * .55}px">${esc(v)}</span>`;
  return shape(k, { size, fill: COLORS[v] || v || C.navy, rot: +(extra || 0) });
}
const scatter = (name, n, size = 30) => `<div class="scat">${nums(n).map(() => icon(name, size)).join('')}</div>`;

/* ================= LITERACY ================= */
const A = {};

A.trace = ({ items, title = 'Letter Tracing', skill = 'Handwriting', repeat = 4, kr }) => ({
  title, skill,
  en: 'Trace the dotted letters. Then write one on your own.',
  kr: kr || '맨 앞 글자를 보고, 점선을 따라 쓴 뒤 남은 칸에 혼자 써 보세요. 연필은 윗선에서 시작합니다.',
  body: `<div class="trace-list">${items.map(t => `<div class="trace-item">${traceRow(t, repeat, { fs: t.length > 3 ? 52 : 74, unit: t.length > 3 ? 150 : undefined })}</div>`).join('')}</div>`,
  answers: null
});

A.initialSound = ({ items, title = 'Beginning Sounds', skill = 'Phonemic Awareness', en, kr }) => ({
  title, skill,
  en: en || 'Say the name of each picture. Circle the letter it begins with.',
  kr: kr || '그림 이름을 소리 내어 말하고, 첫소리에 해당하는 글자에 동그라미 하세요. 이름은 영어로 불러 주세요.',
  body: `<div class="grid3">${items.map(([ic, ans, ch], n) => `<div class="card"><span class="no">${n + 1}</span>${icon(ic, 96)}<div class="choices">${ch.map(c => `<span class="ltr">${c}</span>`).join('')}</div></div>`).join('')}</div>`,
  answers: items.map(([ic, ans], n) => `${n + 1}. ${ans} (${ic})`)
});

A.endSound = ({ items, title = 'Ending Sounds', skill = 'Phonemic Awareness' }) => ({
  ...A.initialSound({ items, title, skill }),
  en: 'Say the name of each picture. Circle the letter you hear at the end.',
  kr: '그림 이름의 마지막 소리를 찾아 동그라미 하세요. 끝소리를 길게 늘여 말하면 잘 들립니다.'
});

A.rhyme = ({ items, title = 'Rhyme Time', skill = 'Rhyming' }) => ({
  title, skill,
  en: 'Look at the first picture. Fill in the bubble under the picture that rhymes.',
  kr: '첫 그림과 끝소리가 같은(라임) 그림을 찾아 아래 동그라미를 칠하세요. 예: cat – hat',
  body: `<div class="rows">${items.map(([t, opts], n) => `<div class="row"><span class="no">${n + 1}</span><div class="target">${icon(t, 80)}<small>${t}</small></div><span class="arrow">→</span>${opts.map((o, i) => `<div class="opt">${icon(o, 72)}${bubble(i)}</div>`).join('')}</div>`).join('')}</div>`,
  answers: items.map(([t, opts, a], n) => `${n + 1}. ${L(a)} (${t} – ${opts[a]})`)
});

A.matchWords = ({ pairs, title = 'Picture & Word Match', skill = 'Word Reading' }) => {
  const right = shuffle(pairs.map(p => p[1]));
  return {
    title, skill,
    en: 'Read each word. Draw a line from the picture to its word.',
    kr: '오른쪽 단어를 읽고 알맞은 그림과 선으로 이으세요. 한 글자씩 소리 내어 읽어도 좋아요.',
    body: `<div class="match">${pairs.map(([ic], i) => `<div class="m-row"><div class="m-l">${icon(ic, 76)}<span class="dot"></span></div><div class="m-r"><span class="dot"></span><span class="word">${right[i]}</span></div></div>`).join('')}</div>`,
    answers: pairs.map(([ic, w]) => `${ic} → ${w}`)
  };
};

A.syllables = ({ items, title = 'Clap the Syllables', skill = 'Syllables' }) => ({
  title, skill,
  en: 'Say the word and clap. Color one box for each clap.',
  kr: '단어를 말하며 손뼉을 치고, 친 횟수만큼 칸을 색칠하세요. 예: ba-na-na = 3',
  body: `<div class="grid3">${items.map(([ic, w], n) => `<div class="card"><span class="no">${n + 1}</span>${icon(ic, 84)}<span class="word sm">${w}</span><div class="claps">${'<i></i>'.repeat(4)}</div></div>`).join('')}</div>`,
  answers: items.map(([ic, w, c], n) => `${n + 1}. ${w} = ${c}`)
});

A.soundBoxes = ({ items, title = 'Sound Boxes', skill = 'Phoneme Segmentation' }) => ({
  title, skill,
  en: 'Say each sound in the word. Write one letter in each box.',
  kr: '단어를 한 소리씩 끊어 말하고(c-a-t), 칸마다 글자를 하나씩 쓰세요.',
  body: `<div class="rows">${items.map(([ic, w], n) => `<div class="row"><span class="no">${n + 1}</span>${icon(ic, 72)}<div class="sbox">${[...w].map(() => '<i></i>').join('')}</div></div>`).join('')}</div>`,
  answers: items.map(([ic, w], n) => `${n + 1}. ${[...w].join('-')}`)
});

A.letterGrid = ({ letters, rows = 6, cols = 10, title = 'Letter Naming Fluency', skill = 'Fluency', upper = false }) => {
  const cells = nums(rows * cols).map(() => pick(letters));
  return {
    title, skill,
    en: 'Point to each letter and say its name. How many can you read in one minute?',
    kr: '타이머를 1분에 맞추고, 아이가 왼쪽부터 글자 이름을 말하게 하세요. 맞게 읽은 수를 아래 칸에 적어 날짜별로 비교합니다.',
    body: `<div class="lgrid" style="grid-template-columns:repeat(${cols},1fr)">${cells.map(c => `<span>${upper ? c.toUpperCase() : c}</span>`).join('')}</div>
      <div class="score"><div><b>1st try</b>${write(22)} / ${rows * cols}</div><div><b>2nd try</b>${write(22)} / ${rows * cols}</div><div><b>3rd try</b>${write(22)} / ${rows * cols}</div></div>`,
    answers: ['정답 없음 — 1분 동안 맞게 읽은 글자 수를 기록합니다. 틀리거나 3초 넘게 멈춘 글자는 세지 않습니다.']
  };
};

A.sightWords = ({ words, title = 'Sight Words', skill = 'High-Frequency Words' }) => ({
  title, skill,
  en: 'Read the word. Trace it. Then write it on your own.',
  kr: '빈출 단어는 소리로 풀기보다 한눈에 읽도록 연습합니다. 읽기 → 따라 쓰기 → 혼자 쓰기 순서로 하세요.',
  body: `<table class="sw"><tr><th>Read</th><th>Trace</th><th>Write</th></tr>${words.map(w => `<tr><td class="word">${w}</td><td>${traceRow(w, 0, { fs: 58, unit: 280, W: 300, dashed: true })}</td><td>${writeRow(300)}</td></tr>`).join('')}</table>`,
  answers: null
});

A.wordSearch = ({ words, size = 8, title = 'Word Hunt', skill = 'Word Recognition' }) => {
  const g = nums(size).map(() => nums(size).map(() => null));
  const placed = [];
  for (const w of words) {
    for (let t = 0; t < 200; t++) {
      const dir = rnd() < .5 ? [0, 1] : [1, 0];
      const r = ri(0, size - 1 - (dir[0] ? w.length - 1 : 0)), c = ri(0, size - 1 - (dir[1] ? w.length - 1 : 0));
      if ([...w].every((ch, i) => { const v = g[r + dir[0] * i][c + dir[1] * i]; return !v || v === ch; })) {
        [...w].forEach((ch, i) => { g[r + dir[0] * i][c + dir[1] * i] = ch; });
        placed.push(`${w}: ${dir[1] ? '가로' : '세로'} ${r + 1}행 ${c + 1}열부터`); break;
      }
    }
  }
  const abc = 'abcdefghijklmnoprstuwy';
  return {
    title, skill,
    en: 'Find each word in the puzzle. Words go across → or down ↓.',
    kr: '단어는 가로(→)나 세로(↓)로만 숨어 있어요. 찾은 단어에 동그라미 하고 아래 목록에 체크하세요.',
    body: `<div class="ws-wrap"><div class="ws" style="grid-template-columns:repeat(${size},1fr)">${g.flat().map(v => `<span>${v || pick([...abc])}</span>`).join('')}</div><ul class="ws-list">${words.map(w => `<li><i></i>${w}</li>`).join('')}</ul></div>`,
    answers: placed
  };
};

A.readPassage = ({ title = 'Read & Answer', heading, text, pics = [], questions, skill = 'Reading Comprehension', kr }) => ({
  title, skill,
  en: 'Read the story. Then fill in the bubble for each answer.',
  kr: kr || '먼저 아이가 혼자 읽고, 어려우면 한 번 읽어 주세요. 질문은 이야기를 다시 보며 답해도 됩니다.',
  body: `<div class="passage"><div class="p-art">${pics.map(p => icon(p, 70)).join('')}</div><h3>${esc(heading)}</h3>${text.map(t => `<p>${esc(t)}</p>`).join('')}</div>
    <ol class="mcq">${questions.map(q => `<li><p>${esc(q.q)}</p><div class="mc-opts">${q.o.map((o, i) => `<span>${bubble(i)}${o.startsWith('icon:') ? icon(o.slice(5), 52) : esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>`,
  answers: questions.map((q, n) => `${n + 1}. ${L(q.a)}`)
});

A.pictureSentence = ({ items, bank, title = 'Finish the Sentence', skill = 'Vocabulary in Context' }) => ({
  title, skill,
  en: 'Look at the picture. Write the missing word from the word bank.',
  kr: '그림을 보고 상자 속 단어 중 알맞은 것을 빈칸에 쓰세요.',
  body: `<div class="bank">${bank.map(b => `<span>${b}</span>`).join('')}</div><div class="rows">${items.map(([ic, s], n) => `<div class="row"><span class="no">${n + 1}</span>${icon(ic, 64)}<p class="sent">${esc(s).replace('___', write(30))}</p></div>`).join('')}</div>`,
  answers: items.map(([, , a], n) => `${n + 1}. ${a}`)
});

A.sentenceOrder = ({ items, title = 'Build a Sentence', skill = 'Sentence Structure' }) => ({
  title, skill,
  en: 'Put the words in order to make a sentence. Write it on the line.',
  kr: '단어 카드를 순서대로 배열해 문장을 만들고 줄에 쓰세요. 첫 글자는 대문자, 끝에는 마침표!',
  body: `<div class="rows">${items.map((s, n) => { const w = s.replace('.', '').split(' '); return `<div class="sorder"><span class="no">${n + 1}</span><div class="cards">${shuffle(w).map(x => `<span>${x}</span>`).join('')}</div>${writeRow()}</div>`; }).join('')}</div>`,
  answers: items.map((s, n) => `${n + 1}. ${s}`)
});

function scene(list, h = 70) {
  // list: [[icon, xPct, yPct, size]]
  return `<div class="scene" style="height:${h}mm">${list.map(([ic, x, y, s]) => `<span style="left:${x}%;top:${y}%">${icon(ic, s)}</span>`).join('')}</div>`;
}
A.scene = scene;

A.pictureDescribe = ({ items, prompts, title = 'Picture Talk', skill = 'Speaking & Description' }) => ({
  title, skill,
  en: 'Look at the picture. Answer the questions in full sentences.',
  kr: '그림을 보며 질문에 완전한 문장으로 답하게 하세요. 말로 먼저 하고, 쓸 수 있으면 줄에 씁니다.',
  body: `${scene(items, 78)}<ol class="prompts">${prompts.map(p => `<li><p>${esc(p)}</p>${lines(1)}</li>`).join('')}</ol>`,
  answers: null
});

A.listen = ({ items, title = 'Listen & Choose', skill = 'Listening' }) => ({
  title, skill,
  en: 'Listen to the audio. Fill in the bubble under the picture you hear.',
  kr: '정식본은 QR 원어민 음원이 들어갑니다. 샘플에서는 답지의 듣기 대본을 부모님이 두 번 읽어 주세요.',
  body: `<div class="qr"><svg viewBox="0 0 40 40" width="46" height="46"><rect x="1" y="1" width="38" height="38" fill="none" stroke="${C.grey2}" stroke-dasharray="3 3"/><path d="M14 14h12v12H14z" fill="none" stroke="${C.grey2}"/></svg><span><b>Audio QR</b> 정식본에 원어민 음원 QR이 들어갑니다</span></div>
    <div class="rows">${items.map((it, n) => `<div class="row"><span class="no">${n + 1}</span>${it.o.map((o, i) => `<div class="opt">${icon(o, 72)}${bubble(i)}</div>`).join('')}</div>`).join('')}</div>`,
  answers: items.map((it, n) => `${n + 1}. ${L(it.a)} — 대본: “${it.s}”`)
});

A.follow = ({ rows, title = 'Follow the Directions', skill = 'Classroom Language' }) => ({
  title, skill,
  en: 'Read (or listen to) each direction. Do what it says.',
  kr: 'circle, underline, cross out, color 같은 지시어는 국제학교 수업과 평가에 매일 나옵니다. 문장을 읽어 주고 아이가 그대로 하게 하세요.',
  body: `<div class="rows">${rows.map((r, n) => `<div class="follow"><p><span class="no">${n + 1}</span>${esc(r.d)}</p><div class="f-icons">${r.i.map(x => icon(x, 60)).join('')}</div></div>`).join('')}</div>`,
  answers: rows.map((r, n) => `${n + 1}. ${r.a}`)
});

A.journal = ({ prompt, starter, kr, title = 'My Journal', skill = 'Writing' }) => ({
  title, skill,
  en: prompt,
  kr: kr || '먼저 그림으로 생각을 그리고, 문장 시작 말을 이어 써 보세요. 철자가 틀려도 소리 나는 대로 쓰면 충분합니다.',
  body: `<div class="drawbox"><span>Draw</span></div><p class="starter">${esc(starter)}</p>${lines(4, 'tall')}`,
  answers: null
});

A.sequence = ({ steps, title = 'What Comes First?', skill = 'Sequencing', en, kr }) => {
  const order = shuffle(nums(steps.length));
  return {
    title, skill,
    en: en || 'Look at the pictures. Write 1, 2, 3, 4 to show the right order.',
    kr: kr || '일이 일어나는 순서대로 칸에 번호를 쓰세요. 다 쓰면 “First… Then… Last…”로 이야기해 봅니다.',
    body: `<div class="seq">${order.map(i => `<div class="panel">${icon(steps[i][0], 92)}<p>${esc(steps[i][1])}</p><span class="nbox"></span></div>`).join('')}</div>
      <div class="say"><b>Tell it:</b> First, ____. Then, ____. Last, ____.</div>`,
    answers: [order.map(i => i + 1).join(', ') + ' (왼쪽부터)']
  };
};

A.inference = ({ items, title = 'Clue Detective', skill = 'Inference' }) => ({
  title, skill,
  en: 'Read the clues. Fill in the bubble for the best answer.',
  kr: '문장 속 단서를 찾아 밑줄을 긋고, 단서에 맞는 답을 고르세요. “왜 그렇게 생각해?”라고 꼭 물어봐 주세요.',
  body: `<ol class="mcq">${items.map(q => `<li><p>${esc(q.q)}</p><div class="mc-opts">${q.o.map((o, i) => `<span>${bubble(i)}${o.startsWith('icon:') ? icon(o.slice(5), 56) : esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>`,
  answers: items.map((q, n) => `${n + 1}. ${L(q.a)}`)
});

A.mc = ({ items, title = 'Practice Test', skill = 'Test Practice', en, kr, cols = 1 }) => ({
  title, skill,
  en: en || 'Fill in the bubble for the best answer.',
  kr: kr || '평가 화면처럼 보기 3~4개 중 하나를 고르는 형식입니다. 답을 고른 뒤 동그라미를 꽉 차게 칠하는 연습도 함께 하세요.',
  body: `<ol class="mcq ${cols === 2 ? 'two' : ''}">${items.map(q => `<li>${q.pic ? `<div class="stem-pic">${q.pic.map(p => p.startsWith('icon:') ? icon(p.slice(5), 70) : tok(p, 56)).join('')}</div>` : ''}<p>${esc(q.q)}</p><div class="mc-opts">${q.o.map((o, i) => `<span>${bubble(i)}${o.startsWith('icon:') ? icon(o.slice(5), 56) : /^(circle|square|triangle|star|heart|hexagon|rect|diamond|oval|plus|arrow|L|flag|moon|halfcircle):/.test(o) ? tok(o, 46) : esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>`,
  answers: items.map((q, n) => `${n + 1}. ${L(q.a)}${q.why ? ' — ' + q.why : ''}`)
});

/* ================= MATH ================= */
A.count = ({ items, title = 'Count & Circle', skill = 'Counting' }) => ({
  title, skill,
  en: 'Count the pictures. Circle the number.',
  kr: '그림을 하나씩 손가락으로 짚으며 세고, 맞는 수에 동그라미 하세요. 다 센 그림에는 작게 체크해도 좋아요.',
  body: `<div class="grid3">${items.map(([ic, n], k) => { const ch = shuffle([n, n + 1, Math.max(1, n - 1) === n ? n + 2 : n - 1]); return `<div class="card"><span class="no">${k + 1}</span>${scatter(ic, n, n > 12 ? 34 : 42)}<div class="choices">${ch.map(c => `<span class="ltr num">${c}</span>`).join('')}</div></div>`; }).join('')}</div>`,
  answers: items.map(([ic, n], k) => `${k + 1}. ${n}`)
});

A.compare = ({ pairs, mode = 'more', title, skill = 'Comparing Numbers' }) => ({
  title: title || (mode === 'more' ? 'Which Has More?' : 'Which Has Fewer?'), skill,
  en: `Count each group. Fill in the bubble under the group that has ${mode}.`,
  kr: mode === 'more' ? '두 묶음을 세어 더 많은 쪽을 고르세요. 하나씩 짝지어 선으로 이어 보면 쉽게 비교할 수 있어요.' : '두 묶음을 세어 더 적은 쪽을 고르세요. 짝이 없는 그림이 남는 쪽이 더 많은 쪽입니다.',
  body: `<div class="rows">${pairs.map(([a, x, b, y], n) => `<div class="row cmp"><span class="no">${n + 1}</span><div class="grp">${scatter(a, x, 34)}${bubble(0)}</div><span class="vs">or</span><div class="grp">${scatter(b, y, 34)}${bubble(1)}</div></div>`).join('')}</div>`,
  answers: pairs.map(([a, x, b, y], n) => `${n + 1}. ${(mode === 'more' ? x > y : x < y) ? 'A' : 'B'} (${x} vs ${y})`)
});

A.add = ({ items, sub = false, title, skill }) => ({
  title: title || (sub ? 'Take Away' : 'Add It Up'), skill: skill || (sub ? 'Subtraction' : 'Addition'),
  en: sub ? 'Cross out the pictures to take away. Write how many are left.' : 'Count both groups. Write how many in all.',
  kr: sub ? '빼는 수만큼 그림에 X 표시를 하고, 남은 그림을 세어 답을 쓰세요.' : '두 묶음을 모두 세어 합을 쓰세요. 큰 수부터 이어 세기(counting on)도 연습해 보세요.',
  body: `<div class="rows">${items.map(([ic, a, b], n) => `<div class="row eq"><span class="no">${n + 1}</span>${sub ? `<div class="grp">${scatter(ic, a, 34)}</div><span class="op">${a} − ${b} =</span>${box(16)}` : `<div class="grp">${scatter(ic, a, 32)}</div><span class="op">+</span><div class="grp">${scatter(ic, b, 32)}</div><span class="op">${a} + ${b} =</span>${box(16)}`}</div>`).join('')}</div>`,
  answers: items.map(([, a, b], n) => `${n + 1}. ${sub ? a - b : a + b}`)
});

A.numberBond = ({ items, title = 'Number Bonds', skill = 'Part–Part–Whole' }) => ({
  title, skill,
  en: 'Two parts make the whole. Write the missing number.',
  kr: '위의 큰 원은 전체, 아래 두 원은 부분입니다. 빈 원에 들어갈 수를 쓰세요. 구슬이나 블록으로 직접 나눠 보면 이해가 빨라요.',
  body: `<div class="grid3">${items.map(([w, a, b, miss], n) => {
    const v = { w, a, b }; v[miss] = '';
    return `<div class="card"><span class="no">${n + 1}</span><svg viewBox="0 0 120 110" width="150"><path d="M60 30L28 80M60 30l32 50" stroke="${C.ink}" stroke-width="2"/><circle cx="60" cy="28" r="22" fill="${C.cream}" stroke="${C.navy}" stroke-width="2.5"/><circle cx="28" cy="82" r="20" fill="#fff" stroke="${C.navy}" stroke-width="2.5"/><circle cx="92" cy="82" r="20" fill="#fff" stroke="${C.navy}" stroke-width="2.5"/><g font-family="Andika, sans-serif" font-size="22" text-anchor="middle" fill="${C.ink}"><text x="60" y="36">${v.w}</text><text x="28" y="90">${v.a}</text><text x="92" y="90">${v.b}</text></g></svg></div>`;
  }).join('')}</div>`,
  answers: items.map(([w, a, b, miss], n) => `${n + 1}. ${{ w, a, b }[miss]}`)
});

A.tenFrame = ({ nums: ns, title = 'Ten Frames', skill = 'Number Sense' }) => ({
  title, skill,
  en: 'How many dots? Write the number. How many more make 10?',
  kr: '텐 프레임은 10을 기준으로 수를 보는 도구입니다. 점의 수를 쓰고, 10이 되려면 몇 개가 더 필요한지 쓰세요.',
  body: `<div class="grid2">${ns.map((v, n) => `<div class="card tf"><span class="no">${n + 1}</span><div class="frame">${nums(10).map(i => `<i>${i < v ? '<b></b>' : ''}</i>`).join('')}</div><p>${box(12)} dots &nbsp; ${box(12)} more to make 10</p></div>`).join('')}</div>`,
  answers: ns.map((v, n) => `${n + 1}. ${v}, ${10 - v}`)
});

A.shapes = ({ title = 'Shape Detectives', skill = 'Geometry' }) => {
  const kinds = ['circle', 'square', 'triangle', 'rect', 'hexagon', 'circle', 'triangle', 'square', 'triangle', 'rect', 'circle', 'triangle'];
  const cols = [C.blue, C.red, C.green, C.yellow, C.purple, C.orange];
  const list = shuffle(kinds);
  const count = k => list.filter(x => x === k).length;
  return {
    title, skill,
    en: 'Count each shape. Write the number in the table.',
    kr: '같은 모양끼리 같은 색으로 표시하며 세면 빠뜨리지 않아요. 도형은 크기와 방향이 달라도 같은 이름입니다.',
    body: `<div class="shape-field">${list.map((k, i) => `<span style="transform:rotate(${ri(-25, 25)}deg)">${shape(k, { size: ri(44, 72), fill: cols[i % cols.length] })}</span>`).join('')}</div>
      <table class="tally"><tr>${['circle', 'square', 'triangle', 'rect', 'hexagon'].map(k => `<th>${shape(k, { size: 30, fill: 'none', stroke: C.ink, sw: 6 })}<small>${k === 'rect' ? 'rectangle' : k}</small></th>`).join('')}</tr><tr>${'<td></td>'.repeat(5)}</tr></table>`,
    answers: [`circle ${count('circle')}, square ${count('square')}, triangle ${count('triangle')}, rectangle ${count('rect')}, hexagon ${count('hexagon')}`]
  };
};

A.pattern = ({ rows, title = 'What Comes Next?', skill = 'Patterns' }) => ({
  title, skill,
  en: 'Find the pattern. Fill in the bubble for what comes next.',
  kr: '반복되는 부분(단위)을 찾아 손가락으로 끊어 읽어 보세요. 예: 빨강-파랑 / 빨강-파랑 / …',
  body: `<div class="rows">${rows.map((r, n) => `<div class="row pat"><span class="no">${n + 1}</span><div class="seqs">${r.s.map(t => tok(t, 50)).join('')}<span class="qbox">?</span></div><div class="pat-opts">${r.o.map((t, i) => `<div class="opt">${tok(t, 42)}${bubble(i)}</div>`).join('')}</div></div>`).join('')}</div>`,
  answers: rows.map((r, n) => `${n + 1}. ${L(r.a)}`)
});

A.measure = ({ items, title = 'How Long?', skill = 'Measurement' }) => ({
  title, skill,
  en: 'How many cubes long is each ribbon? Write the number.',
  kr: '리본 아래의 블록을 세어 길이를 쓰세요. 그리고 가장 긴 리본에 ★, 가장 짧은 리본에 ○ 표시하세요.',
  body: `<div class="rows">${items.map(([col, len], n) => `<div class="row meas"><span class="no">${n + 1}</span><div class="ribbon-wrap"><div class="ribbon" style="width:${len * 12}mm;background:${col}"></div><div class="cubes">${'<i></i>'.repeat(len)}</div></div>${box(13)}<span class="unit">cubes</span></div>`).join('')}</div>`,
  answers: [items.map(([, len], n) => `${n + 1}. ${len}`).join('  '), `가장 긴 것: ${1 + items.reduce((m, x, i, a) => x[1] > a[m][1] ? i : m, 0)}번, 가장 짧은 것: ${1 + items.reduce((m, x, i, a) => x[1] < a[m][1] ? i : m, 0)}번`]
});

A.missing = ({ seqs, title = 'Missing Numbers', skill = 'Number Order' }) => ({
  title, skill,
  en: 'Write the missing numbers.',
  kr: '수의 순서를 소리 내어 세며 빈칸을 채우세요. 거꾸로 세기, 2씩 세기도 섞여 있어요.',
  body: `<div class="rows">${seqs.map((s, n) => `<div class="row nl"><span class="no">${n + 1}</span>${s.map(v => v === null ? box(15) : `<span class="nb">${v}</span>`).join('<span class="dash"></span>')}</div>`).join('')}</div>`,
  answers: seqs.map((s, n) => { const known = s.map((v, i) => [v, i]).filter(x => x[0] !== null); const step = (known[1][0] - known[0][0]) / (known[1][1] - known[0][1]); const start = known[0][0] - step * known[0][1]; return `${n + 1}. ${s.map((v, i) => v === null ? start + step * i : null).filter(v => v !== null).join(', ')}`; })
});

A.wordProblem = ({ items, bar = false, title, skill = 'Word Problems' }) => ({
  title: title || (bar ? 'Bar Models' : 'Story Problems'), skill,
  en: bar ? 'Read the story. Fill in the bar model. Then write the answer.' : 'Read the story. Draw or count to solve. Write the answer.',
  kr: bar ? '싱가포르식 바 모델: 막대에 아는 수를 쓰고, 모르는 부분에 ?를 표시한 뒤 식을 세웁니다.' : '이야기를 읽어 주고 그림이나 손가락으로 풀게 하세요. 답에는 단위(개, 마리)를 함께 말합니다.',
  body: `<div class="rows">${items.map((it, n) => `<div class="wp"><p><span class="no">${n + 1}</span>${esc(it.t)}</p>${bar ? `<div class="barm"><div class="bar"><span style="flex:${it.a}">${it.a}</span><span style="flex:${it.b}">${it.op === '-' ? '?' : it.b}</span></div><div class="brace">${it.op === '-' ? it.a + it.b : '?'}</div></div>` : `<div class="wp-art">${it.ic ? scatter(it.ic, Math.min(it.a + (it.op === '+' ? it.b : 0), 14), 24) : ''}</div>`}<p class="ans">Answer: ${write(24)} ${it.u || ''}</p></div>`).join('')}</div>`,
  answers: items.map((it, n) => `${n + 1}. ${it.ans} ${it.u || ''}`)
});

A.clocks = ({ times, title = 'What Time Is It?', skill = 'Telling Time' }) => ({
  title, skill,
  en: 'Read each clock. Write the time.',
  kr: '짧은 바늘은 시, 긴 바늘은 분입니다. 긴 바늘이 12에 있으면 “o’clock”, 6에 있으면 “thirty”라고 읽어요.',
  body: `<div class="grid3">${times.map(([h, m], n) => `<div class="card"><span class="no">${n + 1}</span>${clock(h, m, 140)}<p class="time">${box(12)} : ${box(12)}</p></div>`).join('')}</div>`,
  answers: times.map(([h, m], n) => `${n + 1}. ${h}:${String(m).padStart(2, '0')}`)
});

A.graph = ({ data, title = 'Picture Graph', skill = 'Data' }) => {
  const max = Math.max(...data.map(d => d[1]));
  const most = data.reduce((m, d) => d[1] > m[1] ? d : m);
  const least = data.reduce((m, d) => d[1] < m[1] ? d : m);
  return {
    title, skill,
    en: 'The class voted for their favorite fruit. Read the graph and answer.',
    kr: '그래프의 한 칸은 1명입니다. 칸을 세어 질문에 답하세요.',
    body: `<div class="pgraph">${data.map(([ic, v]) => `<div class="col"><div class="stack">${nums(max).map(i => `<i>${i < v ? icon(ic, 34) : ''}</i>`).reverse().join('')}</div><span>${ic}</span></div>`).join('')}</div>
      <ol class="prompts">${[`How many children like ${data[0][0]}s?`, 'Which fruit has the most votes?', 'Which fruit has the fewest votes?', `How many more voted for ${most[0]}s than ${least[0]}s?`].map(q => `<li><p>${esc(q)}</p>${lines(1)}</li>`).join('')}</ol>`,
    answers: [`1. ${data[0][1]}`, `2. ${most[0]}`, `3. ${least[0]}`, `4. ${most[1] - least[1]}`]
  };
};

A.balance = ({ items, title = 'Balance Scales', skill = 'Numerical Reasoning' }) => ({
  title, skill,
  en: 'The scale is balanced. How many cubes is each shape worth? Write the number.',
  kr: '저울이 수평이면 양쪽 무게가 같아요. 왼쪽 도형 하나가 블록 몇 개와 같은지 생각해 보세요.',
  body: `<div class="grid2">${items.map(([k, cnt, cubes], n) => `<div class="card bal"><span class="no">${n + 1}</span><svg viewBox="0 0 200 110" width="230"><path d="M100 30v70M70 100h60" stroke="${C.brown2}" stroke-width="5"/><path d="M20 30h160" stroke="${C.brown2}" stroke-width="4"/><path d="M20 30l-14 24h28zM180 30l-14 24h28z" fill="none" stroke="${C.grey2}" stroke-width="1.5"/><path d="M4 54h32M164 54h32" stroke="${C.brown}" stroke-width="5"/></svg><div class="pans"><span>${nums(cnt).map(() => shape(k, { size: 26, fill: C.red })).join('')}</span><span>${nums(cubes).map(() => `<i class="cube"></i>`).join('')}</span></div><p>1 ${shape(k, { size: 22, fill: C.red })} = ${box(11)} cubes</p></div>`).join('')}</div>`,
  answers: items.map(([k, cnt, cubes], n) => `${n + 1}. ${cubes / cnt}`)
});

/* ================= REASONING ================= */
A.oddOneOut = ({ rows, title = 'Which One Does Not Belong?', skill = 'Classification', en }) => ({
  title, skill,
  en: en || 'Fill in the bubble under the one that does not belong. Tell why.',
  kr: '나머지 셋과 다른 하나를 고르고 “because…”로 이유를 말하게 하세요. 이유가 맞다면 다른 답도 인정해 주세요.',
  body: `<div class="rows">${rows.map((r, n) => `<div class="row"><span class="no">${n + 1}</span>${r.i.map((o, i) => `<div class="opt">${o.includes(':') ? tok(o, 66) : icon(o, 72)}${bubble(i)}</div>`).join('')}</div>`).join('')}</div>`,
  answers: rows.map((r, n) => `${n + 1}. ${L(r.a)} — ${r.why}`)
});

A.categories = ({ rows, title = 'What Goes Together?', skill = 'Verbal Reasoning' }) => ({
  title, skill,
  en: 'Look at the three pictures. Which one goes with them? Fill in the bubble.',
  kr: '왼쪽 세 그림의 공통점(무리)을 먼저 말해 보고, 같은 무리에 들어가는 그림을 고르세요.',
  body: `<div class="rows">${rows.map((r, n) => `<div class="row"><span class="no">${n + 1}</span><div class="setbox">${r.g.map(o => icon(o, 54)).join('')}</div><span class="arrow">→</span>${r.o.map((o, i) => `<div class="opt">${icon(o, 60)}${bubble(i)}</div>`).join('')}</div>`).join('')}</div>`,
  answers: rows.map((r, n) => `${n + 1}. ${L(r.a)} — ${r.why}`)
});

A.analogy = ({ rows, title = 'Picture Analogies', skill = 'Analogies' }) => ({
  title, skill,
  en: 'The first two pictures go together. Find the picture that goes with the third one in the same way.',
  kr: '“A는 B와 이런 관계야. 그럼 C는?” 순서로 관계를 말로 설명하게 하세요.',
  body: `<div class="rows">${rows.map((r, n) => `<div class="row ana"><span class="no">${n + 1}</span><div class="pairbox">${tok(r.p[0], 52)}<span>→</span>${tok(r.p[1], 52)}</div><div class="pairbox">${tok(r.p[2], 52)}<span>→</span><span class="qbox">?</span></div>${r.o.map((o, i) => `<div class="opt">${tok(o, 46)}${bubble(i)}</div>`).join('')}</div>`).join('')}</div>`,
  answers: rows.map((r, n) => `${n + 1}. ${L(r.a)} — ${r.why}`)
});

function matrixItem() {
  const kinds = shuffle(['circle', 'square', 'triangle', 'star', 'heart', 'hexagon', 'diamond']).slice(0, 2);
  const cols = shuffle([C.red, C.blue, C.green, C.yellow, C.purple]).slice(0, 2);
  const rule = pick(['shape-row', 'color-row']);
  const cell = (r, c) => rule === 'shape-row' ? { k: kinds[r], f: cols[c] } : { k: kinds[c], f: cols[r] };
  const ans = cell(1, 1);
  const wrong = [{ k: ans.k, f: cols.find(x => x !== ans.f) }, { k: kinds.find(x => x !== ans.k), f: ans.f }, { k: kinds.find(x => x !== ans.k), f: cols.find(x => x !== ans.f) }];
  const opts = shuffle([ans, ...wrong]);
  return { cells: [cell(0, 0), cell(0, 1), cell(1, 0)], opts, a: opts.indexOf(ans) };
}
A.matrix = ({ n = 4, title = 'Figure Matrices', skill = 'Non-Verbal Reasoning' }) => {
  const items = nums(n).map(matrixItem);
  return {
    title, skill,
    en: 'Look across and down. Which picture fills the empty box? Fill in the bubble.',
    kr: '가로줄과 세로줄에서 무엇이 바뀌고 무엇이 그대로인지(모양? 색?) 먼저 말해 보게 하세요.',
    body: `<div class="grid2">${items.map((it, q) => `<div class="card mx"><span class="no">${q + 1}</span><div class="mgrid">${it.cells.map(c => `<i>${shape(c.k, { size: 44, fill: c.f })}</i>`).join('')}<i class="q">?</i></div><div class="mopts">${it.opts.map((o, i) => `<div class="opt">${shape(o.k, { size: 34, fill: o.f })}${bubble(i)}</div>`).join('')}</div></div>`).join('')}</div>`,
    answers: items.map((it, q) => `${q + 1}. ${L(it.a)}`)
  };
};

A.series = ({ n = 5, title = 'Figure Series', skill = 'Non-Verbal Reasoning' }) => {
  const items = nums(n).map(() => {
    const k = pick(['arrow', 'flag', 'L', 'halfcircle', 'moon']);
    const step = pick([45, 90]);
    const start = pick([0, 90, 180]);
    const seq = [0, 1, 2, 3].map(i => start + step * i);
    const ans = start + step * 4;
    const opts = shuffle([ans, ans + step, ans + step * 2, ans + step * 3]);
    return { k, seq, opts, a: opts.indexOf(ans) };
  });
  return {
    title, skill,
    en: 'The shape turns the same way each time. Which comes next?',
    kr: '도형이 시계 방향으로 몇 칸씩 도는지 손가락으로 따라가 보게 하세요.',
    body: `<div class="rows">${items.map((it, q) => `<div class="row pat"><span class="no">${q + 1}</span><div class="seqs">${it.seq.map(r => shape(it.k, { size: 48, fill: C.navy, rot: r })).join('')}<span class="qbox">?</span></div><div class="pat-opts">${it.opts.map((r, i) => `<div class="opt">${shape(it.k, { size: 40, fill: C.navy, rot: r })}${bubble(i)}</div>`).join('')}</div></div>`).join('')}</div>`,
    answers: items.map((it, q) => `${q + 1}. ${L(it.a)}`)
  };
};

A.blockCount = ({ stacks, title = 'Count the Blocks', skill = 'Spatial Reasoning' }) => ({
  title, skill,
  en: 'How many blocks are in each stack? Some blocks are hiding underneath!',
  kr: '보이지 않는 아래쪽 블록도 세어야 해요. 위 블록은 반드시 아래 블록 위에 놓여 있다는 걸 알려 주세요. 실제 블록으로 쌓아 보면 더 좋아요.',
  body: `<div class="grid3">${stacks.map((s, n) => `<div class="card"><span class="no">${n + 1}</span>${blocks(s, 150, [C.blue, C.red, C.green, C.yellow2][n % 4])}<p>${box(13)} blocks</p></div>`).join('')}</div>`,
  answers: stacks.map((s, n) => `${n + 1}. ${s.length}`)
});

A.symmetry = ({ shapes: sh, title = 'Mirror Drawing', skill = 'Symmetry' }) => {
  const N = 8, g = 22;
  const grid = pts => { let s = ''; for (let y = 0; y <= N; y++) for (let x = 0; x <= N; x++) s += `<circle cx="${x * g + 10}" cy="${y * g + 10}" r="2" fill="${C.grey}"/>`; const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x * g + 10} ${y * g + 10}`).join(''); return `<svg viewBox="0 0 ${N * g + 20} ${N * g + 20}" width="220">${s}<path d="M${N / 2 * g + 10} 0V${N * g + 20}" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 4"/><path d="${path}" fill="none" stroke="${C.navy}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>`; };
  return {
    title, skill,
    en: 'Draw the other half so both sides match, like a mirror.',
    kr: '빨간 점선이 거울입니다. 점의 개수를 세어 반대쪽에 같은 거리로 그리세요.',
    body: `<div class="grid2">${sh.map((p, n) => `<div class="card"><span class="no">${n + 1}</span>${grid(p)}</div>`).join('')}</div>`,
    answers: ['점선을 기준으로 왼쪽 그림과 좌우 대칭이면 정답입니다.']
  };
};

A.maze = ({ size = 12, title = 'Find the Way', skill = 'Visual Planning', from = 'bee', to = 'flower' }) => {
  const N = size, W = Array.from({ length: N }, () => Array.from({ length: N }, () => ({ r: true, b: true, v: false })));
  const stack = [[0, 0]]; W[0][0].v = true;
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy]).filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !W[b][a].v);
    if (!nb.length) { stack.pop(); continue; }
    const [nx, ny] = pick(nb);
    if (nx > x) W[y][x].r = false; if (nx < x) W[ny][nx].r = false; if (ny > y) W[y][x].b = false; if (ny < y) W[ny][nx].b = false;
    W[ny][nx].v = true; stack.push([nx, ny]);
  }
  const c = 34; let d = `M0 0H${N * c}M0 0V${N * c}`;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (W[y][x].r && !(x === N - 1 && y === N - 1)) d += `M${(x + 1) * c} ${y * c}V${(y + 1) * c}`; if (W[y][x].b) d += `M${x * c} ${(y + 1) * c}H${(x + 1) * c}`; }
  return {
    title, skill,
    en: `Help the ${from} get to the ${to}. Draw a line without crossing any walls.`,
    kr: '연필을 떼지 않고 길을 따라가 보세요. 막히면 돌아와서 다른 길을 찾는 것도 문제해결 연습입니다.',
    body: `<div class="maze"><span class="m-from">${icon(from, 60)}</span><svg viewBox="-4 -4 ${N * c + 8} ${N * c + 8}" width="${N * c * 1.05}"><path d="${d}" stroke="${C.navy}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M0 2V${c - 2}" stroke="#fff" stroke-width="7"/></svg><span class="m-to">${icon(to, 60)}</span></div>`,
    answers: ['벽을 넘지 않고 출발점에서 도착점까지 이어지면 정답입니다.']
  };
};

A.spotDiff = ({ items, diffs, title = 'Spot the Difference', skill = 'Visual Discrimination' }) => {
  const right = items.map(x => x.slice());
  diffs.forEach(([i, change]) => { right[i] = change === null ? null : [change, ...right[i].slice(1)]; });
  return {
    title, skill,
    en: `Find ${diffs.length} differences between the two pictures. Circle them on the bottom picture.`,
    kr: '위와 아래 그림을 왼쪽부터 차례로 비교하면 놓치지 않아요. 찾을 때마다 아래 별에 색칠하세요.',
    body: `${scene(items, 74)}${scene(right.filter(Boolean), 74)}<div class="stars">${nums(diffs.length).map(() => icon('star', 30)).join('')}</div>`,
    answers: diffs.map(([i, ch], n) => `${n + 1}. ${items[i][0]} → ${ch === null ? '없어짐' : ch}`)
  };
};

A.sameShape = ({ n = 5, title = 'Find the Match', skill = 'Visual Discrimination' }) => {
  const rows = nums(n).map(() => {
    const k = pick(['flag', 'L']);
    const r = pick([0, 90, 180, 270]);
    const target = { r, m: false };
    const opts = shuffle([target, { r: r + 90, m: false }, { r, m: true }, { r: r + 180, m: false }]);
    return { k, target, opts, a: opts.indexOf(target) };
  });
  const draw = (k, o, s) => `<span style="display:inline-block;transform:${o.m ? 'scaleX(-1)' : 'none'}">${shape(k, { size: s, fill: C.green2, rot: o.r })}</span>`;
  return {
    title, skill,
    en: 'Find the shape that is exactly the same as the first one. Fill in the bubble.',
    kr: '돌아가거나 뒤집힌 모양은 같은 모양이 아니에요. 방향까지 똑같은 것을 고르세요.',
    body: `<div class="rows">${rows.map((r, q) => `<div class="row"><span class="no">${q + 1}</span><div class="target">${draw(r.k, r.target, 64)}</div><span class="arrow">→</span>${r.opts.map((o, i) => `<div class="opt">${draw(r.k, o, 56)}${bubble(i)}</div>`).join('')}</div>`).join('')}</div>`,
    answers: rows.map((r, q) => `${q + 1}. ${L(r.a)}`)
  };
};

A.sortTable = ({ cats, items, title = 'Sort It Out', skill = 'Classification', en, kr }) => ({
  title, skill,
  en: en || `Draw a line from each picture to the right group.`,
  kr: kr || '그림 하나씩 “이건 어디에 들어갈까?” 물어보며 알맞은 상자에 선을 이으세요.',
  body: `<div class="sort-pics">${items.map(([ic]) => icon(ic, 66)).join('')}</div><div class="sort-bins">${cats.map(c => `<div class="bin"><b>${esc(c)}</b></div>`).join('')}</div>`,
  answers: cats.map((c, k) => `${c}: ${items.filter(x => x[1] === k).map(x => x[0]).join(', ')}`)
});

A.ifThen = ({ title = 'If… Then…', skill = 'Logical Thinking' }) => {
  const kinds = ['circle', 'square', 'triangle'], cols = [['red', C.red], ['blue', C.blue], ['yellow', C.yellow]];
  const cells = nums(15).map(() => ({ k: pick(kinds), c: pick(cols) }));
  const rules = [['If it is a red shape, circle it.', x => x.c[0] === 'red'], ['If it is a square, put an X on it.', x => x.k === 'square'], ['If it is a yellow triangle, color a ★ under it.', x => x.c[0] === 'yellow' && x.k === 'triangle']];
  return {
    title, skill,
    en: 'Follow the rules. Check each shape one by one.',
    kr: '규칙을 하나씩 적용하세요. 한 도형이 두 규칙에 모두 해당하면 둘 다 표시합니다.',
    body: `<ol class="rules">${rules.map(r => `<li>${r[0]}</li>`).join('')}</ol><div class="ifgrid">${cells.map((x, i) => `<div><span class="idx">${i + 1}</span>${shape(x.k, { size: 54, fill: x.c[1] })}<i>☆</i></div>`).join('')}</div>`,
    answers: rules.map((r, k) => `규칙 ${k + 1}: ${cells.map((x, i) => r[1](x) ? i + 1 : null).filter(Boolean).join(', ') || '없음'}번`)
  };
};

A.sense = ({ items, title = 'Does It Make Sense?', skill = 'Critical Thinking' }) => ({
  title, skill,
  en: 'Read each sentence. Is it sensible or silly? Fill in a bubble. Fix the silly ones.',
  kr: '말이 되는 문장인지 판단하고, 이상한 문장은 “because…”로 이유를 말한 뒤 바르게 고쳐 보게 하세요.',
  body: `<div class="rows">${items.map(([s, ic], n) => `<div class="row sense"><span class="no">${n + 1}</span>${icon(ic, 56)}<p class="sent">${esc(s)}</p><div class="yn"><span>${bubble(0, '✓')}sensible</span><span>${bubble(1, '✗')}silly</span></div></div>`).join('')}</div>`,
  answers: items.map(([s, , ok, fix], n) => `${n + 1}. ${ok ? 'sensible' : 'silly — ' + fix}`)
});

A.factOpinion = ({ items, title = 'Fact or Opinion?', skill = 'Critical Thinking' }) => ({
  title, skill,
  en: 'A fact can be checked. An opinion is what someone thinks or feels. Fill in a bubble.',
  kr: '사실은 확인할 수 있는 것, 의견은 사람마다 다를 수 있는 생각입니다. “I think”, “best”, “yummy” 같은 말이 힌트예요.',
  body: `<div class="rows">${items.map(([s], n) => `<div class="row sense"><span class="no">${n + 1}</span><p class="sent">${esc(s)}</p><div class="yn"><span>${bubble(0, 'F')}fact</span><span>${bubble(1, 'O')}opinion</span></div></div>`).join('')}</div>`,
  answers: items.map(([s, f], n) => `${n + 1}. ${f ? 'fact' : 'opinion'}`)
});

/* ================= SCIENCE · INQUIRY · READINESS ================= */
A.wonder = ({ items, topic, title = 'See · Think · Wonder', skill = 'Inquiry' }) => ({
  title, skill,
  en: `Look closely at the picture about ${topic}. What do you see, think, and wonder?`,
  kr: 'IB PYP 수업에서 자주 쓰는 사고 루틴입니다. 정답은 없고, 아이의 말을 그대로 받아 적어 주세요.',
  body: `${scene(items, 70)}<div class="stw">${[['I see…', '눈에 보이는 것'], ['I think…', '그래서 드는 생각'], ['I wonder…', '궁금한 점']].map(([a, b]) => `<div><b>${a}</b><small>${b}</small>${lines(3)}</div>`).join('')}</div>`,
  answers: null
});

A.interview = ({ qs, title = 'Interview Practice', skill = 'Speaking' }) => ({
  title, skill,
  en: 'Answer each question in a full sentence. Look at the listener and speak clearly.',
  kr: '입학 인터뷰에서 자주 나오는 질문입니다. 부모님이 선생님 역할을 하고, 잘한 항목에 체크해 주세요.',
  body: `<div class="rows">${qs.map(([q, hint], n) => `<div class="iv"><p><span class="no">${n + 1}</span><b>${esc(q)}</b></p><p class="hint">Try: ${esc(hint)}</p><div class="checks"><span><i></i>full sentence</span><span><i></i>eye contact</span><span><i></i>clear voice</span></div></div>`).join('')}</div>`,
  answers: null
});

A.planner = ({ weeks, title = 'My Plan', skill = 'Study Habits' }) => ({
  title, skill,
  en: 'Do one page a day. Color a star when you finish!',
  kr: '하루 15분, 정해진 시간에 하는 습관이 가장 중요합니다. 끝낸 날에 별을 색칠하고 주말에 함께 돌아보세요.',
  body: `<table class="plan"><tr><th></th>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => `<th>${d}</th>`).join('')}</tr>${weeks.map(([w, items]) => `<tr><th>${esc(w)}</th>${items.map(t => `<td><span>${esc(t)}</span>${icon('star', 26)}</td>`).join('')}</tr>`).join('')}</table>`,
  answers: null
});

A.checklist = ({ groups, title = 'Ready Checklist', skill = 'School Readiness' }) => ({
  title, skill,
  en: 'Can I do it? Check the box when you can.',
  kr: '아이와 함께 하나씩 해 보고 할 수 있는 항목에 체크하세요. 아직인 항목은 이 책의 해당 단원으로 연습합니다.',
  body: `<div class="cl">${groups.map(([g, its]) => `<div><h4>${esc(g)}</h4><ul>${its.map(t => `<li><i></i>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>`,
  answers: null
});

A.weatherMatch = ({ title = 'Dress for the Weather', skill = 'Weather' }) => {
  const w = [['sun', 'sunglasses'], ['rain', 'umbrella'], ['snowman', 'mitten'], ['cloud', 'scarf']];
  const right = shuffle(w.map(x => x[1]));
  return {
    title, skill,
    en: 'Draw a line from each kind of weather to what you need.',
    kr: '날씨와 필요한 물건을 이어 보고, “When it is rainy, I need an umbrella.”처럼 문장으로 말해 보세요.',
    body: `<div class="match">${w.map(([a], i) => `<div class="m-row"><div class="m-l">${icon(a, 80)}<span class="dot"></span></div><div class="m-r"><span class="dot"></span>${icon(right[i], 76)}</div></div>`).join('')}</div>`,
    answers: w.map(([a, b]) => `${a} → ${b}`)
  };
};

module.exports = { A, seed, shuffle, pick, ri, scene, icon };
