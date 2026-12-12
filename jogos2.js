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
  {id:'reflexo', nome:'Reflexo Rápido', ico:'⚡', cor:'#15803d', desc:'Aperte na hora certa!'},
  {id:'movimento', nome:'Mão Firme', ico:'📱', cor:'#be185d', desc:'O celular vira controle: incline, equilibre e chacoalhe'},
  {id:'pares', nome:'Memória Maluca', ico:'🃏', cor:'#0d9488', desc:'Jogo da memória com tudo misturado'},
  {id:'coelho', nome:'Cajadada!', ico:'🐰', cor:'#65a30d', desc:'Acerte o coelho que sai da toca (cuidado com a armadura)'}
];
const BF = 'font-family="Baloo 2,Arial,sans-serif" font-weight="900"';
const art = {
  quemsou:`<svg viewBox="0 0 120 100"><circle cx="60" cy="44" r="26" fill="#fde68a"/><path d="M30 92c0-18 13-28 30-28s30 10 30 28z" fill="#f5d0fe"/><rect x="34" y="8" width="52" height="22" rx="5" fill="#fff" transform="rotate(-6 60 19)"/><text x="60" y="26" text-anchor="middle" font-size="16" fill="#a21caf" ${BF} transform="rotate(-6 60 19)">???</text><circle cx="51" cy="46" r="3" fill="#3b0764"/><circle cx="69" cy="46" r="3" fill="#3b0764"/><path d="M52 57q8 5 16 0" stroke="#3b0764" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  escolha:`<svg viewBox="0 0 120 100"><path d="M60 14v72M36 86h48" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M18 30h84" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M18 30l-12 26h24zM102 30l-12 26h24z" fill="none" stroke="#fde68a" stroke-width="3"/><path d="M6 56a12 7 0 0 0 24 0z" fill="#fb923c"/><path d="M90 56a12 7 0 0 0 24 0z" fill="#a78bfa"/><circle cx="60" cy="14" r="6" fill="#fde68a"/><text x="18" y="52" text-anchor="middle" font-size="14" fill="#fff" ${BF}>A</text><text x="102" y="52" text-anchor="middle" font-size="14" fill="#fff" ${BF}>B</text></svg>`,
  quemgrupo:`<svg viewBox="0 0 120 100"><g fill="#fff" opacity=".9"><circle cx="24" cy="40" r="11"/><path d="M8 84c0-17 7-26 16-26s16 9 16 26z"/><circle cx="96" cy="40" r="11"/><path d="M80 84c0-17 7-26 16-26s16 9 16 26z"/></g><circle cx="60" cy="34" r="14" fill="#fde68a"/><path d="M38 88c0-21 10-32 22-32s22 11 22 32z" fill="#fde68a"/><path d="M60 6l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#facc15"/><path d="M20 22l14 8M100 22l-14 8" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/></svg>`,
  memoria:`<svg viewBox="0 0 120 100"><path d="M60 14c-14-8-34 0-34 16-12 4-14 22-4 30 0 14 16 22 28 16 4 6 16 6 20 0 12 6 28-2 28-16 10-8 8-26-4-30 0-16-20-24-34-16z" fill="#c4b5fd"/><path d="M60 16v66M44 30c6 2 8 8 6 14M76 30c-6 2-8 8-6 14M38 56c6-2 12 0 14 6M82 56c-6-2-12 0-14 6" stroke="#6d28d9" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="6" y="80" width="16" height="16" rx="3" fill="#ef4444"/><rect x="26" y="80" width="16" height="16" rx="3" fill="#3b82f6"/><rect x="78" y="80" width="16" height="16" rx="3" fill="#22c55e"/><rect x="98" y="80" width="16" height="16" rx="3" fill="#facc15"/></svg>`,
  coelho:`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="86" rx="44" ry="12" fill="#713f12"/><path d="M46 52C40 26 44 12 50 12s8 16 6 40zM74 52C80 26 76 12 70 12s-8 16-6 40z" fill="#f5f5f4"/><ellipse cx="60" cy="68" rx="24" ry="20" fill="#f5f5f4"/><circle cx="52" cy="64" r="4" fill="#111"/><circle cx="68" cy="64" r="4" fill="#111"/><ellipse cx="60" cy="72" rx="4" ry="3" fill="#f472b6"/><ellipse cx="60" cy="88" rx="40" ry="8" fill="#92400e"/><rect x="88" y="8" width="8" height="52" rx="4" fill="#a16207" transform="rotate(30 92 34)"/><path d="M20 30l6 4M16 42l8 1M24 20l4 6" stroke="#fde047" stroke-width="4" stroke-linecap="round"/></svg>`,
  pares:`<svg viewBox="0 0 120 100"><rect x="14" y="22" width="40" height="54" rx="7" fill="#fff" transform="rotate(-12 34 49)"/><text x="34" y="58" text-anchor="middle" font-size="26" transform="rotate(-12 34 49)">🦄</text><rect x="66" y="22" width="40" height="54" rx="7" fill="#fff" transform="rotate(12 86 49)"/><text x="86" y="58" text-anchor="middle" font-size="26" transform="rotate(12 86 49)">🦄</text><rect x="40" y="30" width="40" height="54" rx="7" fill="#115e59" stroke="#5eead4" stroke-width="3"/><text x="60" y="66" text-anchor="middle" font-size="28" fill="#5eead4" ${BF}>?</text></svg>`,
  movimento:`<svg viewBox="0 0 120 100"><rect x="10" y="70" width="100" height="10" rx="5" fill="#fde68a"/><rect x="40" y="14" width="40" height="58" rx="7" fill="#1f2937" stroke="#fff" stroke-width="3"/><circle cx="60" cy="43" r="14" fill="none" stroke="#f9a8d4" stroke-width="3"/><circle cx="63" cy="41" r="6" fill="#86efac"/><path d="M20 40q-6 10 0 20M100 40q6 10 0 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  reflexo:`<svg viewBox="0 0 120 100"><circle cx="60" cy="52" r="38" fill="#14532d" stroke="#fff" stroke-width="4"/><circle cx="60" cy="52" r="28" fill="#22c55e"/><path d="M66 22L46 56h14l-6 26 22-36H62z" fill="#fde047" stroke="#713f12" stroke-width="2" stroke-linejoin="round"/></svg>`
};
const mus = {quemsou:'mystery', escolha:'arcade', quemgrupo:'arcade', memoria:'chill', reflexo:'tense', movimento:'arcade', pares:'chill', coelho:'arcade'};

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
.cards{grid-template-columns:repeat(7,minmax(0,1fr))!important}
.play[data-g=coelho]{background:linear-gradient(#7dd3fc 0,#bae6fd 22%,#65a30d 22%,#4d7c0f 100%)}
.cjwrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative}
.cjcampo{display:grid;gap:1vh 4vw;height:100%;max-width:100%;transition:filter .4s;padding-top:6vh}
.play[data-g=coelho] .gtitle h2,.play[data-g=coelho] .tmr{color:#fff;text-shadow:0 2px 10px #000a,0 0 2px #000}
.cjcampo.apagao{filter:brightness(.12)}.cjcampo.apagao .bicho.on svg circle[r="5"]{fill:#fde047}
.cjcampo.apagao .bicho.on{filter:drop-shadow(0 0 10px #fde047)}
.toca{position:relative;min-width:0;min-height:0;overflow:visible}
.toca .monte{position:absolute;left:0;right:0;bottom:0;height:40%;z-index:2;background:radial-gradient(ellipse at 50% 30%,#1c0f05 0 38%,#78350f 40% 62%,#92400e 64%,transparent 66%);display:flex;align-items:flex-end;justify-content:center}
.toca .monte span{font-family:"Baloo 2",system-ui,sans-serif;font-size:2.6vh;color:#fef3c7;background:#0006;border-radius:10px;padding:0 10px;margin-bottom:-1.2vh}
.toca .bicho{position:absolute;left:50%;bottom:18%;height:135%;aspect-ratio:1;transform:translate(-50%,55%) scale(.3);opacity:0;transition:transform .14s ease-out,opacity .1s;z-index:1;clip-path:inset(0 0 0 0)}
.toca .bicho svg{width:100%;height:100%}
.toca .bicho.on{transform:translate(-50%,0) scale(1);opacity:1}
.toca .bicho.bonk{transform:translate(-50%,40%) scale(.85) rotate(-20deg)!important;filter:brightness(1.6)}
.toca .bicho.clang{animation:cjClang .35s}.toca .bicho.ouch{animation:cjClang .25s}
@keyframes cjClang{25%{transform:translate(-55%,0) rotate(-8deg)}75%{transform:translate(-45%,0) rotate(8deg)}}
.toca .bicho .hp{position:absolute;top:-6%;left:50%;transform:translateX(-50%);color:#ef4444;font-size:2.4vh;letter-spacing:2px;text-shadow:0 2px 4px #0008}
.toca .bicho.gigante{height:165%;bottom:14%}
.toca.boom::after{content:'';position:absolute;inset:-20%;border-radius:50%;background:radial-gradient(circle,#fde047,#f97316 40%,transparent 70%);animation:cjBoom .6s forwards;z-index:3}
@keyframes cjBoom{from{transform:scale(.2);opacity:1}to{transform:scale(1.4);opacity:0}}
.cjpop{position:absolute;left:50%;top:10%;transform:translateX(-50%);font-family:"Baloo 2",system-ui,sans-serif;font-size:3vh;white-space:nowrap;z-index:5;animation:cjPop 1.1s ease-out forwards;text-shadow:0 2px 6px #000}
.cjpop.g{color:#fff;text-shadow:0 0 8px #16a34a,0 2px 4px #000}.cjpop.b{color:#fff;text-shadow:0 0 8px #dc2626,0 2px 4px #000}
@keyframes cjPop{from{opacity:1;transform:translate(-50%,0) scale(1.2)}to{opacity:0;transform:translate(-50%,-90%) scale(1)}}
.cjevt{position:absolute;top:44%;left:50%;transform:translate(-50%,-50%);font-family:"Baloo 2",system-ui,sans-serif;font-size:6vh;color:#fff;text-shadow:0 4px 20px #000,0 0 30px #f97316;opacity:0;pointer-events:none;white-space:nowrap;z-index:6}
.cjevt.on{animation:cjEvt 2.6s ease forwards}
@keyframes cjEvt{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}25%{transform:translate(-50%,-50%) scale(1)}75%{opacity:1}100%{opacity:0}}
.cjgo{position:absolute;inset:0;display:grid;place-items:center;font-family:"Baloo 2",system-ui,sans-serif;font-size:10vh;color:#fff;text-shadow:0 6px 30px #000;pointer-events:none;animation:cjGo 3s forwards;z-index:7}
@keyframes cjGo{0%,85%{opacity:1}100%{opacity:0}}
.cjdemo{display:flex;gap:22px}.cjdemo>div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:16px}
.cjdemo .cjd{width:100px;height:100px}.cjdemo .cjd svg{width:100%;height:100%}.cjdemo .ok{color:#86efac;font-weight:900}.cjdemo .bad{color:#fca5a5;font-weight:900}
.cjph{display:grid;gap:10px}
.cjb{aspect-ratio:1.2;border-radius:50%/40%;background:radial-gradient(ellipse at 50% 35%,#1c0f05 0 35%,#78350f 37% 70%,#92400e 72%);border:none;font-family:"Baloo 2",system-ui,sans-serif;font-size:26px;color:#fef3c7;touch-action:manipulation;user-select:none;-webkit-user-select:none;box-shadow:0 6px 0 #451a03}
.cjb.hit{animation:cjHit .18s}
@keyframes cjHit{50%{transform:scale(.88);background:radial-gradient(ellipse at 50% 35%,#fde047 0 35%,#78350f 37% 70%,#92400e 72%)}}
.play[data-g=pares]{background:radial-gradient(circle at 20% 10%,#14b8a655,transparent 40%),radial-gradient(circle at 85% 90%,#f472b655,transparent 40%),repeating-conic-gradient(from 0deg at 50% 50%,#ffffff05 0 10deg,transparent 10deg 20deg),#0b1f2a}
.prwrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative}
.prgrid{display:grid;gap:1.2vh;height:100%;max-width:100%}
.pc{perspective:900px;min-width:0;min-height:0;aspect-ratio:1}
.pc.gone{opacity:0;transition:opacity .6s .8s}
.twc2{width:1.1em;height:1.1em;vertical-align:-.2em}
.prroda{position:relative;height:100%;aspect-ratio:1;max-width:100%;border-radius:50%;background:radial-gradient(circle,#0b1f2a 0 30%,#122c36 31% 60%,#0b1f2a 61% 92%,transparent 93%);box-shadow:inset 0 0 0 6px #5eead455,0 0 60px #14b8a633}
.prroda>.pc{position:absolute;transform:translate(-50%,-50%)}
.prroda .eixo{position:absolute;left:50%;top:50%;width:8%;height:8%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#fde68a,#b45309);box-shadow:0 0 20px #fde68a88}
.prroda.rolling{animation:prRoll 3s cubic-bezier(.12,.55,.2,1)}
.prroda.rolling .pc .bk{filter:brightness(1.3)}
@keyframes prRoll{0%{transform:rotate(0)}100%{transform:rotate(1440deg)}}
@keyframes prSpin{0%{transform:none}50%{transform:rotate(540deg) scale(.6)}100%{transform:rotate(1080deg)}}
.pfe.pow{flex-direction:column;background:radial-gradient(circle,#c4b5fd,#7c3aed);color:#fff;font-size:1.6vh}.pfe.pow .tw{width:55%;height:55%}.pfe.pow b{font-size:1.5vh;letter-spacing:1px}
.pc .in{position:relative;width:100%;height:100%;transition:transform .5s cubic-bezier(.3,1.4,.5,1);transform-style:preserve-3d}
.pc.up .in{transform:rotateY(180deg)}
.pc .bk,.pc .fr{position:absolute;inset:0;border-radius:50%;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;overflow:hidden}
.pc .bk{background:repeating-linear-gradient(45deg,var(--bk1,#0f766e) 0 8px,var(--bk2,#115e59) 8px 16px);border:3px solid #ffffffaa;box-shadow:0 4px 12px #0006}
.pc .bk span{font-family:"Baloo 2",system-ui,sans-serif;font-size:2.2vh;color:#ccfbf1;background:#0008;border-radius:50%;width:52%;height:52%;display:grid;place-items:center}
.pc .fr{transform:rotateY(180deg);background:#fffbeb;color:#1f2937;border:3px solid #fde68a;flex-direction:column}
.pc.ok .fr{border-color:#22c55e;box-shadow:0 0 18px #22c55eaa;background:#f0fdf4}
.pc.bad .fr{border-color:#ef4444;animation:prNo .4s}
@keyframes prNo{25%{transform:rotateY(180deg) translateX(-6px)}75%{transform:rotateY(180deg) translateX(6px)}}
.pc.swp .in{animation:prSwp 1.2s ease-in-out 2}
@keyframes prSwp{0%,100%{transform:none}25%{transform:rotate(-14deg) scale(1.1)}75%{transform:rotate(14deg) scale(1.1)}}
.pfe{width:100%;height:100%;display:grid;place-items:center;font-size:6vh}.pfe .tw{width:66%;height:66%;object-fit:contain}
.pft{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3vh;padding:12%;text-align:center;font-size:1.8vh;line-height:1.1;width:100%;height:100%}
.pft b{font-weight:900;word-break:break-word}
.pcat{display:inline-flex;align-items:center;gap:3px;color:#fff;font-size:1.1vh;font-weight:800;border-radius:20px;padding:2px 7px}.pcat .twc{width:1.6vh;height:1.6vh}
.who1{position:absolute;right:3px;bottom:3px}.who1 .av{width:3vh;height:3vh;font-size:1.8vh}
.prcombo{color:var(--yel);font-weight:900;margin-left:8px;animation:pulse .5s ease-in-out infinite alternate}
.prbag{position:absolute;top:40%;left:50%;transform:translate(-50%,-50%);background:#7c3aed;color:#fff;font-family:"Baloo 2",system-ui,sans-serif;font-size:44px;padding:14px 30px;border-radius:20px;box-shadow:0 10px 40px #0008;animation:prBag 3s ease forwards;pointer-events:none;white-space:nowrap}
@keyframes prBag{0%{opacity:0;transform:translate(-50%,-50%) scale(.3) rotate(-10deg)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.1) rotate(3deg)}25%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0}}
.prdemo{display:flex;gap:16px;height:130px}.prdemo .pc{width:130px;height:130px}
.prph{position:relative;width:100%;aspect-ratio:1;margin:4px 0;border-radius:50%;background:radial-gradient(circle,#134e4a 0 30%,#0f3b3a 31% 60%,#0b2e2d 61% 92%,transparent 93%);box-shadow:inset 0 0 0 4px #5eead455}
.prph .eixo{position:absolute;left:50%;top:50%;width:8%;height:8%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#fde68a,#b45309)}
.prph.rolling{animation:prRoll 3s cubic-bezier(.12,.55,.2,1)}
.prph>.pcb{position:absolute;transform:translate(-50%,-50%);margin:0}
.pcb{aspect-ratio:1;min-height:0;min-width:0;padding:1px;font-size:13px;border-radius:50%;display:flex;align-items:center;justify-content:center;overflow:hidden;background:repeating-linear-gradient(45deg,var(--bk1,#0f766e) 0 6px,var(--bk2,#115e59) 6px 12px);color:#fff;text-shadow:0 1px 3px #000;font-weight:900}
.pcb.up{background:#fffbeb;color:#111;outline:3px solid var(--yel)}.pcb.ok{background:#dcfce7;color:#111;opacity:.75}
.pcb.swp{animation:prSwp 1s ease-in-out 2}.pcb.gone{visibility:hidden}.pcb.spin{animation:prSpin 1.2s}
#prPow{background:linear-gradient(135deg,#7c3aed,#c026d3);font-size:19px;min-height:60px}
.pcb .pe{font-size:min(6vw,26px)}.pcb .pt{font-size:min(2.2vw,9px);padding:0 2px;line-height:1.05;font-weight:800;word-break:break-word;border-bottom:3px solid var(--c)}
.pcb:disabled{opacity:1}
.play[data-g=movimento]{background:radial-gradient(circle at 50% 120%,#be185d88,transparent 60%),repeating-linear-gradient(0deg,#ffffff06 0 2px,transparent 2px 40px),repeating-linear-gradient(90deg,#ffffff06 0 2px,transparent 2px 40px),#1a0b24}
.mvico{width:min(22vh,200px);height:min(18vh,165px)}.mvico svg{width:100%;height:100%}
.mvico.go{width:min(26vh,240px);height:min(21vh,200px)}
.mvico.go.chacoalhar svg{animation:mvShake .18s linear infinite}.mvico.go.girar svg{animation:mvSpin 4s linear infinite}
.mvico.go.bandeja svg,.mvico.go.estatua svg{animation:mvBob 2.4s ease-in-out infinite}
@keyframes mvShake{0%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}100%{transform:rotate(-8deg)}}
@keyframes mvSpin{to{transform:rotate(360deg)}}@keyframes mvBob{50%{transform:translateY(-6px)}}
.mvalvo{font-family:"Baloo 2",system-ui,sans-serif;font-size:72px;color:var(--yel);line-height:1}
.mvgo{display:flex;align-items:center;justify-content:center;gap:40px;flex:1;min-height:0}
.mvarrow{display:flex;flex-direction:column;align-items:center;gap:6px}.mvarrow svg{width:min(26vh,230px);height:min(26vh,230px);transition:transform .25s cubic-bezier(.2,.9,.3,1.3)}.mvarrow b{font-size:40px;color:var(--yel);font-family:"Baloo 2",system-ui,sans-serif}
.mvcards{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}
.mvc{width:200px;border-radius:18px;background:#ffffff12;padding:12px;display:flex;flex-direction:column;align-items:center;gap:6px;border:3px solid #22c55e66;transition:border-color .2s,background .2s,opacity .3s}
.mvc .av{width:64px;height:64px;font-size:36px}.mvc .nm{font-weight:900;font-size:20px}
.mvc .bg{width:100%;height:12px;border-radius:6px;background:#ffffff1a;overflow:hidden}.mvc .bg i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#a3e635);transition:width .25s}
.mvc .row2{display:flex;justify-content:space-between;width:100%;font-size:16px;font-weight:800}.mvc .num{color:var(--yel)}
.mvc.warn{border-color:#f59e0b;background:#f59e0b22}.mvc.out{border-color:#ef4444;opacity:.45;filter:grayscale(.7)}
.mvph{display:flex;flex-direction:column;align-items:center;gap:8px}
.lvl{position:relative;width:min(62vw,240px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#1e293b,#0f172a);border:4px solid #ffffff33;overflow:hidden}
.lvl .ring{position:absolute;inset:36%;border:3px dashed #86efac;border-radius:50%}
.lvl .cross{position:absolute;inset:0;background:linear-gradient(#ffffff22,#ffffff22) center/2px 100% no-repeat,linear-gradient(#ffffff22,#ffffff22) center/100% 2px no-repeat}
.lvl .bub{position:absolute;left:38%;top:38%;width:24%;height:24%;border-radius:50%;background:#86efac;box-shadow:0 0 20px #86efac;transition:left .08s linear,top .08s linear}
.lvl .bub.no{background:#fbbf24;box-shadow:0 0 20px #fbbf24}.lvl .bub.out{background:#ef4444;box-shadow:0 0 20px #ef4444}
.mvbig{font-family:"Baloo 2",system-ui,sans-serif;font-size:54px;line-height:1;text-align:center}
#mvPerm{font-size:22px;min-height:70px}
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

/* ======================================================================
   MÃO FIRME — jogo de movimento com os sensores do celular
   ====================================================================== */
const MV_TIPOS = {
  bandeja:   {nome:'Bandeja',        txt:'Segure o celular DEITADO, reto como uma bandeja. Não deixe o copo cair!', resist:true},
  angulo:    {nome:'Ângulo certo',   txt:'Incline o celular até o ângulo da TV e segure firme.'},
  estatua:   {nome:'Estátua',        txt:'Fique PARADO como uma estátua. Qualquer tremida conta!', resist:true},
  girar:     {nome:'Gira devagar',   txt:'Deite o celular na mão e gire devagar, como um prato, sem parar.'},
  seta:      {nome:'Siga a seta',    txt:'Incline o celular para o lado que a seta mostrar.'},
  chacoalhar:{nome:'Chacoalha!',     txt:'Chacoalhe o celular o máximo que conseguir. Segure FIRME com a mão inteira!'}
};
const MV_TOL = {leve:1.5, normal:1, exigente:0.65};
const MV_TOLNOME = {leve:'Leve', normal:'Normal', exigente:'Exigente'};
const MV_DIRS = ['esq','dir','cima','baixo'];
const MV_ICO = {
  bandeja:'<svg viewBox="0 0 120 100"><rect x="14" y="66" width="92" height="10" rx="5" fill="#fde68a"/><path d="M48 30h24l-4 36H52z" fill="#7dd3fc" stroke="#fff" stroke-width="3"/><path d="M50 42h20" stroke="#fff" stroke-width="2"/><path d="M8 88h104" stroke="#fff6" stroke-width="3" stroke-dasharray="6 6"/></svg>',
  angulo:'<svg viewBox="0 0 120 100"><path d="M20 84h88" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="22" y="20" width="16" height="66" rx="4" fill="#a78bfa" transform="rotate(45 30 84)"/><path d="M70 84a40 40 0 0 0-11.7-28.3" stroke="#ffd23f" stroke-width="4" fill="none"/><text x="82" y="66" font-size="20" fill="#ffd23f" font-family="Arial" font-weight="900">45°</text></svg>',
  estatua:'<svg viewBox="0 0 120 100"><circle cx="60" cy="22" r="12" fill="#e5e7eb"/><path d="M42 92l6-42h24l6 42z" fill="#e5e7eb"/><path d="M48 52l-16 16M72 52l16 16" stroke="#e5e7eb" stroke-width="8" stroke-linecap="round"/><rect x="34" y="90" width="52" height="8" fill="#9ca3af"/></svg>',
  girar:'<svg viewBox="0 0 120 100"><ellipse cx="60" cy="56" rx="40" ry="16" fill="none" stroke="#fff" stroke-width="4"/><path d="M96 46l6 12-13 1" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><rect x="50" y="34" width="20" height="36" rx="4" fill="#34d399" transform="rotate(-20 60 52)"/></svg>',
  seta:'<svg viewBox="0 0 120 100"><path d="M60 10l34 36H72v44H48V46H26z" fill="#ffd23f"/></svg>',
  chacoalhar:'<svg viewBox="0 0 120 100"><rect x="46" y="18" width="28" height="56" rx="6" fill="#fb7185" transform="rotate(-12 60 46)"/><path d="M24 30q-8 16 0 32M14 24q-12 22 0 44M96 30q8 16 0 32M106 24q12 22 0 44" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'
};
const MV_ARROW = {esq:'rotate(-90deg)', dir:'rotate(90deg)', cima:'none', baixo:'rotate(180deg)'};
const MV_DIRNOME = {esq:'ESQUERDA', dir:'DIREITA', cima:'FRENTE', baixo:'TRÁS'};
const mvArrowAt = (setas, el) => { let d = setas[0].d; for (const s of setas) if (el >= s.at) d = s.d; return d; };

function tvMov(A){
  const {GM, sync, area, areaK, side, titleRow, av, chip, md, P, addPts, addRound, sfx, podiumHtml, isHost, host} = A;
  const MV = {phase:'lobby', rodadas:8, tol:'normal', tipo:'mix', seq:[], r:0, rid:'', cur:null, end:0, live:{}, ready:{}, pts:{}, res:null, round:0, msg:''};
  const placar = () => Object.entries(MV.pts).sort((a,b) => b[1] - a[1]);
  function mkCur(tipo, r){
    const f = Math.max(0.6, 1 - 0.05*r) * MV_TOL[MV.tol], dur = tipo === 'chacoalhar' ? 8 : Math.max(8, 15 - r);
    const c = {tipo, dur};
    if (tipo === 'bandeja') { c.tol = +(9*f).toFixed(1); c.grace = +(1.1*Math.min(1.4, f)).toFixed(2); }
    if (tipo === 'estatua') { c.tol = +(22*f).toFixed(1); c.grace = +(1.0*Math.min(1.4, f)).toFixed(2); }
    if (tipo === 'angulo') { c.alvo = pick([25, 30, 40, 45, 50, 60]); c.tol = +(8*f).toFixed(1); }
    if (tipo === 'girar') { c.alvo = pick([40, 60, 80]); c.tol = +Math.min(0.75, 0.45*f).toFixed(2); }
    if (tipo === 'seta') { c.tol = 14; const setas = []; let t = 0, last = ''; const passo = Math.max(1.1, 2.2 - 0.12*r);
      while (t < dur) { const d = pick(MV_DIRS.filter(x => x !== last)); setas.push({d, at:+t.toFixed(2)}); last = d; t += passo + Math.random()*0.5; } c.setas = setas; }
    if (tipo === 'chacoalhar') c.tol = 13;
    return c;
  }
  function mvRound(){
    const tipo = MV.seq[MV.r]; MV.cur = mkCur(tipo, MV.r); MV.rid = MV.round + '-' + MV.r + '-' + Date.now().toString(36);
    MV.live = {}; MV.res = null; MV.phase = 'prep'; MV.end = Date.now() + 5000; sfx('whoosh'); sync();
  }
  function mvGo(){ MV.phase = 'go'; MV.goAt = Date.now(); MV.end = MV.goAt + MV.cur.dur*1000; sfx('bell'); sync(); }
  function mvJudge(){
    const ps = P(), c = MV.cur, max = c.tipo === 'chacoalhar' ? Math.max(1, ...ps.map(n => (MV.live[n] || {}).n || 0)) : 0;
    const rows = ps.map(n => { const l = MV.live[n]; let p = l ? (c.tipo === 'chacoalhar' ? Math.round(100*(l.n || 0)/max) : Math.max(0, Math.min(100, l.p || 0))) : 0;
      return {n, p, out: !!(l && l.out), n2: l ? l.n || 0 : 0, sem: !l}; }).sort((a,b) => b.p - a.p);
    rows.forEach(r => MV.pts[r.n] = (MV.pts[r.n] || 0) + r.p);
    MV.res = rows; MV.phase = 'res'; MV.end = Date.now() + 6000; sfx(rows.some(r => r.p > 0) ? 'good' : 'bad'); sync();
  }
  function mvNext(){
    MV.r++;
    if (MV.r < MV.seq.length) return mvRound();
    MV.phase = 'fim'; MV.round++; Object.entries(MV.pts).forEach(([n,p]) => addPts('movimento', n, p)); addRound('movimento', Object.keys(MV.pts)); sync();
  }
  const liveCard = (n) => { const l = MV.live[n] || {}, c = MV.cur || {};
    const st = !l.t ? '<span class="mut">aguardando sensor…</span>' : l.out ? '❌ caiu!' : c.tipo === 'chacoalhar' ? `${l.n || 0} chacoalhadas` : l.ok ? '✅ firme' : '⚠️ fora';
    return {cls: l.out ? 'out' : l.t && !l.ok && c.tipo !== 'chacoalhar' ? 'warn' : '', st, p: c.tipo === 'chacoalhar' ? null : (l.p || 0)}; };
  function paintCard(n){
    const el = [...document.querySelectorAll('#gArea .mvc')].find(x => x.dataset.n === n); if (!el) return;
    const k = liveCard(n); el.className = 'mvc ' + k.cls; el.querySelector('.st').innerHTML = k.st;
    const bar = el.querySelector('.bg i'); if (bar) bar.style.width = (k.p == null ? Math.min(100, 4*((MV.live[n] || {}).n || 0)) : k.p) + '%';
    const num = el.querySelector('.num'); if (num) num.textContent = k.p == null ? ((MV.live[n] || {}).n || 0) : k.p;
  }
  GM.movimento = {
    pub: () => ({phase:MV.phase, rodadas:MV.rodadas, tol:MV.tol, tipo:MV.tipo, r:MV.r, n:MV.seq.length, rid:MV.rid, cur:MV.cur, left:secsLeft(MV.end),
      ready:Object.keys(MV.ready).filter(n => MV.ready[n]), res:MV.res, pts:MV.pts, msg:MV.msg, round:MV.round}),
    act(a, v, n){
      if (a === 'ready') { const b = !!v; if (MV.ready[n] !== b) { MV.ready[n] = b; if (MV.phase === 'lobby' || MV.phase === 'fim') sync(); } return; }
      if (a === 's') { if (MV.phase !== 'go' || !v || v.rid !== MV.rid) return;
        MV.live[n] = {p: +v.p || 0, ok: !!v.ok, out: !!v.out, n: +v.n || 0, t: Date.now()}; paintCard(n); return; }
      if (MV.phase !== 'lobby' && MV.phase !== 'fim') return;
      if (!isHost(n)) return;
      if (a === 'rodadas') { if (![5,8,10].includes(+v)) return; MV.rodadas = +v; }
      else if (a === 'tol') { if (!MV_TOL[v]) return; MV.tol = v; }
      else if (a === 'tipo') { if (v !== 'mix' && !MV_TIPOS[v]) return; MV.tipo = v; }
      else if (a === 'start') {
        const ps = P(); if (!ps.length) { MV.msg = 'Conectem os celulares.'; sync(); return; }
        const tipos = Object.keys(MV_TIPOS), seq = [];
        if (MV.tipo === 'mix') { let bag = []; for (let i = 0; i < MV.rodadas; i++) { if (!bag.length) bag = shuffle(tipos); seq.push(bag.pop()); } }
        else for (let i = 0; i < MV.rodadas; i++) seq.push(MV.tipo);
        Object.assign(MV, {seq, r:0, pts:{}, msg:''}); ps.forEach(x => MV.pts[x] = 0); mvRound(); return;
      } else return;
      sync();
    },
    tick(now){
      if (MV.phase === 'prep' && now > MV.end) mvGo();
      else if (MV.phase === 'go') {
        if (MV.cur.tipo === 'seta') { const d = mvArrowAt(MV.cur.setas, (now - MV.goAt)/1000), el = document.getElementById('mvArrow');
          if (el && el.dataset.d !== d) { el.dataset.d = d; el.style.transform = MV_ARROW[d]; const t = document.getElementById('mvDir'); if (t) t.textContent = MV_DIRNOME[d]; sfx('click'); } }
        if (now > MV.end + 800) mvJudge();
      }
      else if (MV.phase === 'res' && now > MV.end) mvNext();
    },
    leave(){ if (MV.phase !== 'lobby' && MV.phase !== 'fim') MV.phase = 'lobby'; },
    render(){
      side(`<h2>Placar</h2><ul class="q">${placar().map(([n,p]) => `<li>${av(n)}<div><div class="t">${esc(n)}</div></div><span class="pts">${p}</span></li>`).join('') || '<li class="mut">—</li>'}</ul>`);
      if (MV.phase === 'lobby') {
        const ps = P();
        return area(`${titleRow('Mão Firme')}<div class="center" style="flex-direction:column;gap:20px;text-align:center">
          <p class="hint">Use o celular como controle: segure reto, incline, fique parado, gire e chacoalhe.<br>Quanto mais preciso e firme, mais pontos. A cada rodada o tempo e a tolerância apertam.</p>
          <div class="qgp">${ps.map(n => `<div class="pp ${MV.ready[n] ? 'v' : ''}">${av(n)}${esc(n)}<small class="mut" style="font-size:16px">${MV.ready[n] ? 'sensores ok' : 'ative os sensores'}</small></div>`).join('')}</div>
          <div class="bigname" style="font-size:26px">${MV.rodadas} rodadas · tolerância ${MV_TOLNOME[MV.tol]} · ${MV.tipo === 'mix' ? 'desafios misturados' : MV_TIPOS[MV.tipo].nome}</div>
          <p class="hint" style="font-size:18px">Anfitrião: <b style="color:#fff">${esc(host() || '—')}</b> · a partida começa pelo celular · segurem o celular com firmeza!</p>
          <p class="hint" style="color:var(--yel)">${esc(MV.msg)}</p></div>`);
      }
      if (MV.phase === 'fim') return areaK('mv-fim-' + MV.round, podiumHtml('Mão Firme', placar().filter(x => x[1] > 0)));
      const c = MV.cur, T = MV_TIPOS[c.tipo];
      const alvo = c.tipo === 'angulo' ? `<div class="mvalvo">${c.alvo}°</div>` : c.tipo === 'girar' ? `<div class="mvalvo" style="font-size:44px">ritmo ${c.alvo < 50 ? 'lento' : c.alvo < 70 ? 'médio' : 'rápido'}</div>` : '';
      if (MV.phase === 'prep') return areaK('mv-prep-' + MV.rid, `<div class="center" style="flex-direction:column;gap:16px;text-align:center">
          <div class="hint">Rodada ${MV.r + 1} de ${MV.seq.length}</div><div class="mvico">${MV_ICO[c.tipo]}</div>
          <div class="big" style="font-size:min(11vh,90px)">${T.nome}</div><p class="hint" style="font-size:26px;max-width:900px">${T.txt}</p>${alvo}
          <div class="big" data-end="${MV.end}">${secsLeft(MV.end)}</div></div>`);
      if (MV.phase === 'res') return area(`${titleRow('Resultado: ' + T.nome)}<div class="center"><div class="rfres">${MV.res.map((r,i) => `<div class="rw">${r.p > 0 ? md(i) : '<span></span>'}${av(r.n)}<span>${esc(r.n)}</span><span class="ms ${r.out ? 'bad' : 'ok'}">${r.sem ? 'sem sensor' : c.tipo === 'chacoalhar' ? r.n2 + ' chacoalhadas' : r.out ? 'caiu' : r.p + '% de precisão'}</span><b style="color:var(--yel)">+${r.p}</b></div>`).join('')}</div></div>`);
      // rodada valendo
      const center = c.tipo === 'seta' ? `<div class="mvarrow"><svg id="mvArrow" data-d="" viewBox="0 0 100 100" style="transform:${MV_ARROW[c.setas[0].d]}"><path d="M50 6l38 40H64v48H36V46H12z" fill="#ffd23f"/></svg><b id="mvDir">${MV_DIRNOME[c.setas[0].d]}</b></div>`
        : `<div class="mvico go ${c.tipo}">${MV_ICO[c.tipo]}</div>${alvo}`;
      areaK('mv-go-' + MV.rid, `<div class="gtitle"><h2>${T.nome}</h2><span class="tmr" data-end="${MV.end}">${secsLeft(MV.end)}</span></div>
        <div class="mvgo">${center}</div>
        <div class="mvcards">${P().map(n => { const k = liveCard(n); return `<div class="mvc ${k.cls}" data-n="${esc(n)}">${av(n)}<div class="nm">${esc(n)}</div><div class="bg"><i style="width:0%"></i></div><div class="row2"><span class="st">${k.st}</span><b class="num">0</b></div></div>`; }).join('')}</div>`);
      P().forEach(paintCard);
    }
  };
}

function phoneMov(A){
  const {VIEWS, txIn, chip, tmr, waitP} = A;
  const $ = s => document.querySelector(s);
  const host = () => A.st().livre !== false || A.st().host === A.me();
  const cfg = (label, a, list, cur, isH) => `<p class="msg">${label}</p><div class="row">${list.map(([v,t]) => `<button class="sec ${String(cur) === String(v) ? 'sel' : ''}" ${isH ? `data-a="${a}" data-v="${esc(v)}"` : 'disabled'} style="flex:1 1 28%">${t}</button>`).join('')}</div>`;

  /* ---- sensores ---- */
  const SN = {on:false, b:0, g:0, a:null, last:0, lastM:0, rr:null, acc:null, accG:null, perm:false, prevA:null, prevAT:0, spin:0, prevO:null, oRate:0};
  const needPerm = () => typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';
  function snStart(){
    if (SN.on) return; SN.on = true;
    window.addEventListener('deviceorientation', e => {
      if (e.beta == null && e.gamma == null) return;
      const now = performance.now();
      if (SN.prevO) { const dt = (now - SN.prevO.t)/1000; if (dt > 0.01) { const dd = Math.hypot((e.beta||0) - SN.prevO.b, (e.gamma||0) - SN.prevO.g); SN.oRate = SN.oRate*0.6 + 0.4*dd/dt; } }
      SN.prevO = {b:e.beta||0, g:e.gamma||0, t:now};
      if (e.alpha != null) { if (SN.prevA != null) { const dt = (now - SN.prevAT)/1000; let da = e.alpha - SN.prevA; if (da > 180) da -= 360; if (da < -180) da += 360; if (dt > 0.01) SN.spin = SN.spin*0.7 + 0.3*Math.abs(da/dt); } SN.prevA = e.alpha; SN.prevAT = now; }
      SN.b = e.beta || 0; SN.g = e.gamma || 0; SN.a = e.alpha; SN.last = Date.now();
    });
    window.addEventListener('devicemotion', e => { SN.rr = e.rotationRate; SN.acc = e.acceleration; SN.accG = e.accelerationIncludingGravity; SN.lastM = Date.now(); });
  }
  async function snAsk(){
    try {
      if (needPerm()) {
        const r = await DeviceOrientationEvent.requestPermission();
        if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') { try { await DeviceMotionEvent.requestPermission(); } catch(e){} }
        if (r !== 'granted') return false;
      }
      SN.perm = true; snStart(); return true;
    } catch(e) { return false; }
  }
  const snOk = () => Date.now() - SN.last < 1500 || Date.now() - SN.lastM < 1500;
  const rad = Math.PI/180;
  // inclinação em relação ao celular deitado (0° = reto, 90° = em pé)
  function tilt(){
    if (Date.now() - SN.last < 1500) return Math.acos(Math.max(-1, Math.min(1, Math.cos(SN.b*rad) * Math.cos(SN.g*rad)))) / rad;
    const g = SN.accG; if (g && g.z != null) { const m = Math.hypot(g.x||0, g.y||0, g.z||0) || 1; return Math.acos(Math.min(1, Math.abs(g.z)/m)) / rad; }
    return 0;
  }
  const rate = () => { const r = SN.rr; return r && (r.alpha != null || r.beta != null) && Date.now() - SN.lastM < 500 ? Math.hypot(r.alpha||0, r.beta||0, r.gamma||0) : SN.oRate; };
  const spin = () => { const r = SN.rr; return r && r.alpha != null && Date.now() - SN.lastM < 500 ? Math.abs(r.alpha) : SN.spin; };
  function shakeMag(){
    if (SN.acc && SN.acc.x != null) return Math.hypot(SN.acc.x||0, SN.acc.y||0, SN.acc.z||0);
    if (SN.accG && SN.accG.x != null) return Math.abs(Math.hypot(SN.accG.x||0, SN.accG.y||0, SN.accG.z||0) - 9.81);
    return 0;
  }
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch(e){} };

  /* ---- motor da rodada (roda no celular e manda um resumo para a TV) ---- */
  let EN = null, LB = null, readySent = null;
  function enStop(){ if (EN) { clearInterval(EN.iv); EN = null; } }
  function enStart(g){
    enStop();
    const c = g.cur, countFrom = {angulo:1.5, estatua:0.6, girar:1.2}[c.tipo] || 0;
    EN = {rid:g.rid, c, t0:Date.now(), countFrom, total:Math.max(1, (c.dur - countFrom)/0.05), samples:0, inS:0, out:false, outSince:0, n:0, lastPeak:0, lastSend:0, wasOk:true, lastVib:0, dirAt:0, dir:null, done:false};
    EN.iv = setInterval(enTick, 50);
  }
  function enTick(){
    const e = EN; if (!e) return;
    if (A.st().mode !== 'movimento' || !A.st().g || A.st().g.rid !== e.rid) { enStop(); return; }
    const c = e.c, now = Date.now(), el = (now - e.t0)/1000;
    if (el > c.dur) { if (!e.done) { e.done = true; send(true); } return; }
    let ok = true, count = el >= e.countFrom, val = 0;
    if (c.tipo === 'bandeja') { val = tilt(); ok = val <= c.tol; }
    else if (c.tipo === 'angulo') { val = tilt(); ok = Math.abs(val - c.alvo) <= c.tol; }
    else if (c.tipo === 'estatua') { val = rate(); ok = val <= c.tol; }
    else if (c.tipo === 'girar') { val = spin(); ok = val >= c.alvo*(1 - c.tol) && val <= c.alvo*(1 + c.tol); }
    else if (c.tipo === 'seta') {
      const d = mvArrowAt(c.setas, el); if (d !== e.dir) { e.dir = d; e.dirAt = el; vib(30); }
      const T = c.tol; ok = (d === 'esq' && SN.g < -T) || (d === 'dir' && SN.g > T) || (d === 'cima' && SN.b < -T) || (d === 'baixo' && SN.b > T);
      if (el - e.dirAt < 0.7) count = false;
    }
    else if (c.tipo === 'chacoalhar') { const m = shakeMag(); if (m > c.tol && now - e.lastPeak > 140) { e.n++; e.lastPeak = now; } }
    if (!snOk()) { ok = false; }
    const resist = MV_TIPOS[c.tipo].resist;
    if (!e.out && count) {
      if (resist && !ok) { if (!e.outSince) e.outSince = now; if (now - e.outSince > c.grace*1000) { e.out = true; vib([80, 60, 160]); } }
      else e.outSince = 0;
      if (!e.out) { e.samples++; if (ok) e.inS++; }
    }
    if (count && ok !== e.wasOk) { if (!ok && now - e.lastVib > 400 && c.tipo !== 'chacoalhar') { vib(40); e.lastVib = now; } e.wasOk = ok; }
    e.ok = ok; e.val = val;
    paint(el);
    if (now - e.lastSend > 250) send(false);
  }
  const pts = () => { const e = EN, c = e.c; if (c.tipo === 'chacoalhar') return e.n;
    return Math.round(100 * (MV_TIPOS[c.tipo].resist ? e.inS / e.total : e.inS / Math.max(1, e.samples))); };
  function send(fin){ const e = EN; if (!e) return; e.lastSend = Date.now(); txIn('s', {rid:e.rid, p:Math.min(100, pts()), ok:!!e.ok, out:e.out, n:e.n, fin:!!fin}); }
  function bubble(x, y, ok, out){
    const b = $('#mvBub'); if (!b) return;
    const k = v => Math.max(-38, Math.min(38, v/40*38));   // 40° de inclinação = bolinha na borda
    b.style.left = (38 + k(x)) + '%'; b.style.top = (38 + k(y)) + '%';
    b.className = 'bub ' + (out ? 'out' : ok ? 'ok' : 'no');
  }
  function paint(el){
    const e = EN, c = e.c, big = $('#mvBig'), sub = $('#mvSub'); if (!big) return;
    const left = Math.max(0, Math.ceil(c.dur - el));
    if (e.out) { big.textContent = 'Caiu! 😵'; sub.textContent = 'Espere a próxima rodada.'; bubble(0, 0, false, true); return; }
    if (c.tipo === 'chacoalhar') { big.textContent = e.n; sub.textContent = `chacoalhadas · ${left}s`; bubble((Math.random()-0.5)*40*(shakeMag() > 4), (Math.random()-0.5)*40*(shakeMag() > 4), true); return; }
    if (c.tipo === 'seta') { big.innerHTML = `<span class="parr" style="display:inline-block;transform:${MV_ARROW[e.dir]}">⬆</span>`; sub.textContent = e.ok ? 'Isso!' : 'Incline para ' + MV_DIRNOME[e.dir].toLowerCase(); }
    else if (c.tipo === 'angulo') { big.textContent = Math.round(e.val) + '°'; sub.textContent = `alvo ${c.alvo}° · ${e.ok ? 'segura aí!' : e.val < c.alvo ? 'incline mais' : 'volte um pouco'}`; }
    else if (c.tipo === 'girar') { big.textContent = Math.round(e.val) + '°/s'; sub.textContent = e.ok ? 'ritmo certo!' : e.val < c.alvo ? 'gire mais rápido' : 'mais devagar'; }
    else if (c.tipo === 'estatua') { big.textContent = e.ok ? 'Parado!' : 'Mexeu!'; sub.textContent = `${pts()}% · ${left}s`; }
    else { big.textContent = e.ok ? 'Reto!' : 'Tortinho!'; sub.textContent = `${Math.round(e.val)}° de inclinação · ${left}s`; }
    bubble(SN.g, SN.b, e.ok);
  }
  /* ---- teste dos sensores na sala de espera ---- */
  function lobbyLoop(){
    clearInterval(LB);
    LB = setInterval(() => {
      const g = A.st().g; if (A.st().mode !== 'movimento' || !g || (g.phase !== 'lobby' && g.phase !== 'fim' && g.phase !== 'prep')) { clearInterval(LB); LB = null; return; }
      const ok = snOk(), s = $('#mvSt'), pb = $('#mvPerm'); if (pb && ok && !pb.disabled) pb.remove();
      if (s) s.innerHTML = ok ? '✅ Sensores funcionando. Incline o celular para testar.' : $('#mvPerm') ? 'Toque em "Ativar sensores".' : '⏳ Procurando os sensores do celular…';
      bubble(SN.g, SN.b, tilt() < 8);
      const v = ok ? 1 : 0; if (readySent !== v || Math.random() < 0.02) { readySent = v; txIn('ready', !!ok); }
    }, 120);
  }
  const lvl = () => `<div class="lvl"><i class="ring"></i><i class="cross"></i><b class="bub" id="mvBub"></b></div>`;

  VIEWS.movimento = (g, p, me) => {
    snStart();   // no Android os sensores já funcionam direto; no iPhone só depois do toque em "Ativar sensores"
    const H = host();
    const permBtn = needPerm() && !SN.perm && !snOk() ? '<button id="mvPerm">📱 Ativar sensores</button>' : '';
    const bindLobby = () => { const b = $('#mvPerm'); if (b) b.onclick = async () => { const ok = await snAsk(); b.textContent = ok ? '✅ Sensores ativados' : '⚠ Permissão negada. Recarregue a página e permita.'; if (ok) b.disabled = true; }; lobbyLoop(); };
    if (g.phase === 'lobby' || g.phase === 'fim') return {key:'mvl-' + g.phase + g.round + H + g.rodadas + g.tol + g.tipo, html:`${g.phase === 'fim' ? '<h2>Fim de jogo!</h2>' : ''}
      ${permBtn}<div class="mvph">${lvl()}<p class="msg" id="mvSt" style="text-align:center"></p></div>
      <p class="msg">💡 Trave a rotação da tela do celular e segure com a mão inteira.</p>
      ${cfg('Rodadas:', 'rodadas', [[5,'5'],[8,'8'],[10,'10']], g.rodadas, H)}
      ${cfg('Tolerância (tremidas):', 'tol', [['leve','Leve'],['normal','Normal'],['exigente','Exigente']], g.tol, H)}
      ${cfg('Desafios:', 'tipo', [['mix','Misturados'], ...Object.entries(MV_TIPOS).map(([k,t]) => [k, t.nome])], g.tipo, H)}
      ${H ? `<button data-a="start">▶ ${g.phase === 'fim' ? 'Jogar de novo' : 'Começar'}</button>` : waitP(`Aguardando o anfitrião <b>${esc(A.st().host || '')}</b> começar.`)}
      ${g.msg ? `<p class="msg" style="color:var(--yel)">${esc(g.msg)}</p>` : ''}`, bind: bindLobby};
    const c = g.cur, T = MV_TIPOS[c.tipo];
    if (g.phase === 'prep') return {key:'mvp-' + g.rid, html:`${permBtn}<div class="pbig" style="font-size:30px">${T.nome}</div><p class="msg" style="text-align:center;font-size:17px">${T.txt}</p>
      ${c.tipo === 'angulo' ? `<div class="pbig">Alvo: ${c.alvo}°</div>` : ''}<div class="mvph">${lvl()}<p class="msg" id="mvSt" style="text-align:center"></p></div>${tmr(g.left)}`, bind: bindLobby};
    if (g.phase === 'go') return {key:'mvg-' + g.rid, html:`<div class="pbig" style="font-size:24px">${T.nome}</div><div class="mvph">${lvl()}<div class="mvbig" id="mvBig">…</div><p class="msg" id="mvSub" style="text-align:center"></p></div>`,
      bind(){ if (!EN || EN.rid !== g.rid) enStart(g); }};
    if (g.phase === 'res') { const r = (g.res || []).find(x => x.n === me), i = (g.res || []).findIndex(x => x.n === me);
      return {key:'mvr-' + g.rid, html:`<div class="pbig">${!r ? '—' : r.sem ? 'Sem sinal do sensor' : `+${r.p} pontos`}</div>${r && !r.sem ? waitP(`${i + 1}º nesta rodada${r.out ? ' (caiu!)' : ''}`) : ''}<p class="msg" style="text-align:center">Total: <b>${(g.pts || {})[me] || 0}</b></p>`}; }
    return {html: waitP('Aguarde…')};
  };
}

/* ======================================================================
   MEMÓRIA MALUCA — jogo da memória por turnos, com temas misturados
   ====================================================================== */
// emojis coloridos na TV: Twemoji (CC-BY 4.0, Twitter/X e colaboradores), carregados do jsDelivr
const twUrl = e => 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/' + [...e].map(c => c.codePointAt(0).toString(16)).filter(x => x !== 'fe0f').join('-') + '.svg';
const twImg = (e, cls) => `<img class="${cls || 'tw'}" src="${twUrl(e)}" alt="${e}" onerror="this.replaceWith(document.createTextNode(this.alt))">`;
const PR_CAT = {
  filme:['Filme','🎬','#e11d48'], serie:['Série','📺','#7c3aed'], personagem:['Personagem','🎭','#ea580c'], desenho:['Desenho','🖍','#0891b2'],
  novela:['Novela','🌹','#be123c'], musica:['Música','🎵','#16a34a'], comida:['Comida','🍴','#ca8a04'], animal:['Animal','🐾','#65a30d'],
  lugar:['Lugar','📍','#2563eb'], objeto:['Objeto','📦','#9333ea'], esporte:['Esporte','⚽','#059669'], frase:['Frase','💬','#db2777']
};
const PR_GRID = {8:[6,3], 10:[7,3], 12:[7,4], 15:[8,4]};
const PR_MODOS = {figuras:'Figuras', combina:'Combina', bagunca:'Bagunça total'};
const prTemas = D => Object.assign({misturado:{nome:'Misturado', ico:'🌀', cor:['#0f766e','#115e59'], figuras:(D.pares || {}).figuras || [], duplas:(D.pares || {}).duplas || []}}, (D.pares || {}).temas || {});

// distribui as cartas em anéis (roda): devolve [{x,y}] em % e o tamanho da carta em %
function prRoda(n){
  const W = n <= 12 ? [1] : n <= 23 ? [1, .55] : [1, .66, .32];
  const sum = W.reduce((a,b) => a+b, 0); let left = n; const counts = W.map((w, k) => { const c = k === W.length - 1 ? left : Math.round(n*w/sum); left -= c; return c; });
  const R0 = 41, size = Math.min(17, 2*Math.PI*R0/counts[0]*0.8), pos = [];
  counts.forEach((c, k) => { const r = R0*W[k], off = k % 2 ? Math.PI/c : 0;
    for (let j = 0; j < c; j++) { const a = -Math.PI/2 + off + 2*Math.PI*j/c; pos.push({x: 50 + r*Math.cos(a), y: 50 + r*Math.sin(a)}); } });
  return {pos, size};
}
function tvPares(A){
  const {GM, sync, area, areaK, side, titleRow, av, chip, P, addPts, addRound, sfx, podiumHtml, isHost, host, D2} = A;
  const DP = D2.pares || {figuras:['🐶','🐱','🍕','⚽','🚀','🎸','🌈','👑'], combos:[], itens:[]};
  const TEMAS = prTemas(D2);
  const PR = {phase:'lobby', tema:'misturado', modo:'bagunca', pares:12, cards:[], open:[], match:{}, order:[], t:0, pts:{}, end:0, closeAt:0, misses:0, swapN:0, swap:null, swapAt:0, combo:0, round:0, msg:'', last:null, poder:{}, spinAt:0};
  const TURN = 25;
  const cur = () => PR.order.length ? PR.order[PR.t % PR.order.length] : null;
  function deal(){
    const n = PR.pares, cards = [];
    const TM = TEMAS[PR.tema] || TEMAS.misturado;
    const fig = () => shuffle(TM.figuras.length ? TM.figuras : DP.figuras), cmb = () => shuffle(TM.duplas || []);
    let nFig = PR.modo === 'figuras' ? n : PR.modo === 'combina' ? 0 : Math.ceil(n/2), nCmb = n - nFig;
    // escolhe duplas sem repetir figura (senão o par ficaria ambíguo)
    const vistos = new Set(), duplas = cmb().filter(([a, b]) => { if (a === b || vistos.has(a) || vistos.has(b)) return false; vistos.add(a); vistos.add(b); return true; });
    if (nCmb > duplas.length) { nCmb = duplas.length; nFig = n - nCmb; }
    // figuras iguais não podem repetir as que já estão nas duplas
    const usadas = new Set(duplas.slice(0, nCmb).flat());
    const figs = [...new Set(fig())].filter(e => !usadas.has(e));
    if (figs.length < nFig) DP.figuras.filter(e => !usadas.has(e) && !figs.includes(e)).forEach(e => figs.push(e));
    figs.slice(0, nFig).forEach((e, k) => { cards.push({pair:'f'+k, e}); cards.push({pair:'f'+k, e}); });
    duplas.slice(0, nCmb).forEach(([a, b], k) => { cards.push({pair:'c'+k, e:a}); cards.push({pair:'c'+k, e:b}); });
    cards.push({pair:'poder', poder:true});
    return shuffle(cards);
  }
  const restantes = () => PR.cards.filter((c, i) => !c.poder && !(i in PR.match)).length;
  function usarPoder(n){
    const down = PR.cards.map((_, i) => i).filter(i => !(i in PR.match) && !PR.open.includes(i));
    const vals = shuffle(down.map(i => PR.cards[i])); down.forEach((i, k) => PR.cards[i] = vals[k]);
    PR.poder[n]--; PR.swapN++; PR.swap = null; PR.spinAt = Date.now(); PR.spinBy = n; sfx('whirl');
    // catraca da roleta: cliques que aceleram e depois vão freando
    let t = 0; for (let k = 0; k < 34; k++) { const x = k/33, gap = 40 + 230*Math.pow(Math.abs(x - 0.25)/0.75, 2)*(x > 0.25 ? 1 : 0.4); t += gap; setTimeout(() => sfx('click'), t); }
    setTimeout(() => sfx('bell'), t + 120);
  }
  function nextTurn(){
    PR.open = []; PR.combo = 0;
    const ps = P(); let guard = 0;
    do { PR.t++; guard++; } while (guard <= PR.order.length && !ps.includes(cur()));
    PR.end = Date.now() + TURN*1000;
  }
  function bagunca(){
    const down = PR.cards.map((_, i) => i).filter(i => !(i in PR.match));
    if (down.length < 3) return;   // (bagunça automática do modo Bagunça total)
    const [a, b] = shuffle(down);
    [PR.cards[a], PR.cards[b]] = [PR.cards[b], PR.cards[a]];
    PR.swapN++; PR.swap = [a, b]; PR.swapAt = Date.now(); sfx('whirl');
  }
  function fim(){
    PR.phase = 'fim'; PR.round++;
    Object.entries(PR.pts).forEach(([n,p]) => addPts('pares', n, p)); addRound('pares', PR.order); sync();
  }
  const faceHtml = c => c.poder ? `<div class="pfe pow">${twImg('🌀')}<b>PODER</b></div>` : c.e ? `<div class="pfe">${twImg(c.e)}</div>`
    : `<div class="pft"><span class="pcat" style="background:${PR_CAT[c.c] ? PR_CAT[c.c][2] : '#555'}">${twImg(PR_CAT[c.c] ? PR_CAT[c.c][1] : '❓', 'twc')}${PR_CAT[c.c] ? PR_CAT[c.c][0] : ''}</span><b style="font-size:${c.t.length > 18 ? 0.72 : c.t.length > 11 ? 0.88 : 1.05}em">${esc(c.t)}</b></div>`;
  function paint(){
    const g = document.getElementById('prGrid'); if (!g) return;
    g.querySelectorAll('.pc').forEach(el => {
      const i = +el.dataset.i, m = PR.match[i];
      el.classList.toggle('up', PR.open.includes(i) || m != null);
      el.classList.toggle('gone', !!(PR.cards[i].poder && m != null));
      el.classList.toggle('ok', m != null);
      el.classList.toggle('bad', PR.open.length === 2 && PR.open.includes(i) && PR.closeAt > 0);
      const who = el.querySelector('.who1'); if (who) who.innerHTML = m != null ? av(m) : '';
    });
    const ttl = document.getElementById('prTurn'); if (ttl && PR.phase === 'play') ttl.innerHTML = `${av(cur())}Vez de ${esc(cur())}${PR.poder[cur()] ? ` <span class="prcombo">🌀×${PR.poder[cur()]}</span>` : ''}${PR.combo > 1 ? ` <span class="prcombo">combo x${PR.combo}!</span>` : ''}`;
  }
  GM.pares = {
    pub(){
      const [cols, rows] = PR_GRID[PR.pares];
      const TM = TEMAS[PR.tema] || TEMAS.misturado;
      return {phase:PR.phase, tema:PR.tema, temas:Object.entries(TEMAS).map(([k, t]) => [k, t.ico + ' ' + t.nome]), cor:TM.cor, modo:PR.modo, pares:PR.pares, cols, rows, cur:cur(), left:secsLeft(PR.end), pts:PR.pts, msg:PR.msg, round:PR.round, swapN:PR.swapN, poder:PR.poder, spin: Date.now() - PR.spinAt < 3500 ? PR.spinBy : null,
        swap: PR.swap && Date.now() - PR.swapAt < 4000 ? PR.swap : null, combo:PR.combo,
        cards: PR.phase === 'play' ? PR.cards.map((c, i) => { const m = PR.match[i], up = PR.open.includes(i);
          return m != null || up ? {s: m != null ? (c.poder ? 3 : 2) : 1, by: m, f: c.poder ? {e:'🌀'} : c.e ? {e:c.e} : {t:c.t, c:c.c}} : {s:0}; }) : []};
    },
    act(a, v, n){
      if (PR.phase === 'lobby' || PR.phase === 'fim') {
        if (!isHost(n)) return;
        if (a === 'modo') { if (!PR_MODOS[v]) return; PR.modo = v; }
        else if (a === 'tema') { if (!TEMAS[v]) return; PR.tema = v; }
        else if (a === 'pares') { if (!PR_GRID[+v]) return; PR.pares = +v; }
        else if (a === 'start') {
          const ps = P(); if (!ps.length) { PR.msg = 'Conectem os celulares.'; sync(); return; }
          Object.assign(PR, {cards:deal(), open:[], match:{}, order:shuffle(ps), t:0, pts:{}, misses:0, swapN:0, swap:null, combo:0, closeAt:0, msg:'', phase:'play', end:Date.now() + TURN*1000, poder:{}, spinAt:0});
          ps.forEach(x => PR.pts[x] = 0); sfx('bell'); sync(); return;
        } else return;
        sync(); return;
      }
      if (PR.phase !== 'play' || n !== cur() || PR.closeAt) return;
      if (a === 'poder') { if ((PR.poder[n] || 0) > 0 && PR.open.length === 0 && restantes() > 2) { usarPoder(n); PR.end = Date.now() + TURN*1000; sync(); } return; }
      if (a !== 'flip') return;
      const i = +v; if (!(i >= 0 && i < PR.cards.length) || i in PR.match || PR.open.includes(i)) return;
      if (PR.cards[i].poder) {   // achou o poder: guarda e continua jogando
        PR.match[i] = n; PR.poder[n] = (PR.poder[n] || 0) + 1; sfx('treasure'); PR.end = Date.now() + TURN*1000; sync(); return;
      }
      PR.open.push(i); sfx('place');
      if (PR.open.length === 2) {
        const [x, y] = PR.open;
        if (PR.cards[x].pair === PR.cards[y].pair) {
          PR.match[x] = PR.match[y] = n; PR.combo++;
          const ganho = 10 + (PR.combo > 1 ? 5*(PR.combo - 1) : 0); PR.pts[n] = (PR.pts[n] || 0) + ganho; PR.last = {n, ganho};
          PR.open = []; PR.end = Date.now() + TURN*1000; sfx(PR.combo > 1 ? 'fanfare' : 'good');
          if (restantes() === 0) { setTimeout(fim, 1200); sync(); return; }
        } else { PR.closeAt = Date.now() + 1900; sfx('bad'); }
      }
      sync();
    },
    tick(now){
      if (PR.phase !== 'play') return;
      if (PR.closeAt && now > PR.closeAt) {
        PR.closeAt = 0; PR.misses++; nextTurn();
        if (PR.modo === 'bagunca' && PR.misses % 3 === 0) bagunca();
        sync(); return;
      }
      if (!PR.closeAt && (now > PR.end || !P().includes(cur()))) { sfx('wah'); nextTurn(); sync(); }
    },
    leave(){ if (PR.phase === 'play') PR.phase = 'lobby'; },
    render(){
      side(`<h2>Pares</h2><ul class="q">${Object.entries(PR.pts).sort((a,b) => b[1] - a[1]).map(([n,p]) => `<li>${av(n)}<div><div class="t">${esc(n)}</div></div><span class="pts">${p}</span></li>`).join('') || '<li class="mut">—</li>'}</ul>`);
      const TMv = TEMAS[PR.tema] || TEMAS.misturado, corv = `--bk1:${TMv.cor[0]};--bk2:${TMv.cor[1]}`;
      if (PR.phase === 'lobby') return area(`${titleRow('Memória Maluca')}<div class="center" style="flex-direction:column;gap:20px;text-align:center;${corv}">
          <div class="prdemo">${shuffle(TMv.figuras).slice(0, 3).map(e => `<div class="pc up"><div class="in"><div class="bk"></div><div class="fr"><div class="pfe">${twImg(e)}</div></div></div></div>`).join('')}<div class="pc"><div class="in"><div class="bk"></div><div class="fr"></div></div></div></div>
          <p class="hint">Jogo da memória por turnos: na sua vez, escolha 2 cartas pelo celular. Achou o par? Ganha pontos e joga de novo (pares seguidos valem bônus).<br>
          <b style="color:#fff">Figuras</b>: emojis iguais · <b style="color:#fff">Combina</b>: figuras diferentes que formam dupla (🐝 + 🍯) · <b style="color:#fff">Bagunça total</b>: tudo misturado e as cartas trocam de lugar!<br>🌀 Tem uma carta de <b style="color:#fff">PODER</b> escondida na roda: quem achar guarda e pode usar na sua vez para girar a roda e embaralhar tudo.</p>
          <div class="bigname" style="font-size:26px">Tema: ${twImg(TMv.ico, 'twc2')} ${esc(TMv.nome)} · ${PR_MODOS[PR.modo]} · ${PR.pares} pares</div>
          <p class="hint" style="font-size:18px">Anfitrião: <b style="color:#fff">${esc(host() || '—')}</b> · a partida começa pelo celular</p>
          <p class="hint" style="color:var(--yel)">${esc(PR.msg)}</p><p class="mut" style="font-size:12px">Emojis: Twemoji (CC-BY 4.0)</p></div>`);
      if (PR.phase === 'fim') return areaK('pr-fim-' + PR.round, podiumHtml('Memória Maluca', Object.entries(PR.pts).sort((a,b) => b[1] - a[1]).filter(x => x[1] > 0)));
      const [cols, rows] = PR_GRID[PR.pares], L = prRoda(PR.cards.length);
      const spinning = Date.now() - PR.spinAt < 3200;
      areaK('pr-' + PR.round + '-' + PR.swapN, `<div class="gtitle"><span class="chip" id="prTurn" style="font-size:28px"></span><span class="tmr" data-end="${PR.end}">${secsLeft(PR.end)}</span></div>
        <div class="prwrap"><div id="prGrid" class="prroda ${spinning ? 'rolling' : ''}" style="${corv}"><div class="eixo"></div>${PR.cards.map((c, i) => `<div class="pc ${PR.swap && PR.swap.includes(i) && Date.now() - PR.swapAt < 3000 ? 'swp' : ''}" data-i="${i}" style="left:${L.pos[i].x.toFixed(2)}%;top:${L.pos[i].y.toFixed(2)}%;width:${L.size.toFixed(2)}%"><div class="in"><div class="bk"><span>${i + 1}</span></div><div class="fr">${faceHtml(c)}<span class="who1"></span></div></div></div>`).join('')}</div>
        ${spinning ? `<div class="prbag">🌀 ${esc(PR.spinBy)} usou o PODER! Tudo embaralhado!</div>` : PR.swap && Date.now() - PR.swapAt < 3000 ? '<div class="prbag">BAGUNÇA! Duas cartas trocaram de lugar</div>' : ''}</div>`);
      const tmr = document.querySelector('#gArea .tmr'); if (tmr) tmr.dataset.end = PR.end;
      paint();
    }
  };
}

function phonePares(A){
  const {VIEWS, txIn, tmr, waitP} = A;
  const host = () => A.st().livre !== false || A.st().host === A.me();
  const cfg = (label, a, list, cur, isH) => `<p class="msg">${label}</p><div class="row">${list.map(([v,t]) => `<button class="sec ${String(cur) === String(v) ? 'sel' : ''}" ${isH ? `data-a="${a}" data-v="${esc(v)}"` : 'disabled'} style="flex:1 1 28%">${t}</button>`).join('')}</div>`;
  const face = f => f.e ? `<span class="pe">${f.e}</span>` : `<span class="pt" style="--c:${PR_CAT[f.c] ? PR_CAT[f.c][2] : '#555'}">${esc(f.t)}</span>`;
  VIEWS.pares = (g, p, me) => {
    const H = host();
    if (g.phase === 'lobby' || g.phase === 'fim') return {html:`${g.phase === 'fim' ? '<h2>Fim de jogo!</h2>' : ''}
      ${cfg('Tema:', 'tema', g.temas || [], g.tema, H)}
      ${cfg('Modo:', 'modo', [['figuras','🐶 Figuras'],['combina','🔗 Combina'],['bagunca','🌀 Bagunça total']], g.modo, H)}
      ${cfg('Tamanho:', 'pares', [[8,'8 pares'],[10,'10 pares'],[12,'12 pares'],[15,'15 pares']], g.pares, H)}
      ${H ? `<button data-a="start">▶ ${g.phase === 'fim' ? 'Jogar de novo' : 'Começar'}</button>` : waitP(`Aguardando o anfitrião <b>${esc(A.st().host || '')}</b> começar.`)}
      ${g.msg ? `<p class="msg" style="color:var(--yel)">${esc(g.msg)}</p>` : ''}`};
    const minha = g.cur === me;
    return {key:'pr' + g.tema + g.round + '-' + g.swapN + '-' + g.cards.length + '-' + g.cols + '-' + (g.spin ? 's' : ''),
      html:`<div class="ghead"><b id="prMsg" style="font-size:20px"></b>${tmr(g.left)}</div><button id="prPow" class="hide" data-a="poder">🌀 Usar poder: girar e embaralhar</button>
        <div class="prph ${g.spin ? 'rolling' : ''}" style="--bk1:${(g.cor || [])[0] || '#0f766e'};--bk2:${(g.cor || [])[1] || '#115e59'}"><div class="eixo"></div>${(() => { const L = prRoda(g.cards.length); return g.cards.map((_, i) => `<button class="sec" data-a="flip" data-v="${i}" data-pi="${i}" style="left:${L.pos[i].x.toFixed(2)}%;top:${L.pos[i].y.toFixed(2)}%;width:${L.size.toFixed(2)}%">${i + 1}</button>`).join(''); })()}</div>
        <p class="msg" id="prPts" style="text-align:center"></p>`,
      upd(){
        const minha = g.cur === me, ups = g.cards.filter(c => c.s === 1).length;
        const m = document.getElementById('prMsg'); if (m) m.innerHTML = minha ? (ups === 1 ? 'Agora a 2ª carta!' : '👉 Sua vez! Escolha 2 cartas') : `Vez de ${esc(g.cur || '')}`;
        document.querySelectorAll('[data-pi]').forEach(b => {
          const c = g.cards[+b.dataset.pi] || {s:0};
          b.className = 'sec pcb' + (c.s === 3 ? ' gone' : c.s === 2 ? ' ok' : c.s === 1 ? ' up' : '') + (g.swap && g.swap.includes(+b.dataset.pi) ? ' swp' : '');
          b.innerHTML = c.s ? face(c.f) : String(+b.dataset.pi + 1);
          b.disabled = !minha || c.s !== 0 || ups >= 2;
        });
        const pw = document.getElementById('prPow'), meus = (g.poder || {})[me] || 0;
        if (pw) { pw.classList.toggle('hide', !meus); pw.disabled = !minha || ups > 0; pw.textContent = minha ? `🌀 Usar poder: girar e embaralhar (${meus})` : `🌀 Você tem ${meus} poder${meus > 1 ? 'es' : ''} (use na sua vez)`; }
        const pp = document.getElementById('prPts'); if (pp) pp.innerHTML = `Seus pontos: <b>${(g.pts || {})[me] || 0}</b>` + (g.spin ? `<br>🌀 ${esc(g.spin)} embaralhou tudo!` : '');
        const t = document.querySelector('#gp .pbig[data-end]'); if (t) t.textContent = g.left;
      }};
  };
}

/* ======================================================================
   CAJADADA! — acerte o coelho que sai das tocas (todos ao mesmo tempo)
   ====================================================================== */
const CJ_TIPOS = {
  normal:  {pts:10,  life:1, nome:'Coelho'},
  armadura:{pts:-15, life:1.15, nome:'Coelho de armadura'},
  dourado: {pts:25,  life:0.6, nome:'Coelho dourado'},
  gigante: {pts:30,  life:1.8, hp:3, nome:'Coelhão'},
  bomba:   {pts:-20, life:1, nome:'Bomba'}
};
const CJ_EVT = {chuva:'CHUVA DE COELHOS!', apagao:'APAGÃO! Achem os olhinhos…', turbo:'TURBO! Tudo mais rápido!'};
function cjArt(t){
  const ears = c => `<path d="M34 46C26 18 30 4 38 4s10 18 8 42z" fill="${c}"/><path d="M66 46C74 18 70 4 62 4s-10 18-8 42z" fill="${c}"/><path d="M37 40c-3-16-2-28 1-30M63 40c3-16 2-28-1-30" stroke="#f9a8d4" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  const face = (c, extra) => `${ears(c)}<ellipse cx="50" cy="64" rx="30" ry="27" fill="${c}"/><circle cx="39" cy="60" r="5" fill="#111"/><circle cx="61" cy="60" r="5" fill="#111"/><circle cx="40.5" cy="58.5" r="1.6" fill="#fff"/><circle cx="62.5" cy="58.5" r="1.6" fill="#fff"/><ellipse cx="50" cy="70" rx="5" ry="3.5" fill="#f472b6"/><path d="M44 76q6 5 12 0" stroke="#111" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="45" y="78" width="4" height="6" rx="1" fill="#fff"/><rect x="51" y="78" width="4" height="6" rx="1" fill="#fff"/>${extra || ''}`;
  if (t === 'armadura') return `<svg viewBox="0 0 100 100">${face('#e5e7eb', `<path d="M22 58c0-22 12-32 28-32s28 10 28 32H22z" fill="#94a3b8" stroke="#475569" stroke-width="3"/><rect x="47" y="26" width="6" height="32" fill="#64748b"/><circle cx="30" cy="54" r="2.5" fill="#475569"/><circle cx="70" cy="54" r="2.5" fill="#475569"/><path d="M14 66l14-6 2 22-12 6z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><path d="M86 66l-14-6-2 22 12 6z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>`)}</svg>`;
  if (t === 'dourado') return `<svg viewBox="0 0 100 100"><defs><radialGradient id="cjg" cx=".4" cy=".35"><stop offset="0" stop-color="#fff7c2"/><stop offset="1" stop-color="#eab308"/></radialGradient></defs>${face('url(#cjg)', '<path d="M18 30l4 6 6-2-4 6 4 6-6-2-4 6v-7l-7-3 7-3z" fill="#fff"/><path d="M82 20l3 5 5-1-3 4 3 5-5-1-3 5v-6l-5-2 5-2z" fill="#fff"/>')}</svg>`;
  if (t === 'gigante') return `<svg viewBox="0 0 100 100">${face('#a8a29e', '<path d="M30 46l8 3M70 46l-8 3" stroke="#111" stroke-width="4" stroke-linecap="round"/>')}</svg>`;
  if (t === 'bomba') return `<svg viewBox="0 0 100 100"><circle cx="48" cy="62" r="30" fill="#1f2937"/><circle cx="38" cy="52" r="8" fill="#ffffff22"/><rect x="58" y="26" width="14" height="12" rx="3" fill="#6b7280" transform="rotate(35 65 32)"/><path d="M70 26q8-14 18-10" stroke="#a16207" stroke-width="3" fill="none"/><circle cx="88" cy="15" r="6" fill="#f97316"/><circle cx="88" cy="15" r="3" fill="#fde047"/></svg>`;
  return `<svg viewBox="0 0 100 100">${face('#f5f5f4')}</svg>`;
}

function tvCoelho(A){
  const {GM, sync, area, areaK, side, titleRow, av, P, addPts, addRound, sfx, podiumHtml, isHost, host} = A;
  const CJ = {phase:'lobby', dur:60, tocas:9, imp:true, pts:{}, ent:{}, end:0, t0:0, iv:null, nextAt:0, evt:null, evtEnd:0, evtsLeft:[], fx:{}, cd:{}, round:0, msg:'', seq:0, hits:{}};
  const cols = () => CJ.tocas === 9 ? 3 : 4;
  const el = i => document.querySelector(`#cjCampo .toca[data-i="${i}"]`);
  function show(i){ const t = el(i); if (!t) return; const e = CJ.ent[i], b = t.querySelector('.bicho');
    if (!e) { b.classList.remove('on'); return; }
    b.innerHTML = cjArt(e.tipo) + (e.hp ? `<span class="hp">${'❤'.repeat(e.hp)}</span>` : ''); b.className = 'bicho on ' + e.tipo; }
  function pop(i, txt, good){ const t = el(i); if (!t) return; const d = document.createElement('div'); d.className = 'cjpop ' + (good ? 'g' : 'b'); d.innerHTML = txt; t.appendChild(d); setTimeout(() => d.remove(), 1100); }
  function spawnTipo(){
    if (!CJ.imp || CJ.evt === 'chuva') return Math.random() < (CJ.imp ? 0.1 : 0) ? 'dourado' : 'normal';
    const p = Math.min(1, (Date.now() - CJ.t0)/(CJ.dur*1000));
    const w = [['normal', 58 - 15*p], ['armadura', 12 + 14*p], ['dourado', 6], ['gigante', 5], ['bomba', 7 + 5*p]];
    let r = Math.random()*w.reduce((a, x) => a + x[1], 0); for (const [k, v] of w) { if ((r -= v) < 0) return k; } return 'normal';
  }
  function loop(){
    const now = Date.now();
    if (now > CJ.end) return fim();
    const p = Math.min(1, (now - CJ.t0)/(CJ.dur*1000));
    // eventos surpresa
    if (CJ.evt && now > CJ.evtEnd) { CJ.evt = null; document.getElementById('cjCampo')?.classList.remove('apagao', 'turbo'); const b = document.getElementById('cjEvt'); if (b) b.textContent = ''; }
    if (!CJ.evt && CJ.evtsLeft.length && now - CJ.t0 > CJ.evtsLeft[0].at) {
      const e = CJ.evtsLeft.shift(); CJ.evt = e.k; CJ.evtEnd = now + 4500; sfx(e.k === 'apagao' ? 'boom' : 'alarm');
      const c = document.getElementById('cjCampo'); if (c && e.k !== 'chuva') c.classList.add(e.k);
      const b = document.getElementById('cjEvt'); if (b) { b.textContent = CJ_EVT[e.k]; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
    }
    // some quem passou do tempo
    for (const i in CJ.ent) if (now > CJ.ent[i].until) { delete CJ.ent[i]; show(i); }
    const turbo = CJ.evt === 'turbo' ? 0.55 : 1;
    const maxAt = CJ.evt === 'chuva' ? CJ.tocas - 1 : 1 + Math.floor(p*3);
    if (now >= CJ.nextAt && Object.keys(CJ.ent).length < maxAt) {
      const livres = [...Array(CJ.tocas).keys()].filter(i => !CJ.ent[i]);
      if (livres.length) {
        const i = pick(livres), tipo = spawnTipo(), T = CJ_TIPOS[tipo];
        const life = (1500 - 650*p) * T.life * turbo * (CJ.evt === 'chuva' ? 0.8 : 1);
        CJ.ent[i] = {tipo, until: now + life, hp: T.hp || 0, id: ++CJ.seq, by:{}}; show(i);
      }
      CJ.nextAt = now + (CJ.evt === 'chuva' ? 160 : (1000 - 560*p)*turbo*(0.7 + Math.random()*0.6));
    }
    const tm = document.getElementById('cjTime'); if (tm) { const s = Math.max(0, Math.ceil((CJ.end - now)/1000)); if (tm.textContent !== String(s)) { tm.textContent = s; if (s <= 5 && s > 0) sfx('tick'); } }
  }
  function fim(){
    clearInterval(CJ.iv); CJ.iv = null; CJ.ent = {}; CJ.phase = 'fim'; CJ.round++; sfx('fanfare');
    Object.entries(CJ.pts).forEach(([n,p]) => addPts('coelho', n, Math.max(0, p))); addRound('coelho', Object.keys(CJ.pts)); sync();
  }
  const add = (n, v) => { CJ.pts[n] = (CJ.pts[n] || 0) + v; };
  function hit(n, i){
    const now = Date.now(); if ((CJ.cd[n] || 0) > now) return; CJ.cd[n] = now + 180;
    const e = CJ.ent[i];
    if (!e) { add(n, -1); CJ.fx[n] = {id: now, t:'Errou a toca! −1', g:0}; pop(i, `−1 ${esc(n)}`, 0); sfx('click'); sync(); return; }
    const T = CJ_TIPOS[e.tipo];
    if (e.tipo === 'armadura') { add(n, T.pts); CJ.fx[n] = {id: now, t:'Tinha armadura! −15', g:0}; pop(i, `🛡 −15 ${esc(n)}`, 0); sfx('bad'); const b = el(i)?.querySelector('.bicho'); if (b) { b.classList.remove('clang'); void b.offsetWidth; b.classList.add('clang'); } sync(); return; }
    if (e.tipo === 'bomba') { add(n, T.pts); delete CJ.ent[i]; show(i); CJ.fx[n] = {id: now, t:'BOMBA! −20', g:0}; pop(i, `💥 −20 ${esc(n)}`, 0); sfx('boom'); const t = el(i); if (t) { t.classList.remove('boom'); void t.offsetWidth; t.classList.add('boom'); } sync(); return; }
    if (e.tipo === 'gigante' && e.hp > 1) { e.hp--; e.by[n] = 1; add(n, 5); CJ.fx[n] = {id: now, t:'Cajadada! +5 (mais uma!)', g:1}; pop(i, `+5 ${esc(n)}`, 1); sfx('place'); show(i); el(i)?.querySelector('.bicho')?.classList.add('ouch'); sync(); return; }
    add(n, T.pts); delete CJ.ent[i];
    const b = el(i)?.querySelector('.bicho'); if (b) { b.classList.add('bonk'); setTimeout(() => show(i), 220); }
    CJ.fx[n] = {id: now, t: e.tipo === 'dourado' ? 'COELHO DOURADO! +25' : e.tipo === 'gigante' ? 'Derrubou o Coelhão! +30' : 'Pegou! +10', g:1};
    pop(i, `+${T.pts} ${esc(n)}`, 1); sfx(e.tipo === 'dourado' ? 'treasure' : e.tipo === 'gigante' ? 'fanfare' : 'good'); sync();
  }
  GM.coelho = {
    pub: () => ({phase:CJ.phase, dur:CJ.dur, tocas:CJ.tocas, cols:cols(), imp:CJ.imp, pts:CJ.pts, fx:CJ.fx, left:secsLeft(CJ.end), round:CJ.round, msg:CJ.msg}),
    act(a, v, n){
      if (CJ.phase === 'play') { if (a === 'hit') { const i = +v; if (i >= 0 && i < CJ.tocas) hit(n, i); } return; }
      if (!isHost(n)) return;
      if (a === 'dur') { if (![45,60,90].includes(+v)) return; CJ.dur = +v; }
      else if (a === 'tocas') { if (![9,12].includes(+v)) return; CJ.tocas = +v; }
      else if (a === 'imp') CJ.imp = v === '1';
      else if (a === 'start') {
        const ps = P(); if (!ps.length) { CJ.msg = 'Conectem os celulares.'; sync(); return; }
        const evts = CJ.imp ? shuffle(Object.keys(CJ_EVT)).slice(0, CJ.dur >= 60 ? 3 : 2).map((k, j, arr) => ({k, at: (CJ.dur*1000)*(0.18 + 0.7*(j + Math.random()*0.6)/arr.length)})) : [];
        Object.assign(CJ, {phase:'play', pts:{}, ent:{}, fx:{}, cd:{}, evt:null, evtsLeft:evts, msg:''}); ps.forEach(x => CJ.pts[x] = 0);
        CJ.t0 = Date.now() + 3000; CJ.end = CJ.t0 + CJ.dur*1000; CJ.nextAt = CJ.t0; sfx('bell'); sync();
        clearInterval(CJ.iv); CJ.iv = setInterval(() => { if (Date.now() >= CJ.t0) loop(); }, 40); return;
      } else return;
      sync();
    },
    leave(){ clearInterval(CJ.iv); CJ.iv = null; if (CJ.phase === 'play') CJ.phase = 'lobby'; CJ.ent = {}; },
    render(){
      side(`<h2>Placar</h2><ul class="q">${Object.entries(CJ.pts).sort((a,b) => b[1] - a[1]).map(([n,p]) => `<li>${av(n)}<div><div class="t">${esc(n)}</div></div><span class="pts">${p}</span></li>`).join('') || '<li class="mut">—</li>'}</ul>`);
      if (CJ.phase === 'lobby') return area(`${titleRow('Cajadada!')}<div class="center" style="flex-direction:column;gap:18px;text-align:center">
        <div class="cjdemo">${['normal','armadura','dourado','gigante','bomba'].map(t => `<div><div class="cjd">${cjArt(t)}</div><b>${CJ_TIPOS[t].nome}</b><span class="${CJ_TIPOS[t].pts > 0 ? 'ok' : 'bad'}">${CJ_TIPOS[t].pts > 0 ? '+' : ''}${CJ_TIPOS[t].pts}${t === 'gigante' ? ' (3 cajadadas)' : ''}</span></div>`).join('')}</div>
        <p class="hint">Olhe para a TV e bata na toca certa pelo celular. Quem acertar primeiro leva os pontos.<br>${CJ.imp ? 'Cuidado: <b style="color:#fff">coelho de armadura e bomba tiram pontos</b>, e vêm imprevistos (chuva de coelhos, apagão, turbo)!' : 'Imprevistos desligados: só coelhos normais.'} Bater em toca vazia: −1.</p>
        <div class="bigname" style="font-size:26px">${CJ.dur}s · ${CJ.tocas} tocas · imprevistos ${CJ.imp ? 'ligados' : 'desligados'}</div>
        <p class="hint" style="font-size:18px">Anfitrião: <b style="color:#fff">${esc(host() || '—')}</b> · a partida começa pelo celular</p><p class="hint" style="color:var(--yel)">${esc(CJ.msg)}</p></div>`);
      if (CJ.phase === 'fim') return areaK('cj-fim-' + CJ.round, podiumHtml('Cajadada!', Object.entries(CJ.pts).sort((a,b) => b[1] - a[1]).filter(x => x[1] > 0)));
      const c = cols(), r = CJ.tocas / c;
      areaK('cj-play-' + CJ.round + '-' + CJ.t0, `<div class="gtitle"><h2>Cajadada!</h2><span class="tmr" id="cjTime">${CJ.dur}</span></div>
        <div class="cjwrap"><div id="cjCampo" class="cjcampo" style="grid-template-columns:repeat(${c},1fr);grid-template-rows:repeat(${r},1fr);aspect-ratio:${c*1.4}/${r}">
          ${[...Array(CJ.tocas).keys()].map(i => `<div class="toca" data-i="${i}"><div class="bicho"></div><div class="monte"><span>${i + 1}</span></div></div>`).join('')}
        </div><div id="cjEvt" class="cjevt"></div><div class="cjgo" style="animation-delay:0s">${Date.now() < CJ.t0 ? 'Preparar…' : ''}</div></div>`);
      Object.keys(CJ.ent).forEach(show);
    }
  };
}

function phoneCoelho(A){
  const {VIEWS, txIn, waitP} = A;
  const host = () => A.st().livre !== false || A.st().host === A.me();
  const cfg = (label, a, list, cur, isH) => `<p class="msg">${label}</p><div class="row">${list.map(([v,t]) => `<button class="sec ${String(cur) === String(v) ? 'sel' : ''}" ${isH ? `data-a="${a}" data-v="${esc(v)}"` : 'disabled'} style="flex:1 1 28%">${t}</button>`).join('')}</div>`;
  let lastFx = 0;
  VIEWS.coelho = (g, p, me) => {
    const H = host();
    if (g.phase !== 'play') return {html:`${g.phase === 'fim' ? '<h2>Fim de jogo!</h2>' : ''}
      ${cfg('Duração:', 'dur', [[45,'45 s'],[60,'60 s'],[90,'90 s']], g.dur, H)}
      ${cfg('Tocas:', 'tocas', [[9,'9 tocas'],[12,'12 tocas']], g.tocas, H)}
      ${cfg('Imprevistos (armadura, bomba, apagão…):', 'imp', [['1','Ligados'],['0','Desligados']], g.imp ? '1' : '0', H)}
      ${H ? `<button data-a="start">▶ ${g.phase === 'fim' ? 'Jogar de novo' : 'Começar'}</button>` : waitP(`Aguardando o anfitrião <b>${esc(A.st().host || '')}</b> começar.`)}
      ${g.msg ? `<p class="msg" style="color:var(--yel)">${esc(g.msg)}</p>` : ''}`};
    return {key:'cj-' + g.round + '-' + g.tocas,
      html:`<div class="ghead"><b style="font-size:20px">👀 Olhe a TV e bata!</b><b class="pbig" id="cjMe" style="font-size:28px">0</b></div>
        <div class="cjph" style="grid-template-columns:repeat(${g.cols},1fr)">${[...Array(g.tocas).keys()].map(i => `<button class="cjb" data-cj="${i}"><span>${i + 1}</span></button>`).join('')}</div>
        <p class="msg" id="cjFx" style="text-align:center;font-size:20px;font-weight:900;min-height:28px"></p>`,
      bind(){ document.querySelectorAll('[data-cj]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); txIn('hit', +b.dataset.cj); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); try { navigator.vibrate && navigator.vibrate(12); } catch(_){} })); },
      upd(){
        const m = document.getElementById('cjMe'); if (m) m.textContent = (g.pts || {})[me] || 0;
        const f = (g.fx || {})[me]; if (f && f.id !== lastFx) { lastFx = f.id; const el = document.getElementById('cjFx'); if (el) { el.textContent = f.t; el.style.color = f.g ? '#7dffa8' : '#ff8080'; }
          if (!f.g) { try { navigator.vibrate && navigator.vibrate([60, 40, 120]); } catch(_){} } }
      }};
  };
}

return {jogos, art, mus, css, tv: A => { tv(A); tvMov(A); tvPares(A); tvCoelho(A); }, phone: A => { phone(A); phoneMov(A); phonePares(A); phoneCoelho(A); }};
})();
