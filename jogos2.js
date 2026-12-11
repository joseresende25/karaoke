/* Central de Jogos do José — jogos novos:
   Quem Sou Eu?, Escolha Impossível, Quem do Grupo?, Memória Coletiva e Reflexo Rápido.
   Este arquivo se encaixa no index.html: a TV continua sendo quem controla tudo, e os
   celulares só mandam as ações. O conteúdo fica em jogos2-dados.js. */
window.JOGOS2 = (() => {

const jogos = [
  {id:'quemsou', nome:'Quem Sou Eu?', ico:'🎭', cor:'#a21caf', desc:'Todos sabem quem você é, menos você'},
  {id:'escolha', nome:'Escolha Impossível', ico:'⚖️', cor:'#c2410c', desc:'Dilemas: e você, prefere qual?'},
  {id:'quemgrupo', nome:'Quem do Grupo?', ico:'👉', cor:'#0e7490', desc:'Votem em quem mais combina'},
  {id:'memoria', nome:'Memória Coletiva', ico:'🧠', cor:'#4338ca', desc:'Memorize a TV e responda rápido'},
  {id:'reflexo', nome:'Reflexo Rápido', ico:'⚡', cor:'#15803d', desc:'Aperte na hora certa!'}
];
const BF = 'font-family="Baloo 2,Arial,sans-serif" font-weight="900"';
const art = {
  quemsou:`<svg viewBox="0 0 120 100"><circle cx="60" cy="44" r="26" fill="#fde68a"/><path d="M30 92c0-18 13-28 30-28s30 10 30 28z" fill="#f5d0fe"/><rect x="34" y="8" width="52" height="22" rx="5" fill="#fff" transform="rotate(-6 60 19)"/><text x="60" y="26" text-anchor="middle" font-size="16" fill="#a21caf" ${BF} transform="rotate(-6 60 19)">???</text><circle cx="51" cy="46" r="3" fill="#3b0764"/><circle cx="69" cy="46" r="3" fill="#3b0764"/><path d="M52 57q8 5 16 0" stroke="#3b0764" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  escolha:`<svg viewBox="0 0 120 100"><path d="M60 14v72M36 86h48" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M18 30h84" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M18 30l-12 26h24zM102 30l-12 26h24z" fill="none" stroke="#fde68a" stroke-width="3"/><path d="M6 56a12 7 0 0 0 24 0z" fill="#fb923c"/><path d="M90 56a12 7 0 0 0 24 0z" fill="#a78bfa"/><circle cx="60" cy="14" r="6" fill="#fde68a"/><text x="18" y="52" text-anchor="middle" font-size="14" fill="#fff" ${BF}>A</text><text x="102" y="52" text-anchor="middle" font-size="14" fill="#fff" ${BF}>B</text></svg>`,
  quemgrupo:`<svg viewBox="0 0 120 100"><g fill="#fff" opacity=".9"><circle cx="24" cy="40" r="11"/><path d="M8 84c0-17 7-26 16-26s16 9 16 26z"/><circle cx="96" cy="40" r="11"/><path d="M80 84c0-17 7-26 16-26s16 9 16 26z"/></g><circle cx="60" cy="34" r="14" fill="#fde68a"/><path d="M38 88c0-21 10-32 22-32s22 11 22 32z" fill="#fde68a"/><path d="M60 6l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#facc15"/><path d="M20 22l14 8M100 22l-14 8" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/></svg>`,
  memoria:`<svg viewBox="0 0 120 100"><path d="M60 14c-14-8-34 0-34 16-12 4-14 22-4 30 0 14 16 22 28 16 4 6 16 6 20 0 12 6 28-2 28-16 10-8 8-26-4-30 0-16-20-24-34-16z" fill="#c4b5fd"/><path d="M60 16v66M44 30c6 2 8 8 6 14M76 30c-6 2-8 8-6 14M38 56c6-2 12 0 14 6M82 56c-6-2-12 0-14 6" stroke="#6d28d9" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="6" y="80" width="16" height="16" rx="3" fill="#ef4444"/><rect x="26" y="80" width="16" height="16" rx="3" fill="#3b82f6"/><rect x="78" y="80" width="16" height="16" rx="3" fill="#22c55e"/><rect x="98" y="80" width="16" height="16" rx="3" fill="#facc15"/></svg>`,
  reflexo:`<svg viewBox="0 0 120 100"><circle cx="60" cy="52" r="38" fill="#14532d" stroke="#fff" stroke-width="4"/><circle cx="60" cy="52" r="28" fill="#22c55e"/><path d="M66 22L46 56h14l-6 26 22-36H62z" fill="#fde047" stroke="#713f12" stroke-width="2" stroke-linejoin="round"/></svg>`
};
const mus = {quemsou:'mystery', escolha:'arcade', quemgrupo:'arcade', memoria:'chill', reflexo:'tense'};

/* ---------- ícones e formas (desenhos próprios: a TV mostra emoji em branco) ---------- */
const IC = {
  sol:['Sol','nat','<circle cx="12" cy="12" r="5" fill="#facc15"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>'],
  lua:['Lua','nat','<path d="M15 3a9 9 0 1 0 6 15A7.5 7.5 0 0 1 15 3z" fill="#fde68a"/>'],
  estrela:['Estrela','nat','<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#fbbf24"/>'],
  arvore:['Árvore','nat','<rect x="10.5" y="14" width="3" height="8" fill="#92400e"/><circle cx="12" cy="10" r="7" fill="#22c55e"/>'],
  flor:['Flor','nat','<g fill="#f472b6"><circle cx="12" cy="6" r="4"/><circle cx="18" cy="11" r="4"/><circle cx="15.5" cy="18" r="4"/><circle cx="8.5" cy="18" r="4"/><circle cx="6" cy="11" r="4"/></g><circle cx="12" cy="12.5" r="3.2" fill="#facc15"/>'],
  peixe:['Peixe','ani','<path d="M3 12c4-6 11-6 15 0-4 6-11 6-15 0z" fill="#fb923c"/><path d="M17 12l5-4v8z" fill="#fb923c"/><circle cx="8" cy="11" r="1.3" fill="#111"/>'],
  passaro:['Pássaro','ani','<path d="M4 14c0-5 4-8 9-8 3 0 5 2 5 5 0 4-4 7-9 7-3 0-5-2-5-4z" fill="#60a5fa"/><path d="M18 9l4 1-4 2z" fill="#f59e0b"/><circle cx="14.5" cy="9.5" r="1.2" fill="#111"/>'],
  gato:['Gato','ani','<path d="M5 9l1-6 4 4h4l4-4 1 6c1 2 1 4 1 6 0 4-4 7-8 7s-8-3-8-7c0-2 0-4 1-6z" fill="#9ca3af"/><circle cx="9" cy="13" r="1.3" fill="#111"/><circle cx="15" cy="13" r="1.3" fill="#111"/><path d="M11 16h2l-1 1z" fill="#f472b6"/>'],
  borboleta:['Borboleta','ani','<g fill="#a855f7"><path d="M12 12C9 4 3 4 3 9s5 5 9 3z"/><path d="M12 12c3-8 9-8 9-3s-5 5-9 3z"/><path d="M12 12c-3 2-7 4-6 7s5 0 6-7z"/><path d="M12 12c3 2 7 4 6 7s-5 0-6-7z"/></g><rect x="11.3" y="6" width="1.4" height="13" rx=".7" fill="#3b0764"/>'],
  tartaruga:['Tartaruga','ani','<ellipse cx="11" cy="13" rx="7" ry="5" fill="#16a34a"/><circle cx="19.5" cy="12" r="2.5" fill="#86efac"/><circle cx="6.5" cy="18" r="1.6" fill="#86efac"/><circle cx="15" cy="18" r="1.6" fill="#86efac"/><path d="M7 13h8M11 9v8" stroke="#14532d" stroke-width="1.2"/>'],
  casa:['Casa','obj','<path d="M3 11L12 3l9 8z" fill="#ef4444"/><rect x="5" y="11" width="14" height="10" fill="#fde68a"/><rect x="10" y="15" width="4" height="6" fill="#92400e"/>'],
  carro:['Carro','obj','<path d="M3 15l2-5h14l2 5v4H3z" fill="#ef4444"/><path d="M7 10l2-4h6l2 4z" fill="#93c5fd"/><circle cx="7.5" cy="19" r="2.2" fill="#111"/><circle cx="16.5" cy="19" r="2.2" fill="#111"/>'],
  guarda:['Guarda-chuva','obj','<path d="M2 12a10 9 0 0 1 20 0z" fill="#3b82f6"/><path d="M12 12v7a2 2 0 0 1-4 0" stroke="#e5e7eb" stroke-width="1.8" fill="none"/>'],
  bola:['Bola','obj','<circle cx="12" cy="12" r="9" fill="#f8fafc"/><path d="M12 8l3.5 2.6-1.3 4.2H9.8L8.5 10.6z" fill="#111"/>'],
  chave:['Chave','obj','<circle cx="7" cy="12" r="4.5" fill="none" stroke="#facc15" stroke-width="3"/><path d="M11 12h10M17 12v4M20 12v3" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>'],
  coracao:['Coração','obj','<path d="M12 21C5 15 2 11.5 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3.5-3 7-10 13z" fill="#ef4444"/>']
};
const icon = k => `<svg viewBox="0 0 24 24" class="ic">${IC[k][2]}</svg>`;
const FORMAS = {
  circulo:['Círculo', c => `<circle cx="12" cy="12" r="9" fill="${c}"/>`],
  quadrado:['Quadrado', c => `<rect x="3.5" y="3.5" width="17" height="17" rx="2" fill="${c}"/>`],
  triangulo:['Triângulo', c => `<path d="M12 3l10 18H2z" fill="${c}"/>`],
  estrela:['Estrela', c => `<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="${c}"/>`],
  coracao:['Coração', c => `<path d="M12 21C5 15 2 11.5 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3.5-3 7-10 13z" fill="${c}"/>`]
};
const forma = (k, hex) => `<svg viewBox="0 0 24 24" class="ic">${FORMAS[k][1](hex)}</svg>`;
// uma opção de resposta: texto, cor, ícone ou forma
const optHtml = o => o.hex && !o.sh ? `<span class="sw" style="background:${o.hex}"></span>${o.t}` : o.ic ? `${icon(o.ic)}${o.t}` : o.sh ? `${forma(o.sh, o.hex)}${o.t}` : o.t;

const css = `
.cards{grid-template-rows:repeat(3,minmax(0,1fr));min-height:0;height:100%}
.cards .gcard{padding:8px 12px 10px}
.cards .gcard small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ic{width:1em;height:1em;vertical-align:-.15em;flex:none}
.sw{display:inline-block;width:1em;height:1em;border-radius:.25em;vertical-align:-.15em;margin-right:.35em;border:2px solid #fff6;flex:none}
.play[data-g=quemsou]{background:radial-gradient(ellipse 40% 70% at 50% -10%,#f0abfc33,transparent 70%),repeating-linear-gradient(135deg,#ffffff05 0 18px,transparent 18px 36px),#2a0a33}
.play[data-g=escolha]{background:linear-gradient(90deg,#7c2d12 0,#431407 50%,#2e1065 50%,#4c1d95 100%)}
.play[data-g=quemgrupo]{background:radial-gradient(circle at 50% 40%,#155e75,#082f49 70%)}
.play[data-g=memoria]{background:radial-gradient(#ffffff10 1.5px,transparent 2px) 0 0/26px 26px,radial-gradient(ellipse at 50% 0,#4338ca,#1e1b4b 70%)}
.play[data-g=reflexo]{background:#111827}
.qsbox{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.qsb{border-radius:22px;padding:18px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;min-height:200px}
.qsb b{font-family:"Baloo 2",system-ui,sans-serif;font-size:90px;line-height:1}
.qsb span{font-size:26px;font-weight:800}
.qsb .who{justify-content:center}.qsb .av{width:38px;height:38px;font-size:22px}
.qs-s{background:#15803d}.qs-n{background:#b91c1c}.qs-x{background:#4b5563}
.dil{display:grid;grid-template-columns:1fr 1fr;gap:22px;flex:1;min-height:0}
.dilo{border-radius:26px;padding:26px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px;position:relative;overflow:hidden}
.dilo h3{font-size:clamp(28px,4.2vh,46px);line-height:1.15;font-family:"Baloo 2",system-ui,sans-serif;z-index:1}
.dilo.A{background:#ea580c}.dilo.B{background:#7c3aed}
.dilo .bar{position:absolute;left:0;right:0;bottom:0;background:#0005;transition:height 1.2s cubic-bezier(.2,.8,.2,1)}
.dilo .pc{font-family:"Baloo 2",system-ui,sans-serif;font-size:90px;line-height:1;z-index:1}
.dilo.dwin{box-shadow:0 0 0 6px #ffd23f,0 0 60px #ffd23f88}.dilo.dlose{filter:saturate(.4) brightness(.7)}
.dilo .who{justify-content:center;z-index:1}.dilo .av{width:40px;height:40px;font-size:22px}
.vs2{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-family:"Baloo 2",system-ui,sans-serif;font-size:42px;background:#111;border:4px solid #fff;border-radius:50%;width:84px;height:84px;display:grid;place-items:center;z-index:3}
.qgp{display:flex;flex-wrap:wrap;gap:22px;justify-content:center}
.qgp .pp{display:flex;flex-direction:column;align-items:center;gap:6px;font-weight:800;font-size:22px;position:relative}
.qgp .pp .av{width:110px;height:110px;font-size:64px}
.qgp .pp.v::after{content:'✓';position:absolute;top:-6px;right:-6px;background:#22c55e;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:22px}
.qgr{display:flex;flex-direction:column;gap:12px;width:min(900px,100%)}
.qgr .rw{display:grid;grid-template-columns:56px 160px 1fr 60px;gap:12px;align-items:center;font-size:22px;font-weight:800}
.qgr .rw .av{width:52px;height:52px;font-size:30px}
.qgr .bg{height:34px;border-radius:10px;background:#ffffff14;overflow:hidden}.qgr .bg i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#a78bfa);width:0;transition:width 1.2s}
.qgr .rw.top .bg i{background:linear-gradient(90deg,#facc15,#fb923c)}
.mseq{display:flex;flex-wrap:wrap;gap:22px;justify-content:center;align-items:center}
.mit{width:min(16vh,150px);height:min(16vh,150px);border-radius:24px;display:grid;place-items:center;font-family:"Baloo 2",system-ui,sans-serif;font-size:min(9vh,84px);font-weight:800;background:#ffffff14;animation:memIn .35s ease both;box-shadow:0 8px 24px #0006;color:#fff}
.mit .ic{width:72%;height:72%}
.mit.w{width:auto;padding:0 26px;font-size:min(6vh,54px);height:min(13vh,120px)}
@keyframes memIn{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
.mgrid{display:grid;gap:12px;height:min(100%,62vh)}
.mgrid div{border-radius:16px;background:#ffffff10;display:grid;place-items:center}
.mgrid .ic{width:70%;height:70%}
.mopts{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(1000px,100%)}
.mopts div{border-radius:18px;padding:16px 20px;font-size:28px;font-weight:800;display:flex;align-items:center;gap:12px;background:#ffffff18}
.mopts div.ok{background:#15803d;box-shadow:0 0 0 4px #fff}.mopts div.no{opacity:.35}
.rf{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;z-index:4}
.rf h2{font-size:clamp(60px,14vh,140px);color:#fff;text-shadow:0 4px 20px #0008}
.rf p{font-size:28px;margin:0;color:#fff}
.rf.wait{background:#1f2937}.rf.wait h2{font-size:64px;color:#9ca3af;animation:pulse .8s ease-in-out infinite alternate}
.rfres{display:flex;flex-direction:column;gap:8px;width:min(760px,100%)}
.rfres .rw{display:grid;grid-template-columns:44px 52px 1fr auto auto;gap:12px;align-items:center;font-size:22px;font-weight:800;background:#ffffff10;border-radius:14px;padding:8px 14px}
.rfres .rw .av{width:44px;height:44px;font-size:24px}
.rfres .ms{font-family:"Baloo 2",system-ui,sans-serif;font-size:26px}.rfres .bad{color:#f87171}.rfres .ok{color:#86efac}
.pbtn{display:grid;gap:12px}
.pbtn button{min-height:120px;font-size:30px;border-radius:24px;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.pbtn.c4{grid-template-columns:1fr 1fr}
.pbtn .bigtap{min-height:46vh;font-size:44px;border-radius:50%;aspect-ratio:1;max-width:min(80vw,380px);margin:0 auto;background:#16a34a;box-shadow:0 10px 0 #14532d}
.pbtn .bigtap:active{transform:translateY(6px);box-shadow:0 4px 0 #14532d}
.pdil{display:grid;gap:12px}.pdil button{min-height:110px;font-size:20px;text-align:center;border-radius:20px}
.pdil .A{background:#ea580c}.pdil .B{background:#7c3aed}
.pyes{display:grid;gap:12px}.pyes button{min-height:84px;font-size:28px}
.pyes .s{background:#15803d}.pyes .n{background:#b91c1c}.pyes .x{background:#4b5563}
.idcard{font-family:"Baloo 2",system-ui,sans-serif;font-size:36px;text-align:center;padding:18px;border-radius:18px;background:linear-gradient(135deg,#a21caf,#6d28d9);line-height:1.1}
.mopt .ic{width:1.7em;height:1.7em}.mopt .sw{width:1.5em;height:1.5em}
.mopt{display:grid;gap:10px}.mopt button{display:flex;align-items:center;gap:10px;font-size:20px;min-height:64px;text-align:left}
`;

const $ = s => document.querySelector(s);
const shuffle = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random()*a.length)];
const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const secsLeft = end => Math.max(0, Math.ceil((end - Date.now())/1000));
function lev(a, b){
  const m = a.length, n = b.length; if (Math.abs(m-n) > 2) return 9;
  let p = Array.from({length:n+1}, (_,j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j]+1, c[j-1]+1, p[j-1] + (a[i-1] === b[j-1] ? 0 : 1)); p = c; }
  return p[n];
}
const ordinal = i => ['1ª','2ª','3ª','4ª','5ª','6ª','7ª','8ª','9ª','10ª'][i] || (i+1) + 'ª';
const ordinalM = i => ['1º','2º','3º','4º','5º','6º','7º','8º','9º','10º'][i] || (i+1) + 'º';
const DIFS = {1:'Fácil', 2:'Média', 3:'Difícil'};

/* ======================================================================
   TV
   ====================================================================== */
function tv(A){
  const {GM, sync, render, area, areaK, side, titleRow, av, chip, md, foto, P, addPts, addRound, sfx, podiumHtml, isHost, host, D2} = A;
  const placar = pts => Object.entries(pts).sort((a,b) => b[1] - a[1]);
  const sideScores = (titulo, pts) => side(`<h2>${titulo}</h2><ul class="q">${placar(pts).map(([n,p]) => `<li>${av(n)}<div><div class="t">${esc(n)}</div></div><span class="pts">${p}</span></li>`).join('') || '<li class="mut">—</li>'}</ul>`);
  const hostLine = () => `<p class="hint" style="font-size:18px">Anfitrião: <b style="color:#fff">${esc(host() || '—')}</b> · a partida começa pelo celular.</p>`;
  const lobby = (titulo, desc, conf, msg) => area(`${titleRow(titulo)}<div class="center" style="flex-direction:column;gap:18px;text-align:center"><p class="hint">${desc}</p><div class="bigname" style="font-size:28px">${conf}</div>${hostLine()}<p class="hint" style="color:var(--yel)">${esc(msg || '')}</p></div>`);
  const endPod = (k, titulo, pts) => areaK(k, podiumHtml(titulo, placar(pts).filter(x => x[1] > 0)));
  const flagCfg = (st, a, v, ok) => { if (ok) st[a] = v; return ok; };

  /* ============ QUEM SOU EU? ============ */
  const QS = {phase:'lobby', cats:[], tempo:90, dif:2, lim:20, voltas:1, order:[], t:0, idt:null, used:[], q:1, ans:{}, hist:[], hint:false, end:0, revEnd:0, pts:{}, chutes:[], res:null, round:0, msg:''};
  const qsAll = () => Object.keys(D2.quemsou || {});
  const qsG = () => QS.order.length ? QS.order[QS.t % QS.order.length] : null;
  function qsPick(){
    const cats = QS.cats.length ? QS.cats : qsAll(), pool = [];
    cats.forEach(c => (D2.quemsou[c] || []).forEach(s => { const [nome, dif, al] = s.split('|'); if ((+dif || 1) <= QS.dif && !QS.used.includes(nome)) pool.push({nome, cat:c, al:(al || '').split(';').filter(Boolean)}); }));
    if (!pool.length) { if (!QS.used.length) return {nome:'Gato', cat:'Animais', al:[]}; QS.used = []; return qsPick(); }
    const it = pick(pool); QS.used.push(it.nome); return it;
  }
  function qsTurn(){ Object.assign(QS, {idt:qsPick(), q:1, ans:{}, hist:[], hint:false, chutes:[], end:Date.now() + QS.tempo*1000, phase:'ask', msg:''}); sync(); }
  const qsMatch = g => { const a = norm(g); return !!a && [QS.idt.nome, ...QS.idt.al].some(x => { const b = norm(x); return a === b || (b.length >= 5 && lev(a, b) <= (b.length >= 9 ? 2 : 1)); }); };
  function qsReveal(hit){
    const g = qsG(), p = hit ? (QS.hint ? 5 : 10) : 0; if (p) QS.pts[g] = (QS.pts[g] || 0) + p;
    QS.res = {hit, g, p, nome:QS.idt.nome, cat:QS.idt.cat}; QS.phase = 'rev'; QS.revEnd = Date.now() + 6000; sfx(hit ? 'fanfare' : 'wah'); sync();
  }
  function qsNext(){
    QS.t++;
    if (QS.t >= QS.order.length * QS.voltas) { QS.phase = 'fim'; QS.round++; Object.entries(QS.pts).forEach(([n,p]) => addPts('quemsou', n, p)); addRound('quemsou', QS.order); sync(); }
    else qsTurn();
  }
  GM.quemsou = {
    pub(){ const tally = {s:0, n:0, x:0}; Object.values(QS.ans).forEach(v => tally[v]++);
      return {phase:QS.phase, cats:QS.cats, allCats:qsAll(), tempo:QS.tempo, dif:QS.dif, lim:QS.lim, voltas:QS.voltas, guesser:QS.phase === 'ask' || QS.phase === 'rev' ? qsG() : null,
        q:QS.q, ans:QS.ans, tally, left:secsLeft(QS.end), hint:QS.hint, chutes:QS.chutes, res:QS.phase === 'rev' ? QS.res : null, pts:QS.pts, msg:QS.msg, turn:QS.t, total:QS.order.length*QS.voltas, round:QS.round}; },
    priv(n){
      if (QS.phase !== 'ask') return null;
      if (n === qsG()) return {guesser:true, hint: QS.hint ? {cat:QS.idt.cat, letra:QS.idt.nome[0].toUpperCase(), len:QS.idt.nome.split(' ').length} : null};
      return {id:QS.idt.nome, cat:QS.idt.cat};
    },
    act(a, v, n){
      const h = isHost(n);
      if (QS.phase === 'lobby' || QS.phase === 'fim') {
        if (!h) return;
        if (a === 'cat') { const c = String(v); if (!qsAll().includes(c)) return; QS.cats = QS.cats.includes(c) ? QS.cats.filter(x => x !== c) : [...QS.cats, c]; }
        else if (a === 'tempo') { if (!flagCfg(QS, 'tempo', +v, [60,90,120].includes(+v))) return; }
        else if (a === 'dif') { if (!flagCfg(QS, 'dif', +v, [1,2,3].includes(+v))) return; }
        else if (a === 'lim') { if (!flagCfg(QS, 'lim', +v, [0,10,20].includes(+v))) return; }
        else if (a === 'voltas') { if (!flagCfg(QS, 'voltas', +v, [1,2,3].includes(+v))) return; }
        else if (a === 'start') {
          const ps = P(); if (ps.length < 2) { QS.msg = 'Precisa de pelo menos 2 pessoas conectadas.'; sync(); return; }
          Object.assign(QS, {order:shuffle(ps), t:0, pts:{}, used:[]}); ps.forEach(x => QS.pts[x] = 0); sfx('bell'); qsTurn(); return;
        } else return;
        sync(); return;
      }
      if (QS.phase === 'ask') {
        const g = qsG();
        if (a === 'resp' && n !== g && ['s','n','x'].includes(v) && !QS.ans[n]) { QS.ans[n] = v; sfx('click'); sync(); }
        else if (a === 'nova' && n === g && !(QS.lim && QS.q >= QS.lim)) { QS.hist.push({q:QS.q, ans:{...QS.ans}}); QS.q++; QS.ans = {}; sfx('whoosh'); sync(); }
        else if (a === 'dica' && n === g && !QS.hint) { QS.hint = true; sfx('radar'); sync(); }
        else if (a === 'chute' && n === g) { const t = String(v || '').trim().slice(0,40); if (!t) return; if (qsMatch(t)) qsReveal(true); else { QS.chutes.push(t); sfx('bad'); sync(); } }
        else if (a === 'passar' && (n === g || h)) qsReveal(false);
      }
      else if (QS.phase === 'rev' && a === 'next' && h) qsNext();
    },
    tick(now){
      if (QS.phase === 'ask' && !P().includes(qsG())) { QS.msg = `${qsG()} saiu da sala; vez pulada.`; qsNext(); }
      else if (QS.phase === 'ask' && now > QS.end) qsReveal(false);
      else if (QS.phase === 'rev' && now > QS.revEnd) qsNext();
    },
    render(){
      sideScores('Placar', QS.pts);
      if (QS.phase === 'lobby') return lobby('Quem Sou Eu?', 'Cada um, na sua vez, tenta descobrir a identidade secreta que aparece no celular dos outros.<br>Faça perguntas de sim ou não em voz alta; a galera responde pelo celular.<br>Acertou sem dica: 10 pontos. Com dica: 5.',
        `${QS.cats.length ? QS.cats.join(', ') : 'Todas as categorias'} · ${QS.tempo}s · ${DIFS[QS.dif]} · ${QS.lim ? QS.lim + ' perguntas' : 'sem limite de perguntas'} · ${QS.voltas} ${QS.voltas > 1 ? 'voltas' : 'volta'}`, QS.msg);
      if (QS.phase === 'fim') return endPod('qs-' + QS.round, 'Quem Sou Eu?', QS.pts);
      if (QS.phase === 'rev') { const r = QS.res;
        return area(`<div class="over">${av(r.g)}<div class="det">${esc(r.g)} era…</div><div class="big" style="font-size:min(14vh,110px)">${esc(r.nome)}</div><div class="det">${esc(r.cat)}</div><div class="status" style="color:${r.hit ? '#7dffa8' : '#ff8080'}">${r.hit ? `Acertou! +${r.p} pontos` : 'Não foi dessa vez!'}</div></div>`); }
      const g = qsG(), T = {s:[], n:[], x:[]}; Object.entries(QS.ans).forEach(([k,v]) => T[v].push(k));
      area(`<div class="gtitle"><span class="chip" style="font-size:34px">${av(g)}Vez de ${esc(g)}</span><span class="tmr" data-end="${QS.end}">${secsLeft(QS.end)}</span></div>
        <div class="status" style="text-align:center">Pergunta ${QS.q}${QS.lim ? ' de ' + QS.lim : ''} · ${Object.keys(QS.ans).length} de ${Math.max(0, P().length - 1)} responderam</div>
        <div class="center"><div class="qsbox" style="width:min(1000px,100%)">${[['s','SIM'],['n','NÃO'],['x','NÃO SEI']].map(([k,t]) => `<div class="qsb qs-${k}"><span>${t}</span><b>${T[k].length}</b><div class="who">${T[k].map(av).join('')}</div></div>`).join('')}</div></div>
        <div class="hint" style="text-align:center">${QS.hint ? `💡 Dica: categoria <b style="color:#fff">${esc(QS.idt.cat)}</b>, começa com <b style="color:#fff">${esc(QS.idt.nome[0].toUpperCase())}</b> · ` : ''}${QS.chutes.length ? 'Chutes errados: ' + QS.chutes.map(esc).join(', ') : `Rodada ${QS.t + 1} de ${QS.order.length * QS.voltas}`}</div>`);
    }
  };

  /* ============ ESCOLHA IMPOSSÍVEL ============ */
  const EC = {phase:'lobby', cats:[], rodadas:10, tempo:20, modo:'comp', anon:false, list:[], i:0, votes:{}, end:0, revEnd:0, pts:{}, hist:[], round:0, msg:'', last:null};
  const ecAll = () => [...new Set((D2.escolha || []).map(x => x[0]))];
  function ecQ(){ EC.votes = {}; EC.end = Date.now() + EC.tempo*1000; EC.phase = 'vote'; sync(); }
  function ecReveal(){
    const d = EC.list[EC.i], ca = Object.values(EC.votes).filter(v => v === 'a').length, cb = Object.values(EC.votes).filter(v => v === 'b').length;
    const win = ca > cb ? 'a' : cb > ca ? 'b' : null;
    if (EC.modo === 'comp' && win) Object.entries(EC.votes).forEach(([n,v]) => { if (v === win) EC.pts[n] = (EC.pts[n] || 0) + 5; });
    EC.last = {ca, cb, win, votes:{...EC.votes}}; EC.hist.push({d, votes:{...EC.votes}, win});
    EC.phase = 'rev'; EC.revEnd = Date.now() + 7000; sfx(win ? 'good' : 'whoosh'); sync();
  }
  function ecNext(){
    EC.i++;
    if (EC.i < EC.list.length) return ecQ();
    EC.phase = 'fim'; EC.round++;
    if (EC.modo === 'comp') { Object.entries(EC.pts).forEach(([n,p]) => addPts('escolha', n, p)); addRound('escolha', Object.keys(EC.pts)); }
    sync();
  }
  function ecResumo(){
    const names = [...new Set(EC.hist.flatMap(h => Object.keys(h.votes)))], pares = [];
    for (let i = 0; i < names.length; i++) for (let j = i+1; j < names.length; j++) {
      let igual = 0, tot = 0; EC.hist.forEach(h => { const a = h.votes[names[i]], b = h.votes[names[j]]; if (a && b) { tot++; if (a === b) igual++; } });
      if (tot) pares.push([names[i], names[j], Math.round(100*igual/tot)]);
    }
    pares.sort((a,b) => b[2] - a[2]);
    const contra = names.map(n => [n, EC.hist.filter(h => h.win && h.votes[n] && h.votes[n] !== h.win).length]).sort((a,b) => b[1] - a[1])[0];
    const unan = EC.hist.filter(h => { const v = Object.values(h.votes); return v.length > 1 && v.every(x => x === v[0]); }).length;
    return {par:pares[0], contra, unan, total:EC.hist.length};
  }
  GM.escolha = {
    pub(){ const d = EC.list[EC.i];
      return {phase:EC.phase, cats:EC.cats, allCats:ecAll(), rodadas:EC.rodadas, tempo:EC.tempo, modo:EC.modo, anon:EC.anon, i:EC.i, n:EC.list.length,
        d: d && EC.phase !== 'lobby' && EC.phase !== 'fim' ? {a:d[1], b:d[2], cat:d[0]} : null, voted:Object.keys(EC.votes), left:secsLeft(EC.end),
        last:EC.phase === 'rev' ? EC.last : null, pts:EC.pts, msg:EC.msg, round:EC.round, resumo:EC.phase === 'fim' && EC.modo !== 'comp' ? ecResumo() : null}; },
    priv: n => EC.phase === 'vote' || EC.phase === 'rev' ? {meu:EC.votes[n] || null} : null,
    act(a, v, n){
      const h = isHost(n);
      if (EC.phase === 'lobby' || EC.phase === 'fim') {
        if (!h) return;
        if (a === 'cat') { const c = String(v); if (!ecAll().includes(c)) return; EC.cats = EC.cats.includes(c) ? EC.cats.filter(x => x !== c) : [...EC.cats, c]; }
        else if (a === 'rodadas') { if (!flagCfg(EC, 'rodadas', +v, [5,10,15].includes(+v))) return; }
        else if (a === 'tempo') { if (!flagCfg(EC, 'tempo', +v, [15,20,30].includes(+v))) return; }
        else if (a === 'modo') { if (!flagCfg(EC, 'modo', v, ['comp','free'].includes(v))) return; }
        else if (a === 'anon') EC.anon = v === '1';
        else if (a === 'start') {
          const ps = P(); if (ps.length < 2) { EC.msg = 'Precisa de pelo menos 2 pessoas conectadas.'; sync(); return; }
          const pool = (D2.escolha || []).filter(x => !EC.cats.length || EC.cats.includes(x[0])); if (!pool.length) return;
          Object.assign(EC, {list:shuffle(pool).slice(0, EC.rodadas), i:0, pts:{}, hist:[], msg:''}); ps.forEach(x => EC.pts[x] = 0); sfx('bell'); ecQ(); return;
        } else return;
        sync(); return;
      }
      if (EC.phase === 'vote' && a === 'voto' && (v === 'a' || v === 'b') && !EC.votes[n]) {
        EC.votes[n] = v; sfx('click');
        const ps = P(); if (ps.length && ps.every(p => EC.votes[p])) ecReveal(); else sync();
      }
      else if (EC.phase === 'rev' && a === 'next' && h) ecNext();
    },
    tick(now){ if (EC.phase === 'vote' && now > EC.end) ecReveal(); else if (EC.phase === 'rev' && now > EC.revEnd) ecNext(); },
    render(){
      if (EC.modo === 'comp') sideScores('Placar', EC.pts); else side(`<p>Modo descontraído · ${EC.anon ? 'votação anônima' : 'votação identificada'}</p>`);
      if (EC.phase === 'lobby') return lobby('Escolha Impossível', 'Dois caminhos, uma escolha. Todo mundo vota ao mesmo tempo pelo celular, e a TV mostra o que o grupo prefere.<br>No modo competitivo, quem fica com a maioria ganha 5 pontos.',
        `${EC.cats.length ? EC.cats.join(', ') : 'Todas as categorias'} · ${EC.rodadas} rodadas · ${EC.tempo}s · ${EC.modo === 'comp' ? 'Competitivo' : 'Descontraído'} · ${EC.anon ? 'Anônima' : 'Identificada'}`, EC.msg);
      if (EC.phase === 'fim') {
        if (EC.modo === 'comp') return endPod('ec-' + EC.round, 'Escolha Impossível', EC.pts);
        const r = ecResumo();
        return area(`${titleRow('Resultado do grupo')}<div class="center" style="flex-direction:column;gap:26px;text-align:center">
          ${r.par ? `<div><div class="hint">Almas gêmeas da noite</div><div class="who" style="justify-content:center;align-items:center;gap:14px;font-size:30px;font-weight:800">${chip(r.par[0])} + ${chip(r.par[1])}</div><div class="status">${r.par[2]}% das escolhas iguais</div></div>` : ''}
          ${r.contra && r.contra[1] ? `<div><div class="hint">Do contra</div><div style="font-size:30px;font-weight:800">${chip(r.contra[0])}</div><div class="status">ficou com a minoria ${r.contra[1]} ${r.contra[1] > 1 ? 'vezes' : 'vez'}</div></div>` : ''}
          <div class="status">O grupo foi unânime em ${r.unan} de ${r.total} dilemas</div></div>`);
      }
      const d = EC.list[EC.i], rev = EC.phase === 'rev', L = EC.last || {}, tot = (L.ca || 0) + (L.cb || 0) || 1;
      const lado = k => { const cnt = k === 'a' ? L.ca : L.cb, pc = Math.round(100*(cnt || 0)/tot), quem = Object.entries(L.votes || {}).filter(([,x]) => x === k).map(([n]) => n);
        return `<div class="dilo ${k.toUpperCase()} ${rev ? (L.win === k ? 'dwin' : L.win ? 'dlose' : '') : ''}">${rev ? `<i class="bar" style="height:${100 - pc}%"></i><div class="pc">${pc}%</div>` : ''}<h3>${esc(k === 'a' ? d[1] : d[2])}</h3>${rev ? `<div class="status" style="z-index:1">${cnt} ${cnt === 1 ? 'voto' : 'votos'}</div>${EC.anon ? '' : `<div class="who">${quem.map(av).join('')}</div>`}` : ''}</div>`; };
      area(`<div class="gtitle"><span class="hint">Dilema ${EC.i + 1} de ${EC.list.length} · ${esc(d[0])}</span>${rev ? '' : `<span class="tmr" data-end="${EC.end}">${secsLeft(EC.end)}</span>`}</div>
        <div class="bigname" style="text-align:center">Você prefere…</div>
        <div class="dil" style="position:relative">${lado('a')}<div class="vs2">OU</div>${lado('b')}</div>
        <div class="hint" style="text-align:center">${rev ? (L.win ? (EC.modo === 'comp' ? 'Quem ficou com a maioria ganhou 5 pontos!' : 'O grupo decidiu!') : 'Empate! O grupo está dividido.') : `${Object.keys(EC.votes).length} de ${P().length} já escolheram ${Object.keys(EC.votes).map(av).join('')}`}</div>`);
    }
  };

  /* ============ QUEM DO GRUPO? ============ */
  const QG = {phase:'lobby', cats:[], rodadas:10, tempo:30, modo:'comp', list:[], i:0, votes:{}, end:0, revEnd:0, pts:{}, hist:[], round:0, msg:'', last:null};
  const qgAll = () => [...new Set((D2.quemgrupo || []).map(x => x[0]))];
  function qgQ(){ QG.votes = {}; QG.end = Date.now() + QG.tempo*1000; QG.phase = 'vote'; sync(); }
  function qgReveal(){
    const tally = {}; Object.values(QG.votes).forEach(t => tally[t] = (tally[t] || 0) + 1);
    const max = Math.max(0, ...Object.values(tally)), tops = max ? Object.keys(tally).filter(t => tally[t] === max) : [];
    if (QG.modo === 'comp') {
      Object.entries(tally).forEach(([t,c]) => QG.pts[t] = (QG.pts[t] || 0) + c);
      Object.entries(QG.votes).forEach(([n,t]) => { if (tops.includes(t)) QG.pts[n] = (QG.pts[n] || 0) + 3; });
    }
    QG.last = {tally, tops}; QG.hist.push({q:QG.list[QG.i][1], tops});
    QG.phase = 'rev'; QG.revEnd = Date.now() + 8000; sfx(tops.length ? 'fanfare' : 'whoosh'); sync();
  }
  function qgNext(){
    QG.i++;
    if (QG.i < QG.list.length) return qgQ();
    QG.phase = 'fim'; QG.round++;
    if (QG.modo === 'comp') { Object.entries(QG.pts).forEach(([n,p]) => addPts('quemgrupo', n, p)); addRound('quemgrupo', Object.keys(QG.pts)); }
    sync();
  }
  GM.quemgrupo = {
    pub(){ const q = QG.list[QG.i];
      return {phase:QG.phase, cats:QG.cats, allCats:qgAll(), rodadas:QG.rodadas, tempo:QG.tempo, modo:QG.modo, i:QG.i, n:QG.list.length,
        q: q && QG.phase !== 'lobby' && QG.phase !== 'fim' ? q[1] : null, voted:Object.keys(QG.votes), left:secsLeft(QG.end), players:P(),
        last:QG.phase === 'rev' ? QG.last : null, pts:QG.pts, msg:QG.msg, round:QG.round, hist:QG.phase === 'fim' ? QG.hist : null}; },
    priv: n => QG.phase === 'vote' || QG.phase === 'rev' ? {meu:QG.votes[n] || null} : null,
    act(a, v, n){
      const h = isHost(n);
      if (QG.phase === 'lobby' || QG.phase === 'fim') {
        if (!h) return;
        if (a === 'cat') { const c = String(v); if (!qgAll().includes(c)) return; QG.cats = QG.cats.includes(c) ? QG.cats.filter(x => x !== c) : [...QG.cats, c]; }
        else if (a === 'rodadas') { if (!flagCfg(QG, 'rodadas', +v, [5,10,15].includes(+v))) return; }
        else if (a === 'tempo') { if (!flagCfg(QG, 'tempo', +v, [20,30,45].includes(+v))) return; }
        else if (a === 'modo') { if (!flagCfg(QG, 'modo', v, ['comp','free'].includes(v))) return; }
        else if (a === 'start') {
          const ps = P(); if (ps.length < 3) { QG.msg = 'Precisa de pelo menos 3 pessoas conectadas.'; sync(); return; }
          const pool = (D2.quemgrupo || []).filter(x => !QG.cats.length || QG.cats.includes(x[0])); if (!pool.length) return;
          Object.assign(QG, {list:shuffle(pool).slice(0, QG.rodadas), i:0, pts:{}, hist:[], msg:''}); ps.forEach(x => QG.pts[x] = 0); sfx('bell'); qgQ(); return;
        } else return;
        sync(); return;
      }
      if (QG.phase === 'vote' && a === 'voto' && !QG.votes[n] && v !== n && P().includes(v)) {
        QG.votes[n] = v; sfx('click');
        const ps = P(); if (ps.every(p => QG.votes[p])) qgReveal(); else sync();
      }
      else if (QG.phase === 'rev' && a === 'next' && h) qgNext();
    },
    tick(now){ if (QG.phase === 'vote' && now > QG.end) qgReveal(); else if (QG.phase === 'rev' && now > QG.revEnd) qgNext(); },
    render(){
      if (QG.modo === 'comp') sideScores('Placar', QG.pts); else side(`<p>Modo só diversão</p>`);
      if (QG.phase === 'lobby') return lobby('Quem do Grupo?', 'A TV faz uma pergunta e cada um vota, em segredo, em quem mais combina (não vale votar em si mesmo).<br>No modo competição: cada voto recebido vale 1 ponto, e quem votou no mais votado ganha 3.',
        `${QG.cats.length ? QG.cats.join(', ') : 'Todas as categorias'} · ${QG.rodadas} perguntas · ${QG.tempo}s · ${QG.modo === 'comp' ? 'Competição' : 'Só diversão'}`, QG.msg);
      if (QG.phase === 'fim') {
        if (QG.modo === 'comp') return endPod('qg-' + QG.round, 'Quem do Grupo?', QG.pts);
        return area(`${titleRow('Os superlativos da noite')}<div style="overflow:auto;flex:1"><ul class="q" style="font-size:22px;gap:14px">${QG.hist.map(hh => `<li><div><div class="t" style="white-space:normal">${esc(hh.q)}</div></div><span>${hh.tops.length ? hh.tops.map(chip).join(' ') : '<span class="mut">ninguém</span>'}</span></li>`).join('')}</ul></div>`);
      }
      const q = QG.list[QG.i][1], rev = QG.phase === 'rev';
      if (!rev) return area(`<div class="gtitle"><span class="hint">Pergunta ${QG.i + 1} de ${QG.list.length}</span><span class="tmr" data-end="${QG.end}">${secsLeft(QG.end)}</span></div>
        <div class="bigname" style="text-align:center;font-size:clamp(34px,6vh,58px)">${esc(q)}</div>
        <div class="center"><div class="qgp">${P().map(p => `<div class="pp ${QG.votes[p] ? 'v' : ''}">${av(p)}${esc(p)}</div>`).join('')}</div></div>
        <div class="hint" style="text-align:center">Votem em segredo pelo celular · ${Object.keys(QG.votes).length} de ${P().length} já votaram</div>`);
      const L = QG.last, rows = Object.entries(L.tally).sort((a,b) => b[1] - a[1]), max = rows.length ? rows[0][1] : 1;
      area(`<div class="bigname" style="text-align:center;font-size:clamp(30px,5vh,50px)">${esc(q)}</div>
        <div class="status" style="text-align:center;color:var(--yel)">${L.tops.length > 1 ? 'Empate entre ' + L.tops.map(esc).join(' e ') + '!' : L.tops.length ? esc(L.tops[0]) + ' foi o escolhido!' : 'Ninguém votou.'}</div>
        <div class="center"><div class="qgr">${rows.map(([n,c]) => `<div class="rw ${L.tops.includes(n) ? 'top' : ''}">${av(n)}<span>${esc(n)}</span><div class="bg"><i style="width:${Math.round(100*c/max)}%"></i></div><b>${c}</b></div>`).join('')}</div></div>
        ${QG.modo === 'comp' ? '<div class="hint" style="text-align:center">+1 por voto recebido · +3 para quem votou no mais votado</div>' : ''}`);
    }
  };

  /* ============ MEMÓRIA COLETIVA ============ */
  const MDIF = {1:{n:4, ms:1000, cena:[3,3,4], expo:5000}, 2:{n:5, ms:850, cena:[4,3,6], expo:4500}, 3:{n:6, ms:700, cena:[4,4,8], expo:4000}};
  const EXPO = {curta:0.7, normal:1, longa:1.4};
  const TIPOS_M = ['cores','numeros','icones','palavras','cena'];
  const NOME_M = {cores:'Sequência de cores', numeros:'Sequência de números', icones:'Sequência de figuras', palavras:'Memória de palavras', cena:'Memória visual'};
  const MM = {phase:'lobby', dif:2, rodadas:6, expo:'normal', r:0, tipo:'', items:[], qs:[], qi:0, phEnd:0, ans:{}, pts:{}, gain:{}, round:0, msg:''};
  const cores = () => (D2.memoria && D2.memoria.cores) || [['Vermelho','#ef4444'],['Azul','#3b82f6'],['Verde','#22c55e'],['Amarelo','#facc15']];
  // monta 4 opções (a certa + 3 erradas) e embaralha
  function opts4(certa, erradas, key = o => o.t){
    const out = [certa], seen = new Set([key(certa)]);
    for (const e of shuffle(erradas)) { if (out.length >= 4) break; if (!seen.has(key(e))) { seen.add(key(e)); out.push(e); } }
    const o = shuffle(out); return {opts:o, c:o.findIndex(x => key(x) === key(certa))};
  }
  const numOpts = (certo, lo, hi) => { const set = new Set([certo]); let guard = 0; while (set.size < 4 && guard++ < 50) { const x = Math.max(lo, Math.min(hi, certo + pick([-3,-2,-1,1,2,3]))); set.add(x); } for (let x = lo; set.size < 4 && x <= hi + 4; x++) set.add(x); return opts4({t:String(certo)}, [...set].filter(x => x !== certo).map(x => ({t:String(x)}))); };
  function mmGen(){
    const base = MDIF[MM.dif], cyc = Math.floor(MM.r / TIPOS_M.length), n = base.n + cyc, tipo = TIPOS_M[MM.r % TIPOS_M.length]; MM.tipo = tipo;
    const qs = [];
    if (tipo === 'cores') {
      const pal = cores(), seq = shuffle(pal).slice(0, Math.min(n, pal.length)); MM.items = seq.map(([t,hex]) => ({t, hex}));
      const asO = ([t,hex]) => ({t, hex}), outros = pal.filter(c => !seq.includes(c));
      const i = Math.floor(Math.random()*seq.length);
      qs.push({q:`Qual era a ${ordinal(i)} cor?`, ...opts4(asO(seq[i]), seq.filter((_,j) => j !== i).map(asO).concat(outros.map(asO)))});
      const k = Math.floor(Math.random()*(seq.length - 1));
      qs.push(pick([
        {q:`Qual cor veio logo depois do ${seq[k][0].toUpperCase()}?`, ...opts4(asO(seq[k+1]), seq.filter((_,j) => j !== k+1 && j !== k).map(asO).concat(outros.map(asO)))},
        ...(outros.length ? [{q:'Qual destas cores NÃO apareceu?', ...opts4(asO(pick(outros)), seq.map(asO))}] : []),
        {q:'Qual foi a última cor?', ...opts4(asO(seq[seq.length-1]), seq.slice(0,-1).map(asO).concat(outros.map(asO)))}
      ]));
    } else if (tipo === 'numeros') {
      const seq = shuffle(Array.from({length:98}, (_,i) => i + 2)).slice(0, n); MM.items = seq.map(x => ({t:String(x)}));
      const i = Math.floor(Math.random()*n);
      qs.push({q:`Qual era o ${ordinalM(i)} número?`, ...opts4({t:String(seq[i])}, seq.filter((_,j) => j !== i).map(x => ({t:String(x)})).concat([{t:String(seq[i] + 1)}, {t:String(Math.max(1, seq[i] - 10))}]))});
      const pares = seq.filter(x => x % 2 === 0).length;
      qs.push(pick([
        {q:'Qual era o MAIOR número?', ...opts4({t:String(Math.max(...seq))}, seq.filter(x => x !== Math.max(...seq)).map(x => ({t:String(x)})))},
        {q:'Quantos números PARES apareceram?', ...numOpts(pares, 0, n)},
        {q:'Qual foi o primeiro número?', ...opts4({t:String(seq[0])}, seq.slice(1).map(x => ({t:String(x)})))}
      ]));
    } else if (tipo === 'icones') {
      const keys = Object.keys(IC), seq = shuffle(keys).slice(0, n); MM.items = seq.map(k => ({t:IC[k][0], ic:k}));
      const asO = k => ({t:IC[k][0], ic:k}), fora = keys.filter(k => !seq.includes(k));
      qs.push({q:'Qual figura apareceu PRIMEIRO?', ...opts4(asO(seq[0]), seq.slice(1).map(asO))});
      const nAni = seq.filter(k => IC[k][1] === 'ani').length, m = 1 + Math.floor(Math.random()*(n - 2));
      qs.push(pick([
        {q:'Quantos ANIMAIS apareceram?', ...numOpts(nAni, 0, n)},
        {q:`Qual figura estava entre ${IC[seq[m-1]][0].toUpperCase()} e ${IC[seq[m+1]][0].toUpperCase()}?`, ...opts4(asO(seq[m]), seq.filter((_,j) => j !== m).map(asO).concat(fora.map(asO)))},
        {q:'Qual destas figuras NÃO apareceu?', ...opts4(asO(pick(fora)), seq.map(asO))}
      ]));
    } else if (tipo === 'palavras') {
      const bank = (D2.memoria && D2.memoria.palavras) || ['CASA','BOLA','GATO','PATO','SAPO','LUA'];
      const seq = shuffle(bank).slice(0, n), fora = bank.filter(w => !seq.includes(w)); MM.items = seq.map(t => ({t, w:1}));
      const i = Math.floor(Math.random()*n);
      qs.push({q:`Qual era a ${ordinal(i)} palavra?`, ...opts4({t:seq[i]}, seq.filter((_,j) => j !== i).map(t => ({t})))});
      qs.push(pick([{q:'Qual destas palavras NÃO apareceu?', ...opts4({t:pick(fora)}, seq.map(t => ({t})))}, {q:'Qual foi a última palavra?', ...opts4({t:seq[n-1]}, seq.slice(0,-1).map(t => ({t})))}]));
    } else {
      const [C, R, k] = base.cena, kk = Math.min(C*R - 1, k + cyc), pal = cores().filter(c => c[0] !== 'Branco' && c[0] !== 'Cinza').slice(0, 6), fk = Object.keys(FORMAS);
      const dom = pick(pal), cells = shuffle(Array.from({length:C*R}, (_,i) => i));
      if (!cells.slice(0, kk).includes(0)) cells.unshift(0);    // sempre tem algo no canto superior esquerdo
      const used = shuffle(cells.slice(0, kk)), grid = Array(C*R).fill(null), nDom = Math.ceil(kk/2), outras = shuffle(pal.filter(c => c !== dom));
      used.forEach((ci, j) => { const cor = j < nDom ? dom : outras[(j - nDom) % outras.length]; grid[ci] = {sh:pick(fk), hex:cor[1], cor:cor[0]}; });
      MM.items = grid; MM.cena = [C, R];
      const g0 = grid[0], nome = o => `${FORMAS[o.sh][0]} ${o.cor.toLowerCase()}`;
      const erradasCanto = [...grid.filter(x => x && x !== g0), ...fk.map(sh => ({sh, hex:g0.hex, cor:g0.cor})), ...pal.map(c => ({sh:g0.sh, hex:c[1], cor:c[0]}))].map(o => ({t:nome(o), sh:o.sh, hex:o.hex}));
      qs.push({q:'O que estava no CANTO SUPERIOR ESQUERDO?', ...opts4({t:nome(g0), sh:g0.sh, hex:g0.hex}, erradasCanto)});
      qs.push(pick([
        {q:'Quantos objetos havia?', ...numOpts(kk, 1, C*R)},
        {q:'Qual cor aparecia MAIS?', ...opts4({t:dom[0], hex:dom[1]}, pal.filter(c => c !== dom).map(c => ({t:c[0], hex:c[1]})))}
      ]));
    }
    MM.qs = qs; MM.qi = 0;
  }
  const mmShowMs = () => { const b = MDIF[MM.dif], f = EXPO[MM.expo]; return MM.tipo === 'cena' ? b.expo*f : (MM.items.length*b.ms + 1800)*f; };
  function mmRound(){ mmGen(); MM.phase = 'prep'; MM.phEnd = Date.now() + 3000; sync(); }
  function mmQ(){ MM.ans = {}; MM.gain = {}; MM.phase = 'q'; MM.phEnd = Date.now() + 12000; sync(); }
  function mmRev(){
    const q = MM.qs[MM.qi]; MM.gain = {};
    Object.entries(MM.ans).forEach(([n,x]) => { if (x.i === q.c) { const g = 10 + Math.round(5*Math.max(0, MM.phEnd - x.t)/12000); MM.gain[n] = g; MM.pts[n] = (MM.pts[n] || 0) + g; } });
    sfx(Object.keys(MM.gain).length ? 'good' : 'bad'); MM.phase = 'rev'; MM.phEnd = Date.now() + 4000; sync();
  }
  function mmAfter(){
    MM.qi++; if (MM.qi < MM.qs.length) return mmQ();
    MM.r++; if (MM.r < MM.rodadas) return mmRound();
    MM.phase = 'fim'; MM.round++; Object.entries(MM.pts).forEach(([n,p]) => addPts('memoria', n, p)); addRound('memoria', Object.keys(MM.pts)); sync();
  }
  GM.memoria = {
    pub(){ const q = MM.qs[MM.qi], showQ = MM.phase === 'q' || MM.phase === 'rev';
      return {phase:MM.phase, dif:MM.dif, rodadas:MM.rodadas, expo:MM.expo, r:MM.r, tipo:MM.tipo, nomeTipo:NOME_M[MM.tipo] || '', left:secsLeft(MM.phEnd), qi:MM.qi,
        q: showQ ? {q:q.q, opts:q.opts, c: MM.phase === 'rev' ? q.c : -1} : null, answered:Object.keys(MM.ans), gain:MM.gain, pts:MM.pts, msg:MM.msg, round:MM.round}; },
    act(a, v, n){
      const h = isHost(n);
      if (MM.phase === 'lobby' || MM.phase === 'fim') {
        if (!h) return;
        if (a === 'dif') { if (!flagCfg(MM, 'dif', +v, [1,2,3].includes(+v))) return; }
        else if (a === 'rodadas') { if (!flagCfg(MM, 'rodadas', +v, [4,6,8].includes(+v))) return; }
        else if (a === 'expo') { if (!flagCfg(MM, 'expo', v, !!EXPO[v])) return; }
        else if (a === 'start') {
          const ps = P(); if (!ps.length) { MM.msg = 'Conectem os celulares.'; sync(); return; }
          Object.assign(MM, {r:0, pts:{}, msg:''}); ps.forEach(x => MM.pts[x] = 0); sfx('bell'); mmRound(); return;
        } else return;
        sync(); return;
      }
      if (MM.phase === 'q' && a === 'ans' && !MM.ans[n]) {
        const i = +v; if (!(i >= 0 && i < 4)) return; MM.ans[n] = {i, t:Date.now()}; sfx('click');
        const ps = P(); if (ps.every(p => MM.ans[p])) mmRev(); else sync();
      }
    },
    tick(now){
      if (MM.phase === 'prep' && now > MM.phEnd) { MM.phase = 'show'; MM.phEnd = now + mmShowMs(); sync(); }
      else if (MM.phase === 'show' && now > MM.phEnd) mmQ();
      else if (MM.phase === 'q' && now > MM.phEnd) mmRev();
      else if (MM.phase === 'rev' && now > MM.phEnd) mmAfter();
    },
    render(){
      sideScores('Placar', MM.pts);
      if (MM.phase === 'lobby') return lobby('Memória Coletiva', 'A TV mostra cores, números, palavras e figuras por alguns segundos. Depois some tudo e as perguntas chegam no celular.<br>Acertou: 10 pontos + até 5 de bônus pela rapidez. A cada volta, as sequências ficam maiores.',
        `${DIFS[MM.dif]} · ${MM.rodadas} rodadas · exposição ${MM.expo}`, MM.msg);
      if (MM.phase === 'fim') return endPod('mm-' + MM.round, 'Memória Coletiva', MM.pts);
      if (MM.phase === 'prep') return areaK('mm-prep-' + MM.r + '-' + MM.round, `<div class="center" style="flex-direction:column;gap:20px;text-align:center"><div class="hint">Rodada ${MM.r + 1} de ${MM.rodadas}</div><div class="big" style="font-size:min(12vh,96px)">${NOME_M[MM.tipo]}</div><div class="status">Prestem atenção na TV!</div><div class="big" data-end="${MM.phEnd}">${secsLeft(MM.phEnd)}</div></div>`);
      if (MM.phase === 'show') {
        if (MM.tipo === 'cena') { const [C, R] = MM.cena;
          return areaK('mm-show-' + MM.r + '-' + MM.round, `<div class="center"><div class="mgrid" style="grid-template-columns:repeat(${C},1fr);grid-template-rows:repeat(${R},1fr);aspect-ratio:${C}/${R}">${MM.items.map(o => `<div>${o ? forma(o.sh, o.hex) : ''}</div>`).join('')}</div></div>`); }
        const ms = MDIF[MM.dif].ms*EXPO[MM.expo];
        return areaK('mm-show-' + MM.r + '-' + MM.round, `<div class="center"><div class="mseq">${MM.items.map((o,i) => `<div class="mit ${o.w ? 'w' : ''}" style="animation-delay:${Math.round(i*ms)}ms;${o.hex ? `background:${o.hex}` : ''}">${o.ic ? icon(o.ic) : o.hex ? '' : esc(o.t)}</div>`).join('')}</div></div>`);
      }
      const q = MM.qs[MM.qi], rev = MM.phase === 'rev';
      area(`<div class="gtitle"><span class="hint">Rodada ${MM.r + 1} de ${MM.rodadas} · pergunta ${MM.qi + 1} de ${MM.qs.length}</span>${rev ? '' : `<span class="tmr" data-end="${MM.phEnd}">${secsLeft(MM.phEnd)}</span>`}</div>
        <div class="center" style="flex-direction:column;gap:24px"><div class="qq">${esc(q.q)}</div><div class="mopts">${q.opts.map((o,i) => `<div class="${rev ? (i === q.c ? 'ok' : 'no') : ''}">${optHtml({...o, t:esc(o.t)})}</div>`).join('')}</div></div>
        <div class="who" style="justify-content:center">${rev ? Object.entries(MM.gain).map(([n,g]) => `<span class="chip">${av(n)}+${g}</span>`).join('') || '<span class="hint">Ninguém acertou!</span>' : Object.keys(MM.ans).map(av).join('')}</div>`);
    }
  };

  /* ============ REFLEXO RÁPIDO ============ */
  const RCOL = {vermelho:['Vermelho','#ef4444'], azul:['Azul','#3b82f6'], verde:['Verde','#22c55e'], amarelo:['Amarelo','#facc15']};
  const OPP = {vermelho:'verde', verde:'vermelho', azul:'amarelo', amarelo:'azul'};
  const RTIPOS = {simples:'Reação simples', atencao:'Atenção', comandos:'Comandos', invertido:'Reflexo invertido', falso:'Falso sinal'};
  const RF = {phase:'lobby', rodadas:8, tipo:'mix', seq:[], r:0, cur:null, ts:0, taps:{}, res:null, pts:{}, timers:[], flash:null, round:0, msg:'', end:0};
  const rfClear = () => { RF.timers.forEach(clearTimeout); RF.timers = []; };
  const rfAt = (ms, f) => RF.timers.push(setTimeout(f, ms));
  function rfRound(){
    rfClear();
    const tipo = RF.seq[RF.r], cur = {tipo};
    if (tipo === 'atencao') cur.alvo = pick(Object.keys(RCOL));
    Object.assign(RF, {cur, taps:{}, res:null, flash:null, ts:0, phase:'prep', end:Date.now() + 3500}); sync();
    rfAt(3500, () => { RF.phase = 'wait'; RF.flash = null; sync(); rfPlan(); });
  }
  function rfGo(color, expect){
    RF.cur.cor = color; RF.cur.expect = expect; RF.flash = color; RF.phase = 'go'; RF.ts = Date.now(); render();
    rfAt(2000 + 450, rfJudge);
  }
  function rfPlan(){
    const c = RF.cur, wait = 1500 + Math.random()*3500;
    if (c.tipo === 'simples') rfAt(wait, () => rfGo('verde', 'any'));
    else if (c.tipo === 'comandos') { const cor = Math.random() < .25 ? 'amarelo' : pick(['vermelho','azul','verde']); rfAt(wait, () => rfGo(cor, cor === 'amarelo' ? 'none' : cor)); }
    else if (c.tipo === 'invertido') { const cor = pick(Object.keys(RCOL)); rfAt(wait, () => rfGo(cor, OPP[cor])); }
    else if (c.tipo === 'atencao') {
      const outras = Object.keys(RCOL).filter(x => x !== c.alvo), k = 2 + Math.floor(Math.random()*3); let t = 1200;
      for (let i = 0; i < k; i++) { const cor = pick(outras); rfAt(t, () => { RF.flash = cor; render(); }); rfAt(t + 700, () => { RF.flash = null; render(); }); t += 1000 + Math.random()*500; }
      rfAt(t, () => rfGo(c.alvo, 'any'));
    } else { // falso sinal: avisos e cores enganosas antes do verde de verdade
      const fakes = ['quase', 'laranja', 'texto'], k = 1 + Math.floor(Math.random()*3); let t = 1300;
      for (let i = 0; i < k; i++) { const f = pick(fakes); rfAt(t, () => { RF.flash = 'fake-' + f; render(); }); rfAt(t + 800, () => { RF.flash = null; render(); }); t += 1200 + Math.random()*900; }
      rfAt(t, () => rfGo('verde', 'any'));
    }
  }
  function rfJudge(){
    if (RF.phase !== 'go') return;
    const c = RF.cur, oks = [], rows = [];
    P().forEach(n => {
      const tp = RF.taps[n];
      if (!tp) { rows.push({n, st: c.expect === 'none' ? 'segurou' : 'nao', pts: c.expect === 'none' ? 5 : 0}); return; }
      if (tp.early) { rows.push({n, st:'cedo', pts:-5}); return; }
      const rt = Math.max(0, Math.round(tp.t - RF.ts));
      if (rt < 100) { rows.push({n, st:'cedo', pts:-5, rt}); return; }
      if (c.expect === 'none') { rows.push({n, st:'amarelo', pts:-3, rt}); return; }
      if (c.expect !== 'any' && tp.c !== c.expect) { rows.push({n, st:'errado', pts:0, rt}); return; }
      const row = {n, st:'ok', rt, pts:0}; oks.push(row); rows.push(row);
    });
    oks.sort((a,b) => a.rt - b.rt).forEach((r, i) => r.pts = [10, 8, 6, 5, 4][i] || 3);
    rows.forEach(r => RF.pts[r.n] = (RF.pts[r.n] || 0) + r.pts);
    rows.sort((a,b) => (b.st === 'ok') - (a.st === 'ok') || (a.rt ?? 9e9) - (b.rt ?? 9e9) || b.pts - a.pts);
    RF.res = rows; RF.phase = 'res'; RF.flash = null; sfx(oks.length ? 'good' : 'bad'); sync();
    rfAt(5000, () => { RF.r++; if (RF.r < RF.seq.length) rfRound(); else { RF.phase = 'fim'; RF.round++; Object.entries(RF.pts).forEach(([n,p]) => addPts('reflexo', n, Math.max(0, p))); addRound('reflexo', Object.keys(RF.pts)); sync(); } });
  }
  const regra = c => !c ? '' : c.tipo === 'simples' ? 'Aperte assim que a tela ficar VERDE!' : c.tipo === 'atencao' ? `Aperte SÓ quando aparecer ${RCOL[c.alvo][0].toUpperCase()}. Ignore as outras cores!`
    : c.tipo === 'comandos' ? 'Aperte o botão da MESMA cor. Se for AMARELO, não aperte nada!' : c.tipo === 'invertido' ? 'Aperte a cor OPOSTA: vermelho ↔ verde · azul ↔ amarelo'
    : 'Só vale o VERDE de verdade. Cuidado com os sinais falsos!';
  GM.reflexo = {
    pub: () => ({phase:RF.phase, rodadas:RF.rodadas, tipo:RF.tipo, r:RF.r, n:RF.seq.length, cur: RF.cur ? {tipo:RF.cur.tipo, alvo:RF.cur.alvo} : null, regra:regra(RF.cur), res:RF.res, pts:RF.pts, msg:RF.msg, round:RF.round, left:secsLeft(RF.end)}),
    act(a, v, n, c){
      if (a === 'ping') { try { c && c.send({t:'pong', p:+v, s:Date.now()}); } catch(e){} return; }
      const h = isHost(n);
      if (RF.phase === 'lobby' || RF.phase === 'fim') {
        if (!h) return;
        if (a === 'rodadas') { if (!flagCfg(RF, 'rodadas', +v, [5,8,12].includes(+v))) return; }
        else if (a === 'tipo') { if (!flagCfg(RF, 'tipo', v, v === 'mix' || !!RTIPOS[v])) return; }
        else if (a === 'start') {
          const ps = P(); if (!ps.length) { RF.msg = 'Conectem os celulares.'; sync(); return; }
          const tipos = Object.keys(RTIPOS), seq = [];
          for (let i = 0; i < RF.rodadas; i++) seq.push(RF.tipo === 'mix' ? tipos[i % tipos.length] : RF.tipo);
          Object.assign(RF, {seq: RF.tipo === 'mix' ? [seq[0], ...shuffle(seq.slice(1))] : seq, r:0, pts:{}, msg:''}); ps.forEach(x => RF.pts[x] = 0); sfx('bell'); rfRound(); return;
        } else return;
        sync(); return;
      }
      if (a === 'tap' && !RF.taps[n] && (RF.phase === 'wait' || RF.phase === 'go')) {
        const t = v && typeof v.t === 'number' && isFinite(v.t) ? v.t : Date.now(), cor = v && RCOL[v.c] ? v.c : null;
        RF.taps[n] = {t, c:cor, early: RF.phase === 'wait' || t < RF.ts};
      }
    },
    leave(){ rfClear(); if (RF.phase !== 'lobby' && RF.phase !== 'fim') RF.phase = 'lobby'; },
    render(){
      sideScores('Placar', RF.pts);
      if (RF.phase === 'lobby') return lobby('Reflexo Rápido', 'Olhe para a TV e aperte no celular na hora certa. Quem for mais rápido ganha mais pontos; quem apertar antes do sinal perde 5.<br>Desafios: reação simples, atenção, comandos, reflexo invertido e falso sinal.',
        `${RF.rodadas} rodadas · ${RF.tipo === 'mix' ? 'desafios misturados' : RTIPOS[RF.tipo]}`, RF.msg);
      if (RF.phase === 'fim') return endPod('rf-' + RF.round, 'Reflexo Rápido', RF.pts);
      if (RF.phase === 'prep') return area(`<div class="rf" style="background:#1e293b"><div class="hint" style="font-size:26px">Rodada ${RF.r + 1} de ${RF.seq.length} · ${RTIPOS[RF.cur.tipo]}</div><h2 style="font-size:clamp(40px,8vh,80px);max-width:90%">${regra(RF.cur)}</h2><div class="big" data-end="${RF.end}">${secsLeft(RF.end)}</div></div>`);
      if (RF.phase === 'res') return area(`${titleRow('Resultado da rodada')}<div class="center"><div class="rfres">${RF.res.map((r,i) => `<div class="rw">${r.st === 'ok' ? md(i) : '<span></span>'}${av(r.n)}<span>${esc(r.n)}</span><span class="ms ${r.st === 'ok' || r.st === 'segurou' ? 'ok' : 'bad'}">${r.st === 'ok' ? r.rt + ' ms' : {cedo:'antes da hora', nao:'não apertou', errado:'botão errado', amarelo:'apertou no amarelo', segurou:'segurou firme!'}[r.st]}</span><b style="color:var(--yel)">${r.pts > 0 ? '+' : ''}${r.pts}</b></div>`).join('')}</div></div>`);
      const f = RF.flash;
      if (RF.phase === 'go') { const [nome, hex] = RCOL[RF.cur.cor];
        return area(`<div class="rf" style="background:${hex}"><h2>${RF.cur.tipo === 'comandos' || RF.cur.tipo === 'invertido' ? nome.toUpperCase() : 'JÁ!'}</h2></div>`); }
      if (f && f.startsWith('fake-')) {
        const k = f.slice(5);
        return area(k === 'quase' ? `<div class="rf" style="background:#334155"><h2 style="color:#fde68a">QUASE…</h2></div>` : k === 'laranja' ? `<div class="rf" style="background:#f97316"><h2>ESPERA!</h2></div>` : `<div class="rf" style="background:#ef4444"><h2>VERDE</h2><p>(a tela ainda não está verde!)</p></div>`);
      }
      if (f) return area(`<div class="rf" style="background:${RCOL[f][1]}"><h2>${RCOL[f][0].toUpperCase()}</h2></div>`);
      area(`<div class="rf wait"><h2>Aguarde…</h2><p>${regra(RF.cur)}</p></div>`);
    }
  };
}

/* ======================================================================
   CELULAR
   ====================================================================== */
function phone(A){
  const {VIEWS, PHX, tx, txIn, chip, av, tmr, waitP, store} = A;
  const host = () => A.st().livre !== false || A.st().host === A.me();
  const cfg = (label, a, list, cur, isH) => `<p class="msg">${label}</p><div class="row">${list.map(([v,t]) => `<button class="sec ${String(cur) === String(v) ? 'sel' : ''}" ${isH ? `data-a="${a}" data-v="${esc(v)}"` : 'disabled'} style="flex:1 1 28%">${t}</button>`).join('')}</div>`;
  const cats = (all, sel, isH) => `<p class="msg">Categorias ${sel.length ? '' : '(nenhuma marcada = todas)'}:</p><div class="row">${all.map(c => `<button class="sec ${sel.includes(c) ? 'sel' : ''}" ${isH ? `data-a="cat" data-v="${esc(c)}"` : 'disabled'} style="flex:1 1 40%">${esc(c)}</button>`).join('')}</div>`;
  const start = (isH, label, msg) => (isH ? `<button data-a="start">▶ ${label}</button>` : waitP(`Aguardando o anfitrião <b>${esc(A.st().host || '')}</b> começar.`)) + (msg ? `<p class="msg" style="color:var(--yel)">${esc(msg)}</p>` : '');
  const meusPts = (g) => `<p class="msg" style="text-align:center">Seus pontos: <b>${(g.pts || {})[A.me()] || 0}</b></p>`;
  const placarTab = pts => `<table class="tab">${Object.entries(pts || {}).sort((a,b) => b[1] - a[1]).map(([n,p]) => `<tr><td>${chip(n)}</td><td>${p}</td></tr>`).join('')}</table>`;

  /* ---- Quem Sou Eu? ---- */
  VIEWS.quemsou = (g, p, me) => {
    const H = host();
    if (g.phase === 'lobby' || g.phase === 'fim') return {html:`${g.phase === 'fim' ? `<h2>Fim de jogo!</h2>${placarTab(g.pts)}` : ''}
      ${cats(g.allCats, g.cats, H)}${cfg('Tempo por vez:', 'tempo', [[60,'60 s'],[90,'90 s'],[120,'120 s']], g.tempo, H)}
      ${cfg('Dificuldade:', 'dif', [[1,'Fácil'],[2,'Média'],[3,'Difícil']], g.dif, H)}${cfg('Limite de perguntas:', 'lim', [[0,'Sem limite'],[10,'10'],[20,'20']], g.lim, H)}
      ${cfg('Voltas (vezes que cada um adivinha):', 'voltas', [[1,'1'],[2,'2'],[3,'3']], g.voltas, H)}${start(H, g.phase === 'fim' ? 'Jogar de novo' : 'Começar', g.msg)}`};
    if (g.phase === 'rev') { const r = g.res || {};
      return {key:'rev' + g.turn, html:`<div class="pbig">${r.g === me ? (r.hit ? 'Você acertou! 🎉' : 'Não foi dessa vez') : esc(r.g) + (r.hit ? ' acertou!' : ' não acertou')}</div>${waitP('Era <b>' + esc(r.nome) + '</b>')}${H ? '<button class="sec" data-a="next">Próximo ▶</button>' : ''}`}; }
    if (p && p.guesser) {
      const t = g.tally || {s:0,n:0,x:0}, limOk = !(g.lim && g.q >= g.lim);
      return {key:'g' + g.turn, html:`<div class="ghead"><div class="pbig" style="text-align:left;font-size:26px">Sua vez de adivinhar!</div>${tmr(g.left)}</div>
        <p class="msg">Faça perguntas de SIM ou NÃO em voz alta. A galera responde pelo celular e o resultado aparece na TV.</p>
        <div class="idcard" id="qsInfo" style="font-size:22px"></div>
        <div class="row"><button class="sec" data-a="nova" id="qsNova">➕ Nova pergunta</button><button class="sec" data-a="dica" id="qsDica">💡 Dica (vale 5)</button></div>
        <form data-a="chute" data-clear="1" class="row"><input placeholder="Quem eu sou?" maxlength="40" autocomplete="off"><button style="flex:none">Chutar</button></form>
        <p class="msg" id="qsChutes"></p><button class="sec" data-a="passar">Desistir desta vez</button>`,
        upd(){ $('#qsInfo').innerHTML = `Pergunta ${g.q}${g.lim ? '/' + g.lim : ''} · SIM ${t.s} · NÃO ${t.n} · NÃO SEI ${t.x}` + (p.hint ? `<br>💡 ${esc(p.hint.cat)} · começa com ${esc(p.hint.letra)}` : '');
          const nv = $('#qsNova'); if (nv) nv.disabled = !limOk; const dc = $('#qsDica'); if (dc) dc.disabled = !!p.hint;
          const ch = $('#qsChutes'); if (ch) ch.textContent = (g.chutes || []).length ? 'Chutes errados: ' + g.chutes.join(', ') : ''; }};
    }
    if (!p) return {html: waitP('Aguarde a próxima vez.')};
    const meu = (g.ans || {})[me];
    return {key:'r' + g.turn + '-' + g.q + '-' + (meu || ''), html:`<div class="ghead"><span class="chip">${av(g.guesser)}${esc(g.guesser)} adivinha</span>${tmr(g.left)}</div>
      <div class="idcard">${esc(p.id)}<div class="msg" style="color:#f5d0fe">${esc(p.cat)} · não fale em voz alta!</div></div>
      <p class="msg" style="text-align:center">Pergunta ${g.q}${g.lim ? ' de ' + g.lim : ''}: responda o que ${esc(g.guesser)} perguntar</p>
      ${meu ? waitP(`Você respondeu <b>${{s:'SIM', n:'NÃO', x:'NÃO SEI'}[meu]}</b>. Espere a próxima pergunta.`)
        : `<div class="pyes"><button class="s" data-a="resp" data-v="s">SIM</button><button class="n" data-a="resp" data-v="n">NÃO</button><button class="x" data-a="resp" data-v="x">NÃO SEI</button></div>`}`};
  };

  /* ---- Escolha Impossível ---- */
  VIEWS.escolha = (g, p, me) => {
    const H = host();
    if (g.phase === 'lobby' || g.phase === 'fim') return {html:`${g.phase === 'fim' ? (g.modo === 'comp' ? `<h2>Fim!</h2>${placarTab(g.pts)}` : '<h2>Fim! Veja o resultado na TV.</h2>') : ''}
      ${cats(g.allCats, g.cats, H)}${cfg('Rodadas:', 'rodadas', [[5,'5'],[10,'10'],[15,'15']], g.rodadas, H)}${cfg('Tempo para responder:', 'tempo', [[15,'15 s'],[20,'20 s'],[30,'30 s']], g.tempo, H)}
      ${cfg('Modo:', 'modo', [['comp','Competitivo'],['free','Descontraído']], g.modo, H)}${cfg('Votação:', 'anon', [['0','Identificada'],['1','Anônima']], g.anon ? '1' : '0', H)}
      ${start(H, g.phase === 'fim' ? 'Jogar de novo' : 'Começar', g.msg)}`};
    const d = g.d; if (!d) return {html: waitP('Aguarde…')};
    const meu = p && p.meu;
    if (g.phase === 'rev') { const L = g.last || {}; const tot = (L.ca || 0) + (L.cb || 0) || 1;
      return {key:'rev' + g.i, html:`<div class="pbig">${L.win ? (meu === L.win ? 'Você ficou com a maioria! ✅' : meu ? 'Você ficou com a minoria' : 'Você não votou') : 'Empate!'}</div>
        <p class="msg" style="text-align:center">${esc(d.a)}: <b>${Math.round(100*L.ca/tot)}%</b> · ${esc(d.b)}: <b>${Math.round(100*L.cb/tot)}%</b></p>${g.modo === 'comp' ? meusPts(g) : ''}`}; }
    return {key:'v' + g.i + (meu || ''), html:`<div class="ghead"><span class="msg">Dilema ${g.i + 1} de ${g.n}</span>${tmr(g.left)}</div><div class="pbig" style="font-size:28px">Você prefere…</div>
      ${meu ? waitP(`Você escolheu: <b>${esc(meu === 'a' ? d.a : d.b)}</b><br>Aguardando os outros…`)
        : `<div class="pdil"><button class="A" data-a="voto" data-v="a">${esc(d.a)}</button><b style="text-align:center">OU</b><button class="B" data-a="voto" data-v="b">${esc(d.b)}</button></div>`}`};
  };

  /* ---- Quem do Grupo? ---- */
  VIEWS.quemgrupo = (g, p, me) => {
    const H = host();
    if (g.phase === 'lobby' || g.phase === 'fim') return {html:`${g.phase === 'fim' ? (g.modo === 'comp' ? `<h2>Fim!</h2>${placarTab(g.pts)}` : '<h2>Fim! Veja os superlativos na TV.</h2>') : ''}
      ${cats(g.allCats, g.cats, H)}${cfg('Perguntas:', 'rodadas', [[5,'5'],[10,'10'],[15,'15']], g.rodadas, H)}${cfg('Tempo para votar:', 'tempo', [[20,'20 s'],[30,'30 s'],[45,'45 s']], g.tempo, H)}
      ${cfg('Modo:', 'modo', [['comp','Competição'],['free','Só diversão']], g.modo, H)}${start(H, g.phase === 'fim' ? 'Jogar de novo' : 'Começar (mín. 3)', g.msg)}`};
    const meu = p && p.meu;
    if (g.phase === 'rev') { const L = g.last || {tally:{}, tops:[]};
      return {key:'rev' + g.i, html:`<div class="pbig" style="font-size:26px">${L.tops.length ? L.tops.map(esc).join(' e ') : 'Ninguém'}</div>${waitP(`Você recebeu <b>${(L.tally || {})[me] || 0}</b> ${((L.tally || {})[me] || 0) === 1 ? 'voto' : 'votos'}.${meu && L.tops.includes(meu) ? ' E acertou quem seria o mais votado!' : ''}`)}${g.modo === 'comp' ? meusPts(g) : ''}`}; }
    return {key:'v' + g.i + (meu || ''), html:`<div class="ghead"><span class="msg">Pergunta ${g.i + 1} de ${g.n}</span>${tmr(g.left)}</div><div class="pbig" style="font-size:26px">${esc(g.q || '')}</div>
      ${meu ? waitP(`Você votou em <b>${esc(meu)}</b>. Voto secreto! 🤫`)
        : `<div class="popts">${(g.players || []).filter(x => x !== me).map(x => `<button class="sec" data-a="voto" data-v="${esc(x)}">${chip(x)}</button>`).join('')}</div>`}`};
  };

  /* ---- Memória Coletiva ---- */
  VIEWS.memoria = (g, p, me) => {
    const H = host();
    if (g.phase === 'lobby' || g.phase === 'fim') return {html:`${g.phase === 'fim' ? `<h2>Fim!</h2>${placarTab(g.pts)}` : ''}
      ${cfg('Dificuldade:', 'dif', [[1,'Fácil'],[2,'Média'],[3,'Difícil']], g.dif, H)}${cfg('Rodadas:', 'rodadas', [[4,'4'],[6,'6'],[8,'8']], g.rodadas, H)}
      ${cfg('Tempo de exposição:', 'expo', [['curta','Curto'],['normal','Normal'],['longa','Longo']], g.expo, H)}${start(H, g.phase === 'fim' ? 'Jogar de novo' : 'Começar', g.msg)}`};
    if (g.phase === 'prep' || g.phase === 'show') return {key:'look' + g.r, html:`<div class="pbig" style="font-size:44px">👀</div><div class="pbig">Olhe para a TV!</div>${waitP(esc(g.nomeTipo) + ' · memorize tudo')}`};
    const q = g.q; if (!q) return {html: waitP('Aguarde…')};
    if (g.phase === 'rev') { const gain = (g.gain || {})[me];
      return {key:'rev' + g.r + '-' + g.qi, html:`<div class="pbig" style="color:${gain ? '#7dffa8' : '#ff8080'}">${gain ? 'Acertou! +' + gain : 'Errou!'}</div><p class="msg" style="text-align:center">Resposta: <b>${optHtml({...q.opts[q.c], t:esc(q.opts[q.c].t)})}</b></p>${meusPts(g)}`}; }
    if ((g.answered || []).includes(me)) return {key:'ok' + g.r + '-' + g.qi, html:`<div class="pbig">Resposta enviada!</div>${waitP('Aguarde os outros…')}${tmr(g.left)}`};
    return {key:'q' + g.r + '-' + g.qi, html:`<div class="ghead"><span class="msg">Rodada ${g.r + 1} · pergunta ${g.qi + 1}</span>${tmr(g.left)}</div><p style="margin:0;font-weight:800;font-size:19px">${esc(q.q)}</p>
      <div class="mopt">${q.opts.map((o,i) => `<button class="sec" data-a="ans" data-v="${i}">${optHtml({...o, t:esc(o.t)})}</button>`).join('')}</div>`};
  };

  /* ---- Reflexo Rápido: relógio sincronizado com a TV ---- */
  const SY = {off:null, best:1e9, n:0, iv:null};
  PHX.pong = d => { const t1 = Date.now(), rtt = t1 - d.p; if (rtt >= 0 && rtt < SY.best + 15) { if (rtt < SY.best) SY.best = rtt; SY.off = d.s - (d.p + t1)/2; } SY.n++; };
  function syncOn(){
    if (SY.iv) return; SY.best = 1e9; SY.n = 0;
    const ping = () => { if (A.st().mode !== 'reflexo') { clearInterval(SY.iv); SY.iv = null; return; } txIn('ping', Date.now()); };
    let k = 0; const fast = setInterval(() => { ping(); if (++k >= 10) clearInterval(fast); }, 250);
    SY.iv = setInterval(ping, 4000);
  }
  let rfTapped = '';
  VIEWS.reflexo = (g, p, me) => {
    const H = host(); syncOn();
    if (g.phase === 'lobby' || g.phase === 'fim') return {html:`${g.phase === 'fim' ? `<h2>Fim!</h2>${placarTab(g.pts)}` : ''}
      ${cfg('Rodadas:', 'rodadas', [[5,'5'],[8,'8'],[12,'12']], g.rodadas, H)}
      ${cfg('Desafios:', 'tipo', [['mix','Misturados'],['simples','Reação simples'],['atencao','Atenção'],['comandos','Comandos'],['invertido','Invertido'],['falso','Falso sinal']], g.tipo, H)}
      <p class="msg">Relógio sincronizado com a TV: ${SY.off != null ? '✅' : '⏳'}</p>${start(H, g.phase === 'fim' ? 'Jogar de novo' : 'Começar', g.msg)}`};
    if (g.phase === 'res') { const r = (g.res || []).find(x => x.n === me);
      return {key:'res' + g.r, html:`<div class="pbig">${!r ? '—' : r.st === 'ok' ? r.rt + ' ms' : {cedo:'Apertou antes! 😬', nao:'Não apertou', errado:'Botão errado', amarelo:'Era amarelo!', segurou:'Segurou firme! 👏'}[r.st]}</div>${r ? `<p class="msg" style="text-align:center">${r.pts > 0 ? '+' : ''}${r.pts} pontos</p>` : ''}${meusPts(g)}`}; }
    const k = 'rf' + g.round + '-' + g.r, tipo = g.cur && g.cur.tipo, cores4 = tipo === 'comandos' || tipo === 'invertido';
    const tapped = rfTapped === k;
    return {key:k + (tapped ? 't' : '') + (g.phase === 'prep' ? 'p' : ''), html:`<p class="msg" style="text-align:center;font-size:16px"><b>${esc(g.regra)}</b></p>
      ${g.phase === 'prep' ? waitP('Prepare-se… olhe para a TV!') : tapped ? '<div class="pbig">Registrado! ✋</div>' + waitP('Aguarde o resultado na TV.')
        : cores4 ? `<div class="pbtn c4">${[['vermelho','#ef4444'],['azul','#3b82f6'],['verde','#22c55e'],['amarelo','#facc15']].map(([c,hex]) => `<button data-tap="${c}" style="background:${hex};color:${c === 'amarelo' ? '#111' : '#fff'}">${c.toUpperCase()}</button>`).join('')}</div>`
        : '<div class="pbtn"><button class="bigtap" data-tap="go">APERTE!</button></div>'}`,
      bind(){ document.querySelectorAll('[data-tap]').forEach(b => b.addEventListener('pointerdown', e => {
        e.preventDefault(); if (rfTapped === k) return;
        const t = Date.now() + (SY.off != null ? SY.off : 0);
        const v = {c: b.dataset.tap === 'go' ? null : b.dataset.tap}; if (SY.off != null) v.t = t; txIn('tap', v);
        rfTapped = k; try { navigator.vibrate && navigator.vibrate(30); } catch(_){} A.rerender();
      })); }};
  };
}

return {jogos, art, mus, css, tv, phone};
})();
