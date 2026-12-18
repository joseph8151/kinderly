/* Kinderly 샘플북 일러스트 — 단순한 평면 SVG. viewBox 0 0 100 100 */
'use strict';

const C = {
  red: '#C8553D', red2: '#A8432F', orange: '#E39B4E', yellow: '#E8C468', yellow2: '#D9AE45',
  green: '#6E9B6A', green2: '#4C7A52', blue: '#5B86B5', blue2: '#3F6690', navy: '#2F4A6D',
  brown: '#9A7150', brown2: '#77553A', pink: '#E8A9A2', grey: '#A3A8AD', grey2: '#7C8288',
  cream: '#F4E9D8', white: '#FFFFFF', ink: '#2A2F2C', purple: '#8A6E9E', sky: '#BFD6EA'
};

const eye = (x, y, r = 3.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .32}" fill="#fff"/>`;

const I = {
  apple: `<path d="M50 30c-8-6-26-6-30 10-4 17 6 36 16 40 5 2 9 0 14-1 5 1 9 3 14 1 10-4 20-23 16-40-4-16-22-16-30-10z" fill="${C.red}"/><path d="M50 31c0-8 2-14 6-18" stroke="${C.brown2}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 22c6-8 16-8 20-5-4 7-13 9-20 5z" fill="${C.green}"/><ellipse cx="34" cy="44" rx="4" ry="8" fill="#fff" opacity=".35"/>`,
  ant: `<g fill="${C.ink}"><circle cx="26" cy="52" r="10"/><circle cx="46" cy="55" r="8"/><ellipse cx="70" cy="56" rx="15" ry="12"/></g><g stroke="${C.ink}" stroke-width="3" stroke-linecap="round" fill="none"><path d="M42 62l-6 16M48 63l2 16M54 62l8 15"/><path d="M22 44l-6-12M28 43l4-13"/></g>${eye(23, 50, 2.4)}`,
  ball: `<circle cx="50" cy="52" r="34" fill="${C.blue}"/><path d="M18 46c20 6 44 6 64 0M30 24c10 16 12 40 4 58M70 24c-10 16-12 40-4 58" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/>`,
  bed: `<rect x="12" y="54" width="76" height="16" rx="3" fill="${C.blue}"/><rect x="12" y="34" width="10" height="46" rx="2" fill="${C.brown}"/><rect x="78" y="44" width="10" height="36" rx="2" fill="${C.brown}"/><rect x="22" y="46" width="22" height="10" rx="5" fill="#fff" stroke="${C.grey}" stroke-width="1.5"/><path d="M40 54h38v-6c0-4-3-6-7-6H44c-3 0-4 2-4 4z" fill="${C.sky}"/>`,
  bee: `<path d="M30 40c-6-14 6-22 14-12M58 30c4-14 20-10 12 6" fill="${C.sky}" stroke="${C.blue2}" stroke-width="2"/><ellipse cx="50" cy="56" rx="28" ry="20" fill="${C.yellow}"/><path d="M42 37c-4 12-4 26 0 38M56 37c4 12 4 26 0 38" stroke="${C.ink}" stroke-width="7"/><path d="M78 56l10 0" stroke="${C.ink}" stroke-width="3"/>${eye(30, 52)}`,
  bus: `<rect x="10" y="26" width="80" height="44" rx="8" fill="${C.yellow}"/><rect x="16" y="33" width="16" height="14" rx="2" fill="${C.sky}"/><rect x="36" y="33" width="16" height="14" rx="2" fill="${C.sky}"/><rect x="56" y="33" width="16" height="14" rx="2" fill="${C.sky}"/><rect x="76" y="33" width="9" height="22" rx="2" fill="${C.sky}"/><rect x="10" y="54" width="62" height="4" fill="${C.yellow2}"/><circle cx="28" cy="72" r="8" fill="${C.ink}"/><circle cx="72" cy="72" r="8" fill="${C.ink}"/><circle cx="28" cy="72" r="3" fill="${C.grey}"/><circle cx="72" cy="72" r="3" fill="${C.grey}"/>`,
  cat: `<path d="M24 34l4-20 16 14M76 34l-4-20-16 14" fill="${C.orange}"/><ellipse cx="50" cy="52" rx="30" ry="26" fill="${C.orange}"/><path d="M29 20l3 9 6-4zM71 20l-3 9-6-4z" fill="${C.pink}"/>${eye(39, 48)}${eye(61, 48)}<path d="M46 58h8l-4 5z" fill="${C.pink}"/><path d="M50 63c-2 4-7 5-10 2M50 63c2 4 7 5 10 2M22 56l-12-2M22 61l-12 3M78 56l12-2M78 61l12 3" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  cake: `<rect x="20" y="50" width="60" height="30" rx="4" fill="${C.pink}"/><path d="M20 58c8 6 12-4 20 2s12-4 20 2 12-4 20 2v-10H20z" fill="#fff"/><rect x="16" y="78" width="68" height="6" rx="3" fill="${C.grey}"/><rect x="47" y="30" width="6" height="20" fill="${C.sky}"/><path d="M50 16c5 6 4 12 0 13-4-1-5-7 0-13z" fill="${C.orange}"/>`,
  car: `<path d="M14 62v-10c0-4 3-6 7-7l10-2 10-12c2-2 4-3 7-3h16c3 0 5 1 7 4l7 11 7 2c3 1 5 3 5 7v10z" fill="${C.red}"/><path d="M44 33h10v12H35zM58 33h8l6 12H58z" fill="${C.sky}"/><circle cx="30" cy="64" r="9" fill="${C.ink}"/><circle cx="72" cy="64" r="9" fill="${C.ink}"/><circle cx="30" cy="64" r="3.5" fill="${C.grey}"/><circle cx="72" cy="64" r="3.5" fill="${C.grey}"/>`,
  cup: `<path d="M24 32h44l-5 46H29z" fill="${C.blue}"/><path d="M67 40c14 0 14 22-2 22" stroke="${C.blue}" stroke-width="6" fill="none"/><rect x="20" y="28" width="52" height="6" rx="3" fill="${C.blue2}"/><path d="M38 22c-3-4 3-6 0-10M50 22c-3-4 3-6 0-10" stroke="${C.grey}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  dog: `<ellipse cx="50" cy="54" rx="26" ry="24" fill="${C.brown}"/><path d="M26 36c-12 2-14 26-4 32 6-6 8-20 4-32zM74 36c12 2 14 26 4 32-6-6-8-20-4-32z" fill="${C.brown2}"/><ellipse cx="50" cy="64" rx="13" ry="10" fill="${C.cream}"/>${eye(41, 50)}${eye(59, 50)}<ellipse cx="50" cy="60" rx="5" ry="4" fill="${C.ink}"/><path d="M50 64v4M44 70c3 3 9 3 12 0" stroke="${C.ink}" stroke-width="2" fill="none"/>`,
  duck: `<ellipse cx="54" cy="64" rx="30" ry="18" fill="${C.yellow}"/><circle cx="34" cy="38" r="16" fill="${C.yellow}"/><path d="M18 38l-12 4 12 4z" fill="${C.orange}"/>${eye(32, 34)}<path d="M52 60c10-4 20-2 26 4-10 6-20 4-26-4z" fill="${C.yellow2}"/>`,
  egg: `<path d="M50 14c-18 0-28 30-28 44 0 16 12 28 28 28s28-12 28-28c0-14-10-44-28-44z" fill="${C.cream}" stroke="${C.yellow2}" stroke-width="2"/><ellipse cx="40" cy="40" rx="5" ry="9" fill="#fff"/>`,
  fish: `<path d="M16 50c14-22 44-22 58 0-14 22-44 22-58 0z" fill="${C.blue}"/><path d="M72 50l18-14v28z" fill="${C.blue2}"/><path d="M40 36c-6 8-6 20 0 28" stroke="${C.blue2}" stroke-width="3" fill="none"/>${eye(28, 47)}`,
  fox: `<path d="M18 22l14 18M82 22L68 40" stroke="${C.orange}" stroke-width="14" stroke-linecap="round"/><path d="M16 40l34 40 34-40c-6-10-20-14-34-14s-28 4-34 14z" fill="${C.orange}"/><path d="M28 50l22 30 22-30c-6 4-14 4-22 4s-16 0-22-4z" fill="#fff"/>${eye(38, 46)}${eye(62, 46)}<circle cx="50" cy="76" r="4" fill="${C.ink}"/>`,
  frog: `<ellipse cx="50" cy="60" rx="34" ry="22" fill="${C.green}"/><circle cx="32" cy="38" r="12" fill="${C.green}"/><circle cx="68" cy="38" r="12" fill="${C.green}"/><circle cx="32" cy="38" r="7" fill="#fff"/><circle cx="68" cy="38" r="7" fill="#fff"/><circle cx="33" cy="39" r="3.5" fill="${C.ink}"/><circle cx="69" cy="39" r="3.5" fill="${C.ink}"/><path d="M34 64c10 8 22 8 32 0" stroke="${C.green2}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  hat: `<ellipse cx="50" cy="70" rx="40" ry="10" fill="${C.navy}"/><path d="M28 70V34c0-4 3-6 6-6h32c3 0 6 2 6 6v36z" fill="${C.navy}"/><rect x="28" y="54" width="44" height="8" fill="${C.red}"/>`,
  hen: `<path d="M24 52c0-18 12-28 26-28 6 0 10 6 10 14v8c8-2 18-8 24-16 4 18 0 40-20 46-20 6-40-6-40-24z" fill="#fff" stroke="${C.grey}" stroke-width="2"/><path d="M44 22c0-6 6-8 8-4 2-4 8-2 6 4" fill="${C.red}"/><path d="M60 38l10 3-10 4z" fill="${C.orange}"/>${eye(52, 35, 2.8)}<path d="M36 80v8M48 82v8" stroke="${C.orange}" stroke-width="3"/>`,
  house: `<path d="M14 48L50 18l36 30z" fill="${C.red}"/><rect x="22" y="46" width="56" height="38" fill="${C.cream}"/><rect x="43" y="60" width="14" height="24" fill="${C.brown}"/><rect x="28" y="54" width="10" height="10" fill="${C.sky}"/><rect x="62" y="54" width="10" height="10" fill="${C.sky}"/>`,
  kite: `<path d="M50 10l24 30-24 34-24-34z" fill="${C.red}"/><path d="M50 10v64M26 40h48" stroke="#fff" stroke-width="2"/><path d="M50 74c-6 6 6 8 0 14s6 8 0 10" stroke="${C.ink}" stroke-width="2" fill="none"/><path d="M44 84l-6-2 2 6zM56 92l6-2-2 6z" fill="${C.yellow}"/>`,
  leaf: `<path d="M20 80C20 40 46 18 84 16c0 40-24 64-64 64z" fill="${C.green}"/><path d="M20 80C40 60 56 44 72 30M40 62l-2-14M54 48l12-2" stroke="${C.green2}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  moon: `<path d="M62 14C40 16 24 32 24 52s16 36 38 36c8 0 15-2 20-6-22 2-38-14-38-32s14-32 32-34c-4-1-9-2-14-2z" fill="${C.yellow}"/>`,
  nest: `<ellipse cx="38" cy="52" rx="9" ry="11" fill="${C.sky}"/><ellipse cx="54" cy="50" rx="9" ry="11" fill="${C.sky}"/><ellipse cx="66" cy="54" rx="8" ry="10" fill="${C.sky}"/><path d="M14 56c4 18 18 26 36 26s32-8 36-26z" fill="${C.brown}"/><path d="M18 62c20 4 44 4 64 0M24 70c18 3 34 3 52 0" stroke="${C.brown2}" stroke-width="2.5" fill="none"/>`,
  pig: `<path d="M24 30l6 14M76 30l-6 14" stroke="${C.pink}" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="54" r="30" fill="${C.pink}"/><ellipse cx="50" cy="62" rx="13" ry="9" fill="#F3C6C0"/><circle cx="45" cy="62" r="2.6" fill="${C.red2}"/><circle cx="55" cy="62" r="2.6" fill="${C.red2}"/>${eye(38, 46)}${eye(62, 46)}`,
  pencil: `<g transform="rotate(-40 50 50)"><rect x="18" y="42" width="54" height="16" fill="${C.yellow}"/><rect x="10" y="42" width="10" height="16" fill="${C.pink}"/><rect x="18" y="42" width="5" height="16" fill="${C.grey}"/><path d="M72 42l16 8-16 8z" fill="${C.cream}"/><path d="M83 47.5l5 2.5-5 2.5z" fill="${C.ink}"/><path d="M18 50h54" stroke="${C.yellow2}" stroke-width="2"/></g>`,
  pen: `<g transform="rotate(-40 50 50)"><rect x="14" y="43" width="56" height="14" rx="3" fill="${C.blue}"/><rect x="24" y="40" width="22" height="4" rx="2" fill="${C.blue2}"/><path d="M70 43l16 7-16 7z" fill="${C.grey}"/></g>`,
  sun: `<g stroke="${C.orange}" stroke-width="6" stroke-linecap="round"><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/></g><circle cx="50" cy="50" r="22" fill="${C.yellow}"/>`,
  star: `<path d="M50 10l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z" fill="${C.yellow}" stroke="${C.yellow2}" stroke-width="2" stroke-linejoin="round"/>`,
  tree: `<rect x="44" y="56" width="12" height="32" fill="${C.brown}"/><circle cx="50" cy="40" r="26" fill="${C.green}"/><circle cx="34" cy="50" r="14" fill="${C.green}"/><circle cx="66" cy="50" r="14" fill="${C.green}"/><circle cx="42" cy="32" r="6" fill="${C.green2}" opacity=".4"/>`,
  box: `<path d="M20 36l30-14 30 14-30 14z" fill="${C.yellow}"/><path d="M20 36v34l30 14V50z" fill="${C.yellow2}"/><path d="M80 36v34L50 84V50z" fill="${C.brown}"/>`,
  book: `<path d="M50 28c-10-8-26-8-38-4v50c12-4 28-4 38 4z" fill="${C.blue}"/><path d="M50 28c10-8 26-8 38-4v50c-12-4-28-4-38 4z" fill="${C.blue2}"/><path d="M20 36c8-2 18-2 24 1M20 46c8-2 18-2 24 1M56 37c6-3 16-3 24-1M56 47c6-3 16-3 24-1" stroke="#fff" stroke-width="2" opacity=".7"/>`,
  bag: `<rect x="22" y="30" width="56" height="56" rx="10" fill="${C.red}"/><path d="M36 30v-6c0-8 28-8 28 0v6" stroke="${C.red2}" stroke-width="5" fill="none"/><rect x="32" y="52" width="36" height="22" rx="5" fill="${C.red2}"/><rect x="46" y="48" width="8" height="10" rx="2" fill="${C.yellow}"/>`,
  flower: `<path d="M50 56v32" stroke="${C.green2}" stroke-width="5"/><path d="M50 76c-10-10-22-6-22-6s8 12 22 6zM50 72c8-10 20-8 20-8s-6 12-20 8z" fill="${C.green}"/><g fill="${C.pink}"><circle cx="50" cy="22" r="12"/><circle cx="68" cy="36" r="12"/><circle cx="62" cy="56" r="12"/><circle cx="38" cy="56" r="12"/><circle cx="32" cy="36" r="12"/></g><circle cx="50" cy="40" r="10" fill="${C.yellow}"/>`,
  boat: `<path d="M12 62h76l-12 18H24z" fill="${C.brown}"/><path d="M52 14v46" stroke="${C.brown2}" stroke-width="4"/><path d="M54 18l28 38H54z" fill="#fff" stroke="${C.grey}" stroke-width="2"/><path d="M50 24L28 56h22z" fill="${C.red}"/><path d="M6 86c8-4 14 4 22 0s14 4 22 0 14 4 22 0 14 4 22 0" stroke="${C.blue}" stroke-width="3" fill="none"/>`,
  key: `<circle cx="28" cy="50" r="16" fill="none" stroke="${C.yellow2}" stroke-width="8"/><path d="M44 50h44M74 50v14M84 50v10" stroke="${C.yellow2}" stroke-width="8" stroke-linecap="round"/>`,
  bell: `<path d="M50 16c-16 0-24 14-24 30v16l-8 10h64l-8-10V46c0-16-8-30-24-30z" fill="${C.yellow}"/><circle cx="50" cy="78" r="7" fill="${C.yellow2}"/><circle cx="50" cy="14" r="4" fill="${C.yellow2}"/>`,
  milk: `<path d="M30 30l8-14h24l8 14v56H30z" fill="#fff" stroke="${C.blue}" stroke-width="3"/><path d="M30 30h40" stroke="${C.blue}" stroke-width="3"/><rect x="30" y="48" width="40" height="22" fill="${C.blue}"/><path d="M50 52c-6 4-6 10 0 14 6-4 6-10 0-14z" fill="#fff"/>`,
  banana: `<path d="M20 30c4 30 26 48 60 40 6-2 6-8 2-8-28 6-44-8-52-32-2-6-10-6-10 0z" fill="${C.yellow}"/><path d="M18 26l4 6" stroke="${C.brown2}" stroke-width="5" stroke-linecap="round"/>`,
  carrot: `<path d="M38 30l24 0-8 58c-1 4-7 4-8 0z" fill="${C.orange}"/><path d="M44 30c-6-10-14-12-14-12s4 10 10 14M50 30c0-12 4-18 4-18s4 10-2 18M56 30c6-10 14-10 14-10s-4 10-12 12" fill="${C.green}"/><path d="M42 44h8M44 58h8M46 72h6" stroke="#C47E36" stroke-width="2.5"/>`,
  orange: `<circle cx="50" cy="54" r="30" fill="${C.orange}"/><path d="M50 24c0-6 2-10 6-12" stroke="${C.brown2}" stroke-width="3" fill="none"/><path d="M54 22c8-6 16-2 16-2s-8 8-16 2z" fill="${C.green}"/><circle cx="40" cy="44" r="2" fill="#F2B470"/><circle cx="60" cy="60" r="2" fill="#F2B470"/>`,
  grapes: `<path d="M50 20v-8" stroke="${C.brown2}" stroke-width="4"/><path d="M52 16c8-6 18-2 18-2s-8 8-18 2z" fill="${C.green}"/><g fill="${C.purple}"><circle cx="38" cy="30" r="10"/><circle cx="58" cy="30" r="10"/><circle cx="48" cy="46" r="10"/><circle cx="30" cy="46" r="10"/><circle cx="66" cy="46" r="10"/><circle cx="40" cy="62" r="10"/><circle cx="58" cy="62" r="10"/><circle cx="49" cy="78" r="10"/></g>`,
  umbrella: `<path d="M10 50C12 26 30 14 50 14s38 12 40 36c-6-6-14-6-20 0-6-6-14-6-20 0-6-6-14-6-20 0-6-6-14-6-20 0z" fill="${C.red}"/><path d="M50 14v60c0 10 14 10 14 0" stroke="${C.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  shoe: `<path d="M12 64V42c0-4 4-6 8-4l10 6c6 4 12 6 20 6h12c14 0 26 6 26 16v4H12z" fill="${C.blue}"/><rect x="10" y="66" width="80" height="10" rx="4" fill="${C.ink}"/><path d="M34 46l6-6M42 50l6-6" stroke="#fff" stroke-width="2.5"/>`,
  sock: `<path d="M34 12h28v44c0 6 2 8 6 12l8 8c6 6 2 16-6 14-6-1-10-4-14-8L38 72c-4-4-4-8-4-12z" fill="${C.green}"/><rect x="34" y="12" width="28" height="12" fill="${C.green2}"/><path d="M34 36h28M34 44h28" stroke="#fff" stroke-width="3"/>`,
  cookie: `<circle cx="50" cy="50" r="34" fill="#D4A26A"/><g fill="${C.brown2}"><circle cx="38" cy="38" r="4"/><circle cx="60" cy="34" r="3.5"/><circle cx="62" cy="58" r="4"/><circle cx="42" cy="62" r="3.5"/><circle cx="52" cy="48" r="3"/></g>`,
  cloud: `<path d="M26 70c-12 0-16-16-6-22 0-14 18-20 26-10 6-14 30-12 32 6 12 0 16 20 2 26z" fill="#fff" stroke="${C.sky}" stroke-width="3"/>`,
  rain: `<path d="M26 56c-12 0-16-16-6-22 0-14 18-20 26-10 6-14 30-12 32 6 12 0 16 20 2 26z" fill="${C.grey}"/><g stroke="${C.blue}" stroke-width="4" stroke-linecap="round"><path d="M30 66l-4 10M50 66l-4 10M70 66l-4 10M40 80l-3 8M60 80l-3 8"/></g>`,
  snowman: `<circle cx="50" cy="66" r="22" fill="#fff" stroke="${C.sky}" stroke-width="3"/><circle cx="50" cy="32" r="15" fill="#fff" stroke="${C.sky}" stroke-width="3"/><path d="M50 34l12 3-12 3z" fill="${C.orange}"/>${eye(45, 28, 2.4)}${eye(55, 28, 2.4)}<rect x="36" y="44" width="28" height="6" rx="3" fill="${C.red}"/><circle cx="50" cy="60" r="2.5" fill="${C.ink}"/><circle cx="50" cy="70" r="2.5" fill="${C.ink}"/>`,
  rocket: `<path d="M50 8c14 12 18 30 14 52H36c-4-22 0-40 14-52z" fill="#fff" stroke="${C.grey}" stroke-width="2.5"/><circle cx="50" cy="34" r="7" fill="${C.sky}" stroke="${C.blue2}" stroke-width="2"/><path d="M36 48l-12 18h14zM64 48l12 18H62z" fill="${C.red}"/><path d="M42 62c2 10 6 16 8 22 2-6 6-12 8-22z" fill="${C.orange}"/>`,
  crown: `<path d="M14 72l-2-42 22 18 16-26 16 26 22-18-2 42z" fill="${C.yellow}"/><rect x="14" y="70" width="72" height="10" fill="${C.yellow2}"/><circle cx="50" cy="56" r="5" fill="${C.red}"/><circle cx="30" cy="60" r="4" fill="${C.blue}"/><circle cx="70" cy="60" r="4" fill="${C.blue}"/>`,
  jam: `<rect x="26" y="34" width="48" height="50" rx="8" fill="${C.red}"/><rect x="22" y="22" width="56" height="14" rx="3" fill="${C.cream}" stroke="${C.brown}" stroke-width="2"/><rect x="34" y="50" width="32" height="20" rx="3" fill="#fff"/><path d="M42 60h16" stroke="${C.red}" stroke-width="3"/>`,
  yoyo: `<circle cx="50" cy="60" r="26" fill="${C.purple}"/><circle cx="50" cy="60" r="10" fill="#fff"/><path d="M50 50V8" stroke="${C.ink}" stroke-width="2"/>`,
  van: `<path d="M8 70V34c0-4 3-6 6-6h46c6 0 10 4 14 10l10 12c3 4 8 6 8 12v8z" fill="${C.green}"/><path d="M64 34l12 14H64z" fill="${C.sky}"/><rect x="16" y="36" width="40" height="14" rx="2" fill="${C.sky}"/><circle cx="26" cy="72" r="8" fill="${C.ink}"/><circle cx="74" cy="72" r="8" fill="${C.ink}"/>`,
  web: `<g stroke="${C.grey2}" stroke-width="2" fill="none"><path d="M50 10v80M10 50h80M22 22l56 56M78 22L22 78"/><path d="M50 22l20 8 8 20-8 20-20 8-20-8-8-20 8-20z"/><path d="M50 36l10 4 4 10-4 10-10 4-10-4-4-10 4-10z"/></g><circle cx="64" cy="64" r="6" fill="${C.ink}"/>`,
  zebra: `<ellipse cx="54" cy="56" rx="28" ry="18" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M26 50c-6-14-2-26 4-30l8 4c0 10-2 18-4 26z" fill="#fff" stroke="${C.ink}" stroke-width="2"/><g stroke="${C.ink}" stroke-width="5"><path d="M44 40v30M56 38v36M68 40v30M30 28l8 2M28 38l8 2"/></g><path d="M36 72v18M72 72v18" stroke="${C.ink}" stroke-width="6"/>`,
  igloo: `<path d="M12 80c0-28 16-48 38-48s38 20 38 48z" fill="#fff" stroke="${C.sky}" stroke-width="3"/><path d="M40 80V66c0-6 4-10 10-10s10 4 10 10v14z" fill="${C.blue2}"/><path d="M14 66h72M20 52h60M34 40h32M30 52v14M70 52v14M50 32v8" stroke="${C.sky}" stroke-width="2"/>`,
  queen: `<circle cx="50" cy="56" r="22" fill="#F1C9A5"/><path d="M28 50c0-16 10-24 22-24s22 8 22 24c-4-6-12-10-22-10s-18 4-22 10z" fill="${C.brown2}"/><path d="M30 26l4-14 8 10 8-12 8 12 8-10 4 14z" fill="${C.yellow}"/>${eye(42, 56, 2.6)}${eye(58, 56, 2.6)}<path d="M44 66c4 3 8 3 12 0" stroke="${C.red2}" stroke-width="2" fill="none"/>`,
  insect: `<ellipse cx="50" cy="58" rx="22" ry="26" fill="${C.red}"/><path d="M50 32v52" stroke="${C.ink}" stroke-width="2.5"/><circle cx="50" cy="28" r="10" fill="${C.ink}"/><g fill="${C.ink}"><circle cx="40" cy="50" r="4"/><circle cx="60" cy="50" r="4"/><circle cx="40" cy="68" r="4"/><circle cx="60" cy="68" r="4"/></g>`,
  octopus: `<path d="M24 50c0-20 12-34 26-34s26 14 26 34z" fill="${C.purple}"/><g stroke="${C.purple}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M28 50c-4 14-12 18-14 26M40 52c-2 14-6 22-8 30M52 52c0 14 0 22 2 30M64 52c2 14 8 20 12 26M74 48c6 10 10 14 14 18"/></g>${eye(42, 38)}${eye(58, 38)}`,
  sprout: `<path d="M50 84V54" stroke="${C.green2}" stroke-width="5"/><path d="M50 58c-14 0-22-10-22-20 12 0 22 8 22 20zM50 54c0-14 10-22 22-22 0 12-10 22-22 22z" fill="${C.green}"/><path d="M22 86h56" stroke="${C.brown}" stroke-width="8" stroke-linecap="round"/>`,
  seed: `<ellipse cx="50" cy="58" rx="12" ry="16" fill="${C.brown}" transform="rotate(20 50 58)"/><path d="M22 84h56" stroke="${C.brown}" stroke-width="8" stroke-linecap="round"/>`,
  toothbrush: `<g transform="rotate(-30 50 50)"><rect x="10" y="46" width="56" height="10" rx="5" fill="${C.blue}"/><rect x="64" y="44" width="24" height="14" rx="3" fill="#fff" stroke="${C.grey}" stroke-width="2"/><path d="M68 44v-8M74 44v-8M80 44v-8M86 44v-8" stroke="${C.sky}" stroke-width="3"/></g>`,
  bowl: `<path d="M12 46h76c0 22-16 36-38 36S12 68 12 46z" fill="${C.blue}"/><path d="M22 46c4-10 16-14 28-14s24 4 28 14z" fill="${C.cream}"/><path d="M70 40l16-24" stroke="${C.grey2}" stroke-width="4" stroke-linecap="round"/>`,
  bird: `<ellipse cx="46" cy="56" rx="26" ry="20" fill="${C.blue}"/><circle cx="68" cy="40" r="13" fill="${C.blue}"/><path d="M80 40l12 4-12 4z" fill="${C.orange}"/>${eye(70, 37, 2.6)}<path d="M30 52c10-4 22 0 26 10-12 4-22 0-26-10z" fill="${C.blue2}"/><path d="M20 58l-12-6 2 14z" fill="${C.blue2}"/>`,
  rabbit: `<ellipse cx="38" cy="22" rx="7" ry="18" fill="#fff" stroke="${C.grey}" stroke-width="2"/><ellipse cx="62" cy="22" rx="7" ry="18" fill="#fff" stroke="${C.grey}" stroke-width="2"/><circle cx="50" cy="56" r="26" fill="#fff" stroke="${C.grey}" stroke-width="2"/>${eye(41, 52)}${eye(59, 52)}<path d="M46 62h8l-4 4z" fill="${C.pink}"/>`,
  bear: `<circle cx="28" cy="30" r="11" fill="${C.brown}"/><circle cx="72" cy="30" r="11" fill="${C.brown}"/><circle cx="50" cy="54" r="30" fill="${C.brown}"/><ellipse cx="50" cy="64" rx="13" ry="10" fill="${C.cream}"/>${eye(39, 48)}${eye(61, 48)}<ellipse cx="50" cy="60" rx="5" ry="4" fill="${C.ink}"/>`,
  lion: `<circle cx="50" cy="52" r="36" fill="${C.orange}"/><circle cx="50" cy="54" r="24" fill="${C.yellow}"/>${eye(42, 50)}${eye(58, 50)}<path d="M46 60h8l-4 5z" fill="${C.brown2}"/><path d="M50 65c-2 3-6 4-8 2M50 65c2 3 6 4 8 2" stroke="${C.ink}" stroke-width="2" fill="none"/>`,
  whale: `<path d="M10 56c0-20 20-30 44-30 22 0 34 14 34 30 0 12-10 20-34 20H26c-10 0-16-8-16-20z" fill="${C.blue2}"/><path d="M88 46l8-14v22z" fill="${C.blue2}"/><path d="M14 60c20 8 50 8 70 0" stroke="${C.sky}" stroke-width="3" fill="none"/>${eye(30, 46)}<path d="M40 18c0-6 4-8 4-8M46 22c2-6 8-6 8-6" stroke="${C.blue}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  tent: `<path d="M50 16L12 84h76z" fill="${C.green}"/><path d="M50 16l-14 68h28z" fill="${C.green2}"/><path d="M50 16v-6" stroke="${C.brown}" stroke-width="3"/><path d="M8 86h84" stroke="${C.brown}" stroke-width="4"/>`,
  gift: `<rect x="18" y="40" width="64" height="44" rx="3" fill="${C.red}"/><rect x="14" y="32" width="72" height="12" rx="3" fill="${C.red2}"/><rect x="45" y="32" width="10" height="52" fill="${C.yellow}"/><path d="M50 32c-10-14-26-10-18-2 4 4 18 2 18 2zM50 32c10-14 26-10 18-2-4 4-18 2-18 2z" fill="${C.yellow}"/>`,
  vase: `<path d="M38 40c-12 8-14 32 0 44h24c14-12 12-36 0-44V28H38z" fill="${C.blue}"/><rect x="34" y="22" width="32" height="8" rx="3" fill="${C.blue2}"/><path d="M42 56h16" stroke="#fff" stroke-width="3"/>`,
  watch: `<rect x="40" y="8" width="20" height="84" rx="6" fill="${C.brown}"/><circle cx="50" cy="50" r="20" fill="#fff" stroke="${C.ink}" stroke-width="4"/><path d="M50 50V38M50 50l8 6" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  zero: `<text x="50" y="74" font-family="Andika, sans-serif" font-size="72" text-anchor="middle" fill="${C.navy}">0</text>`,
  mitten: `<path d="M30 86V44c0-16 8-26 20-26s18 10 18 24v8l8-8c6-4 12 2 8 8L68 70v16z" fill="${C.red}"/><rect x="28" y="76" width="42" height="12" rx="3" fill="#fff" stroke="${C.grey}" stroke-width="2"/>`,
  scarf: `<path d="M16 30c20 10 48 10 68 0v16c-20 10-48 10-68 0z" fill="${C.green}"/><path d="M58 44v40h14V40z" fill="${C.green}"/><path d="M58 84v6M62 84v6M66 84v6M70 84v6" stroke="${C.green2}" stroke-width="2"/><path d="M30 34v14M44 36v14M58 36v14M72 34v14" stroke="${C.green2}" stroke-width="3"/>`,
  sunglasses: `<path d="M8 40h84" stroke="${C.ink}" stroke-width="4"/><rect x="14" y="40" width="30" height="20" rx="8" fill="${C.ink}"/><rect x="56" y="40" width="30" height="20" rx="8" fill="${C.ink}"/>`,
  rock: `<path d="M14 78c-2-16 8-30 22-36 8-12 26-14 36-4 12 6 16 22 14 40z" fill="${C.grey}"/><path d="M36 54c6-2 10 0 14 4M60 46c4 2 6 6 6 10" stroke="${C.grey2}" stroke-width="2.5" fill="none"/>`,
  chair: `<rect x="28" y="12" width="44" height="40" rx="4" fill="${C.brown}"/><rect x="24" y="50" width="52" height="10" rx="2" fill="${C.brown2}"/><path d="M28 60v28M72 60v28" stroke="${C.brown2}" stroke-width="6"/>`,
  magnet: `<path d="M24 20v34c0 16 12 28 26 28s26-12 26-28V20H62v34c0 8-5 14-12 14s-12-6-12-14V20z" fill="${C.red}"/><rect x="24" y="14" width="14" height="12" fill="${C.grey}"/><rect x="62" y="14" width="14" height="12" fill="${C.grey}"/>`,
  wagon: `<rect x="16" y="40" width="58" height="24" rx="3" fill="${C.red}"/><circle cx="28" cy="70" r="9" fill="${C.ink}"/><circle cx="62" cy="70" r="9" fill="${C.ink}"/><path d="M74 46l16-14" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,
  door: `<rect x="26" y="10" width="48" height="80" rx="2" fill="${C.brown}"/><rect x="32" y="16" width="36" height="30" rx="2" fill="${C.brown2}"/><rect x="32" y="52" width="36" height="32" rx="2" fill="${C.brown2}"/><circle cx="64" cy="50" r="4" fill="${C.yellow}"/>`,
  swing: `<path d="M14 14h72M28 14v60M72 14v60" stroke="${C.brown2}" stroke-width="5"/><path d="M40 14v50M60 14v50" stroke="${C.grey2}" stroke-width="2.5"/><rect x="36" y="62" width="28" height="6" rx="2" fill="${C.red}"/>`,
  ruler: `<rect x="8" y="38" width="84" height="24" rx="3" fill="${C.yellow}"/><g stroke="${C.ink}" stroke-width="2"><path d="M16 38v8M26 38v12M36 38v8M46 38v12M56 38v8M66 38v12M76 38v8M86 38v12"/></g>`,
  scissors: `<circle cx="26" cy="70" r="12" fill="none" stroke="${C.red}" stroke-width="6"/><circle cx="26" cy="34" r="12" fill="none" stroke="${C.red}" stroke-width="6"/><path d="M36 64L88 30M36 40l52 34" stroke="${C.grey2}" stroke-width="6" stroke-linecap="round"/>`,
  glue: `<rect x="34" y="34" width="32" height="54" rx="6" fill="${C.cream}" stroke="${C.grey}" stroke-width="2"/><path d="M40 34l4-14h12l4 14z" fill="${C.orange}"/><rect x="36" y="52" width="28" height="18" fill="${C.blue}"/>`,
  crayon: `<g transform="rotate(-40 50 50)"><rect x="18" y="42" width="52" height="16" rx="2" fill="${C.red}"/><path d="M70 42l16 8-16 8z" fill="${C.red2}"/><path d="M28 42v16M60 42v16" stroke="#fff" stroke-width="2"/></g>`,
  water: `<path d="M50 12c14 22 26 36 26 50a26 26 0 01-52 0c0-14 12-28 26-50z" fill="${C.blue}"/><path d="M38 62c0 8 6 14 12 14" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`,
  feather: `<path d="M22 86C30 50 50 22 82 12c-4 34-24 60-60 74z" fill="${C.sky}"/><path d="M22 86C40 60 58 38 76 20" stroke="${C.blue2}" stroke-width="2.5" fill="none"/>`,
  elephant: `<ellipse cx="54" cy="52" rx="30" ry="24" fill="${C.grey}"/><circle cx="30" cy="44" r="18" fill="${C.grey}"/><path d="M18 52c-6 10-6 22 2 30" stroke="${C.grey}" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="40" rx="10" ry="14" fill="${C.grey2}"/>${eye(26, 40, 2.6)}<path d="M38 72v14M56 74v14M74 70v16" stroke="${C.grey}" stroke-width="10"/>`,
  mouse: `<circle cx="26" cy="36" r="12" fill="${C.grey}"/><circle cx="56" cy="36" r="12" fill="${C.grey}"/><ellipse cx="42" cy="58" rx="26" ry="20" fill="${C.grey}"/>${eye(34, 54, 2.6)}${eye(50, 54, 2.6)}<circle cx="42" cy="64" r="3.5" fill="${C.pink}"/><path d="M68 62c14 4 20 14 14 22" stroke="${C.grey2}" stroke-width="3" fill="none"/>`
};

function icon(name, size = 64, extra = '') {
  const body = I[name];
  if (!body) throw new Error('unknown icon: ' + name);
  return `<svg class="ic" ${extra} width="${size}" height="${size}" viewBox="0 0 100 100" aria-label="${name}">${body}</svg>`;
}

/* 도형 (패턴·추론 문제용) */
function shape(kind, { size = 48, fill = C.navy, stroke = 'none', rot = 0, sw = 0, dots = 0, stripe = false } = {}) {
  const s = `fill="${fill}" stroke="${stroke}" stroke-width="${sw}"`;
  let d;
  switch (kind) {
    case 'circle': d = `<circle cx="50" cy="50" r="38" ${s}/>`; break;
    case 'square': d = `<rect x="14" y="14" width="72" height="72" ${s}/>`; break;
    case 'triangle': d = `<path d="M50 10L90 84H10z" ${s}/>`; break;
    case 'rect': d = `<rect x="8" y="28" width="84" height="44" ${s}/>`; break;
    case 'star': d = `<path d="M50 8l12 27 29 3-22 19 7 29-26-15-26 15 7-29-22-19 29-3z" ${s}/>`; break;
    case 'heart': d = `<path d="M50 86C20 64 8 48 8 32 8 18 20 10 30 10c9 0 16 6 20 14 4-8 11-14 20-14 10 0 22 8 22 22 0 16-12 32-42 54z" ${s}/>`; break;
    case 'hexagon': d = `<path d="M28 12h44l22 38-22 38H28L6 50z" ${s}/>`; break;
    case 'oval': d = `<ellipse cx="50" cy="50" rx="42" ry="28" ${s}/>`; break;
    case 'diamond': d = `<path d="M50 6l40 44-40 44-40-44z" ${s}/>`; break;
    case 'arrow': d = `<path d="M10 40h50V20l32 30-32 30V60H10z" ${s}/>`; break;
    case 'moon': d = `<path d="M62 10C40 12 24 30 24 50s16 38 38 40c-24-8-30-64 0-80z" ${s}/>`; break;
    case 'plus': d = `<path d="M38 10h24v28h28v24H62v28H38V62H10V38h28z" ${s}/>`; break;
    case 'halfcircle': d = `<path d="M10 60a40 40 0 0180 0z" ${s}/>`; break;
    case 'flag': d = `<path d="M20 90V10h4v4h56l-14 18 14 18H24v40z" ${s}/>`; break;
    case 'L': d = `<path d="M20 10h22v58h40v22H20z" ${s}/>`; break;
    default: throw new Error('unknown shape ' + kind);
  }
  let deco = '';
  if (dots) deco += Array.from({ length: dots }, (_, i) => `<circle cx="${50 + (i - (dots - 1) / 2) * 16}" cy="50" r="6" fill="#fff"/>`).join('');
  if (stripe) deco += `<path d="M10 50h80" stroke="#fff" stroke-width="8"/>`;
  return `<svg class="sh" width="${size}" height="${size}" viewBox="0 0 100 100"><g transform="rotate(${rot} 50 50)">${d}${deco}</g></svg>`;
}

/* 아이소메트릭 블록 쌓기 (공간 추론). cubes = [[x,y,z],...] */
function blocks(cubes, size = 150, color = C.blue) {
  const u = 18, ox = 75, oy = 110;
  const pts = (x, y, z) => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
  const sorted = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
  const face = (p, f) => `<path d="M${p.map(q => q.join(',')).join('L')}z" fill="${f}" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/>`;
  let out = '', xs = [], ys = [];
  for (const [x, y, z] of cubes) for (const p of [pts(x, y, z + 1), pts(x + 1, y + 1, z), pts(x, y + 1, z), pts(x + 1, y, z), pts(x, y, z + 1), pts(x + 1, y + 1, z + 1)]) { xs.push(p[0]); ys.push(p[1]); }
  for (const [x, y, z] of sorted) {
    const top = [pts(x, y, z + 1), pts(x + 1, y, z + 1), pts(x + 1, y + 1, z + 1), pts(x, y + 1, z + 1)];
    const left = [pts(x, y + 1, z + 1), pts(x + 1, y + 1, z + 1), pts(x + 1, y + 1, z), pts(x, y + 1, z)];
    const right = [pts(x + 1, y, z + 1), pts(x + 1, y + 1, z + 1), pts(x + 1, y + 1, z), pts(x + 1, y, z)];
    out += face(top, '#fff') + face(left, color) + face(right, shade(color));
  }
  const minX = Math.min(...xs) - 4, minY = Math.min(...ys) - 4, w = Math.max(...xs) - minX + 4, h = Math.max(...ys) - minY + 4, d = Math.max(w, h);
  return `<svg class="bl" width="${size}" height="${size}" viewBox="${minX - (d - w) / 2} ${minY - (d - h) / 2} ${d} ${d}">${out}</svg>`;
}
function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * .72), g = Math.round(((n >> 8) & 255) * .72), b = Math.round((n & 255) * .72);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

/* 아날로그 시계 */
function clock(h, m, size = 110) {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = i * 30 * Math.PI / 180;
    return `<text x="${50 + Math.sin(a) * 34}" y="${54 + -Math.cos(a) * 34}" font-size="10" text-anchor="middle" font-family="Andika, sans-serif" fill="${C.ink}">${i === 0 ? 12 : i}</text>`;
  }).join('');
  const ma = m * 6, ha = (h % 12) * 30 + m * 0.5;
  return `<svg class="ck" width="${size}" height="${size}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#fff" stroke="${C.navy}" stroke-width="4"/>${ticks}<g stroke-linecap="round"><path d="M50 50l0 -22" stroke="${C.ink}" stroke-width="4" transform="rotate(${ha} 50 50)"/><path d="M50 50l0 -32" stroke="${C.red}" stroke-width="2.5" transform="rotate(${ma} 50 50)"/></g><circle cx="50" cy="50" r="3" fill="${C.ink}"/></svg>`;
}

module.exports = { C, I, icon, shape, blocks, clock, shade };
