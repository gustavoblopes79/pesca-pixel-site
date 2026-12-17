/* Pesca Pixel: a mini-demo do site. A arte é a do jogo (tools/site/montar_pesca.py) e as regras da pescaria são as do
   FishingMinigame.cs e do Balance.cs, com uma vara um pouco melhor que a inicial. Só carrega quando a pessoa clica. */
(function () {
  'use strict';
  const T = {
    pt: { segure: 'Segure para carregar o arremesso e solte', solte: 'Solte para lançar!', espera: 'Espere o peixe morder...', agora: 'AGORA! Toque para fisgar!',
      luta: 'Segure para subir a barra verde, solte para descer', lento: 'Muito lento! O peixe fugiu.', fugiu: 'O peixe escapou! Tente de novo.', cedo: 'Você recolheu a linha cedo demais.',
      perfeita: 'PESCA PERFEITA!', novo: 'Novo!', repetido: 'Este você já tem!', de: '{0} de 6', icone: 'O peixe do ícone do jogo!', outra: 'Toque para pescar de novo',
      som0: 'Som: desligado', som1: 'Som: ligado', faltam: 'Faltam {0} peixes!', todos: 'Pescou os 6! Faltam {0}.', album: 'Peixes que você já pescou: {0}',
      peixes: { lambari: 'Lambari', tilapia: 'Tilápia', carpa: 'Carpa', bagre: 'Bagre', koi: 'Carpa Koi Real', dourado: 'Dourado' } },
    en: { segure: 'Hold to charge your cast, then let go', solte: 'Let go to cast!', espera: 'Wait for a fish to bite...', agora: 'NOW! Tap to hook it!',
      luta: 'Hold to raise the green bar, let go to lower it', lento: 'Too slow! The fish got away.', fugiu: 'The fish got away! Try again.', cedo: 'You reeled in too early.',
      perfeita: 'PERFECT CATCH!', novo: 'New!', repetido: 'You already have this one!', de: '{0} of 6', icone: 'The fish on the game icon!', outra: 'Tap to fish again',
      som0: 'Sound: off', som1: 'Sound: on', faltam: '{0} fish to go!', todos: 'All 6 caught! {0} to go.', album: 'Fish you have caught: {0}',
      peixes: { lambari: 'Lambari', tilapia: 'Tilapia', carpa: 'Carp', bagre: 'Catfish', koi: 'Royal Koi', dourado: 'Golden Dorado' } },
    es: { segure: 'Mantén para cargar el lance y suelta', solte: '¡Suelta para lanzar!', espera: 'Espera a que pique un pez...', agora: '¡AHORA! ¡Toca para clavar!',
      luta: 'Mantén para subir la barra verde, suelta para bajarla', lento: '¡Muy lento! El pez se escapó.', fugiu: '¡El pez se escapó! Prueba otra vez.', cedo: 'Recogiste el sedal demasiado pronto.',
      perfeita: '¡PESCA PERFECTA!', novo: '¡Nuevo!', repetido: '¡Este ya lo tienes!', de: '{0} de 6', icone: '¡El pez del icono del juego!', outra: 'Toca para pescar otra vez',
      som0: 'Sonido: no', som1: 'Sonido: sí', faltam: '¡Faltan {0} peces!', todos: '¡Los 6! Faltan {0}.', album: 'Peces que ya pescaste: {0}',
      peixes: { lambari: 'Lambari', tilapia: 'Tilapia', carpa: 'Carpa', bagre: 'Bagre', koi: 'Koi Real', dourado: 'Dorado' } },
    fr: { segure: 'Maintiens pour charger le lancer, puis lâche', solte: 'Lâche pour lancer !', espera: 'Attends une touche...', agora: 'MAINTENANT ! Touche pour ferrer !',
      luta: 'Maintiens pour monter la barre verte, lâche pour descendre', lento: "Trop lent ! Le poisson s'est enfui.", fugiu: "Le poisson s'est échappé ! Réessaie.", cedo: 'Tu as remonté la ligne trop tôt.',
      perfeita: 'PÊCHE PARFAITE !', novo: 'Nouveau !', repetido: 'Tu as déjà celui-ci !', de: '{0} sur 6', icone: "Le poisson de l'icône du jeu !", outra: 'Touche pour repêcher',
      som0: 'Son : non', som1: 'Son : oui', faltam: 'Encore {0} poissons !', todos: 'Les 6 ! Encore {0}.', album: 'Poissons déjà pêchés : {0}',
      peixes: { lambari: 'Lambari', tilapia: 'Tilapia', carpa: 'Carpe', bagre: 'Poisson-chat', koi: 'Koï Royale', dourado: 'Dorado' } },
  };
  const t = () => T[(document.documentElement.lang || 'en').slice(0, 2)] || T.en;
  const TOTAL = 676;
  // dif e padrão do jogo; nivel = quantas exclamações; peso = chance aqui na demo (o Dourado, do Rio, aparece de visita)
  const PEIXES = [
    { id: 'lambari', dif: 15, padrao: 'calmo', nivel: 0, peso: 30, cm: [6, 14] }, { id: 'tilapia', dif: 25, padrao: 'calmo', nivel: 0, peso: 26, cm: [15, 35] },
    { id: 'carpa', dif: 30, padrao: 'mergulhador', nivel: 0, peso: 22, cm: [30, 70] }, { id: 'bagre', dif: 40, padrao: 'mergulhador', nivel: 1, peso: 16, cm: [25, 60] },
    { id: 'koi', dif: 60, padrao: 'erratico', nivel: 2, peso: 9, cm: [40, 80] }, { id: 'dourado', dif: 65, padrao: 'saltitante', nivel: 1, peso: 6, cm: [40, 90] }];
  const PADRAO = { calmo: [.7, 60, 160, .6, 0, 0, 0], erratico: [1.8, 95, 600, .9, 4, 0, 0], saltitante: [.9, 80, 300, .6, 0, .8, 0], mergulhador: [1, 100, 350, .8, 0, .25, -.5] };
  const H = 236, TOPO = 34, PES = [100, 150 - TOPO], TELA = [PES[0] - 18, PES[1] - 45], BARRA = 140, AREA = 42, VARA = 24;
  const CINZA = matchMedia('(prefers-reduced-motion: reduce)');

  const cv = document.getElementById('pesca'), g = cv.getContext('2d', { alpha: false });
  const al = document.getElementById('pesca-album'), ga = al.getContext('2d');
  const comecar = document.getElementById('pesca-comecar'), btSom = document.getElementById('pesca-som'), fim = document.getElementById('pesca-fim'), fala = document.getElementById('pesca-fala');
  const P = PESCA_PECAS; let cena, pecas, W = 480, S = 2, pronto = false, rodando = false, larguraCaixa = 0;

  /* ---------- tela: pontos inteiros do aparelho, para a pixel art ficar nítida ---------- */
  function mede() {
    const caixa = larguraCaixa = cv.parentElement.clientWidth, dpr = window.devicePixelRatio || 1, D = Math.round(caixa * dpr);
    S = Math.max(1, Math.ceil(D / (caixa < 560 ? 262 : 480))); W = Math.max(200, Math.floor(D / S));
    cv.width = W; cv.height = H; cv.style.width = caixa + 'px'; cv.style.height = Math.round(H * caixa / W) + 'px';
    desenhaAlbum(); desenho();
  }
  const R = (x, y, w, h, c, a) => { if (a !== undefined) g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); if (a !== undefined) g.globalAlpha = 1; };
  function peca(n, x, y, w, h, ctx) { const o = P.onde[n]; if (o) (ctx || g).drawImage(pecas, o[0], o[1], o[2], o[3], Math.round(x), Math.round(y), w || o[2], h || o[3]); }
  function letra(txt, x, y, cor, f, ctx, contorno) {
    const c = ctx || g, pinta = (cr, ox, oy) => { c.fillStyle = cr; let px = x; for (const ch of txt) { if (ch === ' ') { px += 4; continue; } const [dy, rows] = PX.glifo(f, ch);
      rows.forEach((r, ry) => { for (let rx = 0; rx < r.length; rx++) if (r[rx] === '#') c.fillRect(Math.round(px + rx + ox), Math.round(y + ry + dy + oy), f === 'b' ? 2 : 1, 1); }); px += PX.largCh(f, ch); } };
    if (contorno) for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) pinta(contorno, ox, oy);
    pinta(cor, 0, 0);
  }
  // quebra equilibrada: nunca sobra uma palavra sozinha na última linha
  function linhas(f, txt, larg) { let m = larg || W - 16; const ls = PX.quebra(f, txt, m); if (ls.length < 2) return ls; let melhor = ls; while ((m -= 4) > 60) { const n = PX.quebra(f, txt, m); if (n.length > ls.length) break; melhor = n; } return melhor; }
  function meio(txt, y, cor, f, contorno, cx, larg) { const ls = linhas(f, txt, larg); ls.forEach((l, i) => { const w = PX.largura(f, l); letra(l, Math.round(Math.max(4, Math.min(W - 4 - w, (cx || W / 2) - w / 2))), y + i * 13, cor, f, g, contorno); }); return ls.length; }

  /* ---------- sons do jogo (as mesmas receitas do AudioManager), desligados até a pessoa ligar ---------- */
  let ac = null, som = false; const sons = {};
  const TX = 22050, onda = (k, p) => k === 0 ? Math.sin(p * 6.2832) : k === 1 ? 1 - 4 * Math.abs(p - .5) : k === 2 ? 2 * p - 1 : p < .5 ? .6 : -.6;
  const sobe = (d, a, b, k, v, r = 1) => { const n = d * TX | 0, s = new Float32Array(n); let p = 0; for (let i = 0; i < n; i++) { const q = i / n; p = (p + (a + (b - a) * q) / TX) % 1; s[i] = onda(k, p) * Math.min(1, i / (TX * .004)) * Math.pow(1 - q, r) * v; } return s; };
  const chia = (d, v, lp, dec) => { const n = d * TX | 0, s = new Float32Array(n); let y = 0; for (let i = 0; i < n; i++) { y += (Math.random() * 2 - 1 - y) * lp; s[i] = y * v * Math.pow(1 - i / n, dec) * 2; } return s; };
  const junta = (...a) => { const s = new Float32Array(a.reduce((x, y) => x + y.length, 0)); let o = 0; for (const x of a) { s.set(x, o); o += x.length; } return s; };
  const soma = (a, b) => { const s = new Float32Array(Math.max(a.length, b.length)); for (let i = 0; i < s.length; i++) s[i] = (a[i] || 0) + (b[i] || 0); return s; };
  const nota = (f, d, k = 0) => sobe(d, f, f, k, .28, .8), quieto = d => new Float32Array(d * TX | 0);
  function fazSons() {
    const r = { cast: soma(chia(.28, .35, .12, 1.5), sobe(.24, 300, 900, 2, .25)), splash: soma(chia(.42, .7, .3, 2), sobe(.15, 520, 140, 2, .3)), nibble: sobe(.05, 320, 240, 1, .35),
      bite0: junta(sobe(.06, 880, 880, 3, .35), quieto(.03), sobe(.12, 1320, 1320, 3, .35)), bite1: junta(nota(988, .05, 3), nota(1319, .05, 3), nota(1568, .12, 3)), bite2: junta(nota(1047, .05, 1), nota(1319, .05, 1), nota(1568, .05, 1), nota(2093, .18, 1)),
      tick: sobe(.03, 900, 900, 0, .12), estrela: junta(chia(.05, .5, .9, 1), sobe(.25, 1400, 300, 3, .2)), fugiu: junta(nota(392, .12, 3), nota(330, .12, 3), sobe(.25, 294, 200, 3, .2)),
      pegou: junta(nota(523, .08), nota(659, .08), nota(784, .08), nota(1047, .3)), novo: junta(nota(523, .08), nota(659, .08), nota(784, .08), nota(1047, .1), nota(784, .08), nota(1319, .4)) };
    for (const k in r) { const b = ac.createBuffer(1, r[k].length, TX); b.copyToChannel(r[k], 0); sons[k] = b; }
  }
  function toca(n, tom = 1, vol = .7) { if (!som || !ac || !sons[n]) return; const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = sons[n]; s.playbackRate.value = tom; v.gain.value = vol; s.connect(v).connect(ac.destination); s.start(); }
  function rotuloSom() { PX.poeTexto(btSom.querySelector('[data-px]'), som ? t().som1 : t().som0); btSom.setAttribute('aria-pressed', som); PX.desenha(btSom.querySelector('[data-px]')); }
  btSom.addEventListener('click', () => { som = !som; if (som && !ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); fazSons(); } if (ac) ac.resume(); rotuloSom(); toca('bite0'); cv.focus({ preventScroll: true }); });

  /* ---------- estado ---------- */
  let est = 'parado', T0 = 0, tEst = 0, segura = false, forca = 0, dir = 1, boia = null, de, ate, peixe, espera, belisca, tBelisca, quadro = 'parado', ponta = [0, 0], mao = [0, 0];
  let L = null, resultado = null, recado = '', aneis = [], gotas = [], seguidas = 0; const pegos = {};
  const rnd = (a, b) => a + Math.random() * (b - a), lim = (v, a, b) => Math.min(b, Math.max(a, v));
  function vai(e) { est = e; tEst = 0; const f = { parado: t().segure, esperando: t().espera, mordida: t().agora, luta: t().luta }[e]; if (f && e !== 'parado') fala.textContent = f; }
  function sorteia() {
    const n = Object.keys(pegos).length;
    if (n === 0) return PEIXES[Math.random() < .6 ? 0 : 1];      // o primeiro é sempre um peixe fácil
    let lista = PEIXES.map(p => [p, p.peso * (pegos[p.id] ? .35 : 1) * (n < 2 && p.dif >= 60 ? 0 : 1) * (n >= 4 && !pegos[p.id] ? 3 : 1)]);
    let s = Math.random() * lista.reduce((a, b) => a + b[1], 0);
    for (const [p, w] of lista) if ((s -= w) <= 0) return p; return PEIXES[0];
  }
  function aperta() {
    segura = true;
    if (est === 'parado' || (est === 'recado' && tEst > .35)) { forca = 0; dir = 1; vai('carregando'); }
    else if (est === 'esperando') { recado = t().cedo; boia = null; vai('recado'); }
    else if (est === 'mordida') comecaLuta();
    else if (est === 'mostra' && tEst > .9) { resultado = null; vai('parado'); }
  }
  function solta() { segura = false; if (est === 'carregando') lanca(); }
  function lanca() {
    const f = Math.max(.08, forca); de = ponta.slice(); ate = [Math.round(PES[0] + 62 + (W - 26 - PES[0] - 62) * f), Math.round(196 - TOPO + 14 - 16 * f)];
    boia = de.slice(); vai('lancando'); toca('cast');
  }
  function respinga(x, y, n) { for (let i = 0; i < n; i++) gotas.push({ x, y, vx: rnd(-26, 26), vy: rnd(-60, -18), v: rnd(.35, .7) }); aneis.push({ x, y, t: 0 }); }
  function comecaLuta() {
    const d = lim(peixe.dif / 100, .05, 1), p = PADRAO[peixe.padrao];
    L = { d, p, z: 0, vz: 0, y: AREA / 2, v: 0, alvo: AREA / 2, troca: .5, terco: 0, parado: 0, prog: .34, folga: .9, perf: true, quebra: -1, t: 0, tr: 0, tic: 0, dentro: true };
    vai('luta'); toca('nibble');
  }
  function passoLuta(dt) {
    const l = L, [taxa0, vel0, ace0, amp0, trem0, pulo, vies] = l.p, d = l.d; l.t += dt;
    l.vz += (segura ? 430 : -360) * dt; if ((segura && l.vz < 0) || (!segura && l.vz > 0)) l.vz *= Math.max(0, 1 - 1.4 * dt);
    l.vz = lim(l.vz, -190, 190); l.z += l.vz * dt;
    if (l.z < 0) { l.z = 0; l.vz = l.vz < -40 ? -l.vz * .45 : 0; } if (l.z > BARRA - AREA) { l.z = BARRA - AREA; if (l.vz > 0) l.vz *= -.2; }
    const vel = vel0 * (.55 + .9 * d) * .76, ace = ace0 * (.6 + .8 * d), taxa = taxa0 * (.5 + 1.2 * d), amp = BARRA * (.25 + .75 * d) * amp0, lo = 4, hi = BARRA - 4;
    const ter = lim(l.y / BARRA * 3 | 0, 0, 2); if (ter === l.terco) l.parado += dt; else { l.terco = ter; l.parado = 0; }
    l.troca -= dt;
    if (l.troca <= 0 || l.parado > 2.2) {
      let a; if (l.parado > 2.2) { a = (ter === 0 || (ter === 1 && Math.random() < .5)) ? BARRA * rnd(.6, .95) : BARRA * rnd(.05, .4); l.parado = 0; }
      else if (Math.random() < .3 / Math.max(1, taxa)) a = rnd(lo, hi); else { a = l.y + rnd(-1, 1) * amp; if (a < lo) a = 2 * lo - a; if (a > hi) a = 2 * hi - a; }
      a += vies * BARRA * .12; if (vies < 0 && Math.random() < .2) a = BARRA * rnd(.6, .95); l.alvo = lim(a, lo, hi); l.troca = lim(-Math.log(Math.max(.001, Math.random())) / taxa, .15, 3);
    }
    if (pulo > 0 && Math.random() < pulo * (.5 + d) * dt) { const s = l.y < BARRA * .35 ? 1 : l.y > BARRA * .75 ? -1 : Math.random() < .5 ? 1 : -1; l.v = s * vel * 2.2; l.alvo = lim(l.y + s * amp, lo, hi); respinga(boia[0], boia[1], 6); }
    const quer = lim((l.alvo - l.y) * 4, -vel, vel); l.v += lim(quer - l.v, -ace * dt, ace * dt); if (l.folga > 0) l.v *= .5;
    l.y = lim(l.y + l.v * dt, lo, hi); l.tr = trem0 ? lim(l.y + Math.sin(l.t * 13) * Math.sin(l.t * 7.3) * trem0 * (.5 + d), lo, hi) - l.y : 0;
    const f = l.y + l.tr; l.dentro = f >= l.z && f <= l.z + AREA; if (l.folga > 0) l.folga -= dt;
    if (l.dentro) { l.prog += .17 * dt; if ((l.tic -= dt) <= 0) { toca('tick', .8 + l.prog * .7, .35); l.tic = .11; } }
    else if (l.folga <= 0) { l.prog -= .21 * .82 * dt; if (l.perf) { l.quebra = 0; toca('estrela', 1, .5); } l.perf = false; }
    if (l.quebra >= 0) l.quebra += dt;
    if (l.prog >= 1) pegou(l.perf); else if (l.prog <= 0) { recado = t().fugiu; fala.textContent = recado; boia = null; seguidas = 0; toca('fugiu'); vai('recado'); }
  }
  function pegou(perf) {
    const novo = !pegos[peixe.id], cm = Math.round(rnd(peixe.cm[0], peixe.cm[1])); pegos[peixe.id] = (pegos[peixe.id] || 0) + 1; respinga(boia[0], boia[1], 14); boia = null; resultado = { p: peixe, novo, perf, cm };
    toca(novo ? 'novo' : 'pegou'); vai('mostra'); const n = Object.keys(pegos).length;
    fala.textContent = `${perf ? t().perfeita + ' ' : ''}${t().peixes[peixe.id]}, ${cm} cm. ${novo ? t().novo + ' ' + t().de.replace('{0}', n) : t().repetido}`;
    desenhaAlbum(); if (n >= 3) convite();
  }
  function convite() {
    const n = Object.keys(pegos).length, h = fim.querySelector('h3'); fim.hidden = false;
    PX.poeTexto(h, (n >= 6 ? t().todos : t().faltam).replace('{0}', TOTAL - n)); fim.querySelectorAll('[data-px]').forEach(PX.desenha);
  }

  /* ---------- simulação ---------- */
  function passo(dt) {
    T0 += dt; tEst += dt;
    if (est === 'carregando') { forca += dir * 1.4 * dt; if (forca >= 1) { forca = 1; dir = -1; } else if (forca <= 0) { forca = 0; dir = 1; } }
    else if (est === 'lancando') {
      const k = Math.min(1, tEst / .55); boia = [de[0] + (ate[0] - de[0]) * k, de[1] + (ate[1] - de[1]) * k - Math.sin(k * Math.PI) * 40];
      if (k >= 1) { boia = ate.slice(); respinga(boia[0], boia[1], 8); toca('splash', 1, .6); peixe = sorteia(); espera = rnd(1.8, 4.2); tBelisca = rnd(.8, 1.6); belisca = 0; vai('esperando'); }
    } else if (est === 'esperando') {
      belisca = Math.max(0, belisca - dt * 4); if ((tBelisca -= dt) <= 0 && espera - tEst > .7) { belisca = 1; tBelisca = rnd(.9, 2); aneis.push({ x: boia[0], y: boia[1], t: 0 }); toca('nibble', 1, .5); }
      if (tEst >= espera) { respinga(boia[0], boia[1], 5); toca('bite' + peixe.nivel); vai('mordida'); }
    } else if (est === 'mordida') { if (tEst > 1.15) { recado = t().lento; fala.textContent = recado; boia = null; toca('fugiu'); vai('recado'); } }
    else if (est === 'luta') passoLuta(dt);
    else if (est === 'recado' && tEst > 2.2) vai('parado');
    for (const a of aneis) a.t += dt; aneis = aneis.filter(a => a.t < .9);
    for (const p of gotas) { p.v -= dt; p.vy += 160 * dt; p.x += p.vx * dt; p.y += p.vy * dt; } gotas = gotas.filter(p => p.v > 0);
  }

  /* ---------- desenho ---------- */
  const tensao = () => { if (est !== 'luta') return 0; const f = L.y + L.tr, d = f < L.z ? L.z - f : f > L.z + AREA ? f - L.z - AREA : 0; return lim(d / (BARRA * .4), 0, 1); };
  function pescador() {
    const puxa = ((T0 * (4 + tensao() * 4)) % 2) < 1 ? 'puxar1' : 'puxar2';
    quadro = { carregando: 'preparar', lancando: tEst < .22 ? 'lancar' : 'seguir', esperando: 'esperar', mordida: 'esperar', luta: puxa, mostra: (T0 * 1.5 % 2) < 1 ? 'mostrar' : 'mostrar2' }[est] || 'parado';
    const q = P.quadros[quadro], resp = (est === 'parado' || est === 'esperando') && Math.sin(T0 * 2.2) > .5 ? 1 : 0, pulo = est === 'mostra' && tEst < 1.2 ? -Math.round(Math.abs(Math.sin(tEst * 9)) * 2) : 0;
    const x = TELA[0], y = TELA[1] + pulo, o = P.onde['p_' + quadro];
    if (q.vara) {
      mao = [x + q.mao[0], y + resp + q.mao[1]]; let dx = q.ponta[0] - q.mao[0], dy = q.ponta[1] - q.mao[1], n = Math.hypot(dx, dy);
      let dir0 = [dx / n, dy / n]; ponta = [mao[0] + dir0[0] * VARA, mao[1] + dir0[1] * VARA];
      if (est === 'luta' && boia) { const bx = boia[0] - ponta[0], by = boia[1] - ponta[1], m = Math.hypot(bx, by), f = 5 + tensao() * 7; ponta = [ponta[0] + bx / m * f, ponta[1] + by / m * f]; }
      ponta = ponta.map(Math.round);
    }
    // reflexo na água, em tiras que balançam
    g.globalAlpha = .22; for (let sy = 0; sy < 45; sy += 2) g.drawImage(pecas, o[0], o[1] + 43 - sy, o[2], 2, x + Math.round(Math.sin(T0 * 3 + sy * .6)), 157 - TOPO + sy, o[2], 2); g.globalAlpha = 1;
    // o píer por cima do reflexo
    g.drawImage(cena, 0, P.agua + (148 - 110), 130, 9, 0, 148 - TOPO, 130, 9);
    return () => {
      if (q.vara && q.atras) vara(q, x, y + resp);
      g.drawImage(pecas, o[0], o[1] + 38, o[2], o[3] - 38, x, y + 38, o[2], o[3] - 38); g.drawImage(pecas, o[0], o[1], o[2], 38, x, y + resp, o[2], 38);
      if (q.vara && !q.atras) vara(q, x, y + resp); peca('m_' + quadro, x, y + resp);
      if (est === 'mostra' && resultado) { const f = P.onde['f_' + resultado.p.id], r = q.peixe; peca('f_' + resultado.p.id, x + r[0] + r[2] / 2 - f[2] / 2, y + r[1] + r[3] - f[3] + 3); }
    };
  }
  function vara(q, x, y) {
    const px = (a, b, c) => R(a, b, 1, 1, c), b0 = [x + q.base[0], y + q.base[1]], n = Math.max(Math.abs(mao[0] - b0[0]), Math.abs(mao[1] - b0[1]), 1);
    for (let i = 0; i <= n; i++) { const a = b0[0] + (mao[0] - b0[0]) * i / n, b = b0[1] + (mao[1] - b0[1]) * i / n; px(a, b, '#5a3a1a'); px(a + 1, b, '#31200e'); }
    const len = Math.max(1, Math.hypot(ponta[0] - mao[0], ponta[1] - mao[1])), fl = Math.hypot(q.ponta[0] - q.mao[0], q.ponta[1] - q.mao[1]), arco = q.arco * len / fl + (est === 'luta' ? tensao() * 3 : 0);
    let dx = (ponta[0] - mao[0]) / len, dy = (ponta[1] - mao[1]) / len, nx = dy, ny = -dx; if (ny > 0) { nx = -nx; ny = -ny; }
    const cx = (mao[0] + ponta[0]) / 2 + nx * arco, cy = (mao[1] + ponta[1]) / 2 + ny * arco, N = (len * 1.6 | 0) + 2;
    for (let i = 0; i <= N; i++) { const k = i / N, u = 1 - k, a = u * u * mao[0] + 2 * u * k * cx + k * k * ponta[0], b = u * u * mao[1] + 2 * u * k * cy + k * k * ponta[1]; px(a, b, '#8a5a2a'); if (k < .3) px(a, b + 1, '#9c734a'); }
    if (!q.atras) R(mao[0] - 1, mao[1] + 2, 2, 2, '#a0a0b0');
  }
  function linha() {
    if (!boia || est === 'mostra') return; const afund = est === 'mordida' || est === 'luta', b = [boia[0], boia[1] + (afund ? 3 : -4)], a = ponta, dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2 + (afund ? 0 : Math.min(22, dist * .15)) + (est === 'luta' && !CINZA.matches ? Math.sin(T0 * 55) * (.5 + tensao() * 2.5) : 0);
    g.fillStyle = 'rgba(235,235,245,.75)'; const N = Math.ceil(dist * 1.2); let ux, uy;
    for (let i = 0; i <= N; i++) { const k = i / N, u = 1 - k, x = Math.round(u * u * a[0] + 2 * u * k * cx + k * k * b[0]), y = Math.round(u * u * a[1] + 2 * u * k * cy + k * k * b[1]); if (x === ux && y === uy) continue; g.fillRect(x, y, 1, 1); ux = x; uy = y; }
  }
  function desenhaBoia() {
    if (!boia) return; const o = P.onde.boia; let x = boia[0] - 2, y = boia[1] - 5;
    if (est === 'esperando') y += Math.round(Math.sin(T0 * 3)) + Math.round(belisca * 2);
    if (est === 'luta' && !CINZA.matches) { const a = .5 + Math.min(1, Math.abs(L.v) / 90) * 2; x += Math.sin(T0 * 31) * a; y += Math.sin(T0 * 23) * a * .6; }
    if (est === 'mordida' || est === 'luta') g.drawImage(pecas, o[0], o[1], 5, 3, Math.round(x), Math.round(y + 4), 5, 3); else peca('boia', x, y);
  }
  function exclama() {
    const marcas = peixe.nivel + 1, cor = ['#fff0a0', '#6ad86a', '#5aa8ff'][peixe.nivel], w = 5 + marcas * 4, x = Math.round(PES[0] - w / 2), y = PES[1] - 49 + (CINZA.matches ? 0 : Math.round(Math.sin(T0 * 20) * 1.5));
    R(x, y, w, 14, cor); R(x + 1, y + 1, w - 2, 12, '#1a1020'); for (let i = 0; i < marcas; i++) { R(x + 3 + i * 4, y + 2, 2, 6, cor); R(x + 3 + i * 4, y + 10, 2, 2, cor); }
  }
  function estrela(cx, cy, r, cor) { g.fillStyle = cor; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const a = Math.atan2(y, x) + Math.PI / 2, d = Math.hypot(x, y), m = ((a / (2 * Math.PI) * 5 % 1) + 1) % 1, k = Math.abs(m - .5) * 2; if (d <= r * (.45 + .55 * k)) g.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1); } }
  const barraX = () => Math.round(Math.min(W - 64, Math.max(150, W / 2 - 10)));
  function barra() {
    const l = L, perigo = !l.dentro && l.folga <= 0, calmo = CINZA.matches, bx = barraX() + (perigo && !calmo ? (Math.sin(l.t * 60) > 0 ? 1 : -1) : 0), by = 28, X = bx + 8, Y = by + 18, B = Y + BARRA;
    peca('moldura', bx, by - 10); if (perigo) { g.strokeStyle = '#e05040'; g.lineWidth = 1; g.strokeRect(bx + 5.5, by + 5.5, 47, 179); }
    peca('agua', X, Y); for (let i = 0; i < 34; i++) { const h = Math.round(1.2 + Math.sin(i * .7 + l.t * 5) * 1.2); R(X + i, Y, 1, h + 1, '#9ad8f4'); R(X + i, Y + h + 1, 1, 1, '#d8f4ff'); }
    for (let b = 0; b < 7; b++) { const yy = BARRA - ((l.t * (18 + b % 2 * 9) + b * 37) % BARRA); if (yy > 6) R(X + 2 + b * 29 % 30 + (yy / 6 | 0) % 2, Y + yy, 1, 1, '#a8dcf4'); }
    const zt = Math.round(B - l.z - AREA), cor = perigo ? '#f06048' : l.dentro ? '#7aff80' : '#58c868', pul = .5 + .5 * Math.sin(l.t * 9);
    R(X, zt, 34, AREA, cor, .38 + (l.dentro ? .14 * pul : 0)); R(X, zt, 34, 2, cor, .9); R(X, zt + AREA - 2, 34, 2, cor, .9);
    const o = P.onde['f_' + peixe.id], k = Math.min(1, 30 / o[2], 22 / o[3]), w = Math.round(o[2] * k), h = Math.round(o[3] * k), fy = B - l.y - l.tr, fx = X + 17 - w / 2 + (l.t * 8 | 0) % 2, py = lim(fy - h / 2, Y, B - h);
    if (pegos[peixe.id]) peca('f_' + peixe.id, fx, py, w, h); else g.drawImage(sombra(peixe.id), Math.round(fx), Math.round(py), w, h);
    for (let j = 4; j < 136; j++) { R(X + 2, Y + j, 1, 1, '#fff', .35); if (j % 9 < 5) R(X + 3, Y + j, 1, 1, '#fff', .15); }
    const hp = Math.round(BARRA * l.prog), qx = bx + 46; R(qx - 1, Y - 1, 6, 142, '#5a4a3a'); R(qx, Y, 4, 140, '#0e0604');
    for (let j = 0; j < hp; j++) { const u = j / BARRA, mix = (a, b, v) => a.map((c, i) => Math.round(c + (b[i] - c) * v)); const c = u < .5 ? mix([224, 64, 48], [240, 192, 64], u * 2) : mix([240, 192, 64], [88, 216, 88], u * 2 - 1); R(qx, B - 1 - j, 4, 1, `rgb(${c})`); }
    if (hp > 2) R(qx, B - hp, 4, 1, '#fff');
    if (l.perf) { estrela(bx + 29, by - 1, 4, '#ffe040'); R(bx + 28, by - 2, 1, 1, '#fff8c0'); } else { if (l.quebra < 1) { const q = l.quebra; g.globalAlpha = 1 - q; estrela(bx + 29 - q * 8, by - 1 + q * q * 30, 3, '#999'); estrela(bx + 29 + q * 8, by - 1 + q * q * 30, 3, '#999'); g.globalAlpha = 1; } else estrela(bx + 29, by - 1, 4, '#5a4a40'); }
    const mx = bx + 29, my = by + 177, an = l.t * (l.dentro ? 9 : 1.5), disco = (r, c) => { g.fillStyle = c; for (let y = -r; y <= r; y++) { const m = Math.floor(Math.sqrt(r * r - y * y + .5)); g.fillRect(mx - m, my + y, m * 2 + 1, 1); } };
    disco(7, '#140804'); disco(6, '#c8ccd4'); disco(5, '#9a9ca8'); for (let i = 0; i < 3; i++) for (let r = 1; r < 5; r++) R(mx + Math.cos(an + i * 2.094) * r, my + Math.sin(an + i * 2.094) * r, 1, 1, '#e8eaf0');
    R(mx - 1, my - 1, 3, 3, '#d8a848'); R(mx + Math.cos(an * 1.3) * 9, my + Math.sin(an * 1.3) * 9, 2, 2, '#d8a848');
  }
  const _s = {}; function sombra(id, cor = '#1f2947') { const k = id + cor; if (_s[k]) return _s[k]; const o = P.onde['f_' + id], c = document.createElement('canvas'); c.width = o[2]; c.height = o[3]; const x = c.getContext('2d'); x.drawImage(pecas, o[0], o[1], o[2], o[3], 0, 0, o[2], o[3]); x.globalCompositeOperation = 'source-in'; x.fillStyle = cor; x.fillRect(0, 0, o[2], o[3]); return _s[k] = c; }
  const alturaCartao = r => r.perf ? 144 : 152; // tela estreita: o cartão fica na água, para não tapar o peixe erguido
  function cartao() {
    const r = resultado, nome = t().peixes[r.p.id], larg = Math.min(W - 12, 210), x = Math.round(Math.min(W - larg - 6, Math.max(6, W / 2 - larg / 2 + (W > 400 ? 60 : 0)))), y = W > 400 ? 12 : alturaCartao(r), dizer = [r.p.id === 'dourado' && r.novo ? t().icone : r.novo ? t().novo + ' ' + t().de.replace('{0}', Object.keys(pegos).length) : t().repetido], h = r.perf ? 60 : 46;
    R(x - 2, y - 2, larg + 4, h + 4, '#2a160a'); R(x, y, larg, h, '#94592f'); R(x, y, larg, 2, '#b8743f'); R(x, y, 2, h, '#b8743f'); R(x, y + h - 2, larg, 2, '#6e3f20'); R(x + larg - 2, y, 2, h, '#6e3f20');
    const cx = x + larg / 2; let yy = y + 7; if (r.perf) { meio(t().perfeita, yy, '#ffe066', 'b', '#2a160a', cx); yy += 15; }
    const tam = ` ${r.cm} cm`, w = PX.largura('b', nome) + PX.largura('t', tam); let nx = Math.round(cx - w / 2); letra(nome, nx, yy, '#fdf0d5', 'b', g, '#2a160a'); letra(tam, nx + PX.largura('b', nome) + 4, yy, '#f2d9a8', 't', g, '#2a160a');
    meio(dizer[0], yy + 16, r.novo ? '#9af08a' : '#f2d9a8', 't', '#2a160a', cx);
    if (tEst > .9) meio(t().outra, H - 18, '#fdf0d5', 't', '#1a1020');
  }
  function desenho() {
    g.drawImage(cena, 0, 0, W, P.agua, 0, 0, W, P.agua); const q = CINZA.matches ? 0 : (T0 / .35 | 0) % P.nAgua;
    g.drawImage(cena, 0, P.agua + q * P.altoAgua, W, P.altoAgua, 0, P.agua, W, P.altoAgua);
    if (est === 'esperando' && espera - tEst < 1.6) { const k = lim(1 - (espera - tEst) / 1.6, 0, 1), s = sombra(peixe.id, '#0c2340'); g.globalAlpha = .18 + .3 * k; g.drawImage(s, Math.round(boia[0] + 40 * (1 - k) - s.width + 4), Math.round(boia[1] + 8 - s.height / 2 + 4)); g.globalAlpha = 1; }
    for (const a of aneis) { const r = 2 + a.t * 14; g.fillStyle = `rgba(200,230,250,${.6 * (1 - a.t / .9)})`; for (let i = 0; i < 24; i++) g.fillRect(Math.round(a.x + Math.cos(i / 24 * 6.283) * r), Math.round(a.y + Math.sin(i / 24 * 6.283) * r * .4), 1, 1); }
    const frente = pescador(); desenhaBoia(); frente(); linha(); for (const p of gotas) R(p.x, p.y, 1, 1, '#a8d8f8');
    if (est === 'carregando') { const x = PES[0] - 20, y = PES[1] - 38, h = Math.round(30 * forca); R(x, y, 6, 32, '#1a1020'); R(x + 1, y + 1, 4, 30, '#3a2416'); R(x + 1, y + 31 - h, 4, h, `hsl(${(1 - forca) * 120},85%,52%)`); }
    if (est === 'mordida') exclama(); if (est === 'luta') barra(); if (est === 'mostra' && resultado) cartao();
    const dica = { parado: t().segure, carregando: t().solte, esperando: t().espera, mordida: t().agora, luta: L && L.t < 6 ? t().luta : '', recado }[est];
    if (dica) { const larg = est === 'luta' ? barraX() - 12 : 0, n = linhas('t', dica, larg).length; meio(dica, H - 5 - n * 13, est === 'mordida' ? '#ffe066' : '#fdf0d5', 't', '#1a1020', larg ? barraX() / 2 : 0, larg); } // na luta, ao lado da barra
  }

  /* ---------- a página do Livro: uma fotinho para cada peixe ---------- */
  function desenhaAlbum() {
    if (!pronto) return; const caixa = al.parentElement.clientWidth, cols = caixa < 780 ? 3 : 6, s = cols === 3 ? Math.max(1, Math.min(2.5, Math.floor(caixa / 190 * 2) / 2)) : 2, lw = Math.floor(caixa / s), lins = 6 / cols, lh = lins * 78 + 10, dpr = Math.max(1, Math.round(s * (window.devicePixelRatio || 1)));
    al.width = lw * dpr; al.height = lh * dpr; al.style.width = caixa + 'px'; al.style.height = Math.round(lh * caixa / lw) + 'px'; ga.imageSmoothingEnabled = false; ga.setTransform(dpr, 0, 0, dpr, 0, 0);
    ga.fillStyle = '#f1e3c0'; ga.fillRect(0, 0, lw, lh); ga.fillStyle = '#e3d4b1'; for (let y = 8; y < lh; y += 14) ga.fillRect(0, y, lw, 1);
    const passo = lw / cols; PEIXES.forEach((p, i) => {
      const x = Math.round(passo * (i % cols) + (passo - 56) / 2), y = 8 + (i / cols | 0) * 78 + [0, 2, 1, 2, 0, 1][i], tem = pegos[p.id], f = P.onde['f_' + p.id];
      ga.fillStyle = '#b5a98a'; ga.fillRect(x + 1, y + 1, 56, 66); ga.fillStyle = '#fbf8f0'; ga.fillRect(x, y, 56, 66); ga.fillStyle = 'rgba(244,222,150,.85)'; ga.fillRect(x + 20, y - 3, 16, 6);
      const gr = ga.createLinearGradient(0, y + 3, 0, y + 33); gr.addColorStop(0, tem ? '#3e8ab4' : '#c4bba8'); gr.addColorStop(1, tem ? '#2b627e' : '#87806f'); ga.fillStyle = gr; ga.fillRect(x + 3, y + 3, 50, 30);
      const fx = Math.round(x + 28 - f[2] / 2), fy = Math.round(y + 18 - f[3] / 2); if (tem) peca('f_' + p.id, fx, fy, 0, 0, ga); else ga.drawImage(sombra(p.id, '#6f6660'), fx, fy);
      const ls = PX.quebra('t', tem ? t().peixes[p.id] : '???', 52).slice(0, 2); ls.forEach((l, k) => letra(l, Math.round(x + 28 - PX.largura('t', l) / 2), y + (ls.length > 1 ? 37 : 43) + k * 12, tem ? '#5a3418' : '#8a6a4a', 't', ga));
    });
    al.setAttribute('aria-label', t().album.replace('{0}', PEIXES.filter(p => pegos[p.id]).map(p => t().peixes[p.id]).join(', ') || '0'));
  }

  /* ---------- controles e ciclo ---------- */
  cv.addEventListener('pointerdown', e => { if (!rodando || e.button > 0) return; e.preventDefault(); cv.focus({ preventScroll: true }); try { cv.setPointerCapture(e.pointerId); } catch (_) { } aperta(); });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(ev, () => { if (segura) solta(); });
  // no iPhone, segurar o dedo selecionaria um texto da página e abriria o menu Copiar: o toque na cena é só do jogo
  for (const ev of ['touchstart', 'touchmove', 'touchend']) cv.addEventListener(ev, e => { if (rodando && e.cancelable) e.preventDefault(); }, { passive: false });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('keydown', e => { if (rodando && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) aperta(); } });
  cv.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); solta(); } }); cv.addEventListener('blur', () => { if (segura) solta(); });
  let ant = 0, visivel = true; function quadroA(agora) { if (!rodando) return; const dt = Math.min(.05, (agora - ant) / 1000 || 0); ant = agora; if (visivel) { passo(dt); desenho(); } requestAnimationFrame(quadroA); }
  new IntersectionObserver(e => { visivel = e[0].isIntersecting; }).observe(cv);
  const carrega = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  window.PESCA = { // chamado pelo botão do site
    async comeca() {
      [cena, pecas] = await Promise.all([carrega('pesca/cena.png'), carrega('pesca/pecas.png')]); pronto = rodando = true; comecar.hidden = true; btSom.hidden = false; al.hidden = false; cv.parentElement.classList.add('jogando');
      mede(); rotuloSom(); fala.textContent = t().segure; cv.focus({ preventScroll: true }); new ResizeObserver(() => { if (cv.parentElement.clientWidth !== larguraCaixa) mede(); }).observe(cv.parentElement); ant = performance.now(); requestAnimationFrame(quadroA);
    },
    lingua() { if (!pronto) return; rotuloSom(); desenhaAlbum(); if (!fim.hidden) convite(); },
    _teste: { estado: () => ({ est, peixe: peixe && peixe.id, prog: L && L.prog, z: L && L.z, y: L && L.y + L.tr, pegos, W, S }), aperta, solta, passo: (dt, n) => { for (let i = 0; i < n; i++) passo(dt); desenho(); }, forca: id => { peixe = PEIXES.find(p => p.id === id); }, pausa: p => { rodando = !p; if (!p) requestAnimationFrame(quadroA); } },
  };
})();
