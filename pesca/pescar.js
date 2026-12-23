/* Pesca Pixel: a mini-demo do site. A arte é a do jogo (tools/site/montar_pesca.py) e as regras da pescaria são as do
   FishingMinigame.cs e do Balance.cs, com uma vara um pouco melhor que a inicial. Só carrega quando a pessoa clica. */
(function () {
  'use strict';
  const T = {
    pt: { segure: 'Segure para carregar o arremesso e solte', solte: 'Solte para lançar!', espera: 'Espere o peixe morder...', agora: 'AGORA! Toque para fisgar!',
      luta: 'Segure para subir a barra verde, solte para descer', lento: 'Muito lento! O peixe fugiu.', fugiu: 'O peixe escapou! Tente de novo.', cedo: 'Você recolheu a linha cedo demais.',
      perfeita: 'PESCA PERFEITA!', novo: 'Novo!', repetido: 'Este você já tem!', de: '{0} de 17', icone: 'O peixe do ícone do jogo!', outra: 'Toque para pescar de novo',
      som0: 'Som: desligado', som1: 'Som: ligado', faltam: 'Faltam {0} peixes!', todos: 'Pescou os 17! Faltam {0}.', album: 'Peixes que você já pescou: {0}',
      cozinhar: 'Cozinhar', fogueira: 'Fogueira', balde: 'No balde: {0}', nada: 'nenhum peixe', precisa: 'Precisa: {0}', pronto: 'Pronto: {0}!', voltar: 'Toque fora da placa para voltar', ocupado: 'Termine esta pesca para cozinhar.', pode: 'Dá para cozinhar! Toque na fogueira.', qualquer: 'Toda hora', lendario: 'Lendário!',
      periodos: ['Madrugada', 'Manhã', 'Tarde', 'Noite'], ing: { 0: ['{0} comum', '{0} comuns'], 1: ['{0} incomum', '{0} incomuns'], 2: ['{0} raro', '{0} raros'] },
      pratos: { peixe_frito: ['Peixe Frito', 'Espera menor nos próximos 5 arremessos.'], caldeirada: ['Caldeirada do Pescador', 'Barra verde 15% maior nos próximos 8 arremessos.'], moqueca: ['Moqueca', 'Raros, épicos e lendários aparecem mais nos próximos 8 arremessos.'] },
      peixes: { lambari: 'Lambari', tilapia: 'Tilápia', carpa: 'Carpa', bagre: 'Bagre', koi: 'Carpa Koi Real', dourado: 'Dourado' , piau: 'Piau', tambaqui: 'Tambaqui', acara: 'Acará', peixe_dourado_gordo: 'Kinguio Bolha', carpa_espelho: 'Carpa-Espelho', piaba_lago: 'Piabinha-do-Lago', jundia: 'Jundiá', carpa_lua: 'Carpa-Lua', traira: 'Traíra', carpa_fantasma: 'Carpa-Fantasma', monstro_lago: 'Monstro do Lago'} },
    en: { segure: 'Hold to charge your cast, then let go', solte: 'Let go to cast!', espera: 'Wait for a fish to bite...', agora: 'NOW! Tap to hook it!',
      luta: 'Hold to raise the green bar, let go to lower it', lento: 'Too slow! The fish got away.', fugiu: 'The fish got away! Try again.', cedo: 'You reeled in too early.',
      perfeita: 'PERFECT CATCH!', novo: 'New!', repetido: 'You already have this one!', de: '{0} of 17', icone: 'The fish on the game icon!', outra: 'Tap to fish again',
      som0: 'Sound: off', som1: 'Sound: on', faltam: '{0} fish to go!', todos: 'All 17 caught! {0} to go.', album: 'Fish you have caught: {0}',
      cozinhar: 'Cook', fogueira: 'Campfire', balde: 'In the bucket: {0}', nada: 'no fish', precisa: 'Needs: {0}', pronto: '{0} is ready!', voltar: 'Tap outside the sign to go back', ocupado: 'Finish this catch to cook.', pode: 'You can cook! Tap the campfire.', qualquer: 'Any time', lendario: 'Legendary!',
      periodos: ['Late Night', 'Morning', 'Afternoon', 'Night'], ing: { 0: ['{0} common', '{0} common'], 1: ['{0} uncommon', '{0} uncommon'], 2: ['{0} rare', '{0} rare'] },
      pratos: { peixe_frito: ['Fried Fish', 'Shorter wait for the next 5 casts.'], caldeirada: ["Angler's Fish Stew", '15% bigger green bar for the next 8 casts.'], moqueca: ['Moqueca', 'Rare, epic and legendary fish show up more for the next 8 casts.'] },
      peixes: { lambari: 'Lambari', tilapia: 'Tilapia', carpa: 'Carp', bagre: 'Catfish', koi: 'Royal Koi', dourado: 'Golden Dorado' , piau: 'Piau', tambaqui: 'Tambaqui', acara: 'Acará', peixe_dourado_gordo: 'Bubble-Eye Goldfish', carpa_espelho: 'Mirror Carp', piaba_lago: 'Lake Piaba', jundia: 'Jundiá', carpa_lua: 'Moon Carp', traira: 'Trahira', carpa_fantasma: 'Ghost Carp', monstro_lago: 'Lake Monster'} },
    es: { segure: 'Mantén para cargar el lance y suelta', solte: '¡Suelta para lanzar!', espera: 'Espera a que pique un pez...', agora: '¡AHORA! ¡Toca para clavar!',
      luta: 'Mantén para subir la barra verde, suelta para bajarla', lento: '¡Muy lento! El pez se escapó.', fugiu: '¡El pez se escapó! Prueba otra vez.', cedo: 'Recogiste el sedal demasiado pronto.',
      perfeita: '¡PESCA PERFECTA!', novo: '¡Nuevo!', repetido: '¡Este ya lo tienes!', de: '{0} de 17', icone: '¡El pez del icono del juego!', outra: 'Toca para pescar otra vez',
      som0: 'Sonido: no', som1: 'Sonido: sí', faltam: '¡Faltan {0} peces!', todos: '¡Los 17! Faltan {0}.', album: 'Peces que ya pescaste: {0}',
      cozinhar: 'Cocinar', fogueira: 'Fogata', balde: 'En el cubo: {0}', nada: 'ningún pez', precisa: 'Necesita: {0}', pronto: '¡Listo: {0}!', voltar: 'Toca fuera del cartel para volver', ocupado: 'Termina esta pesca para cocinar.', pode: '¡Ya puedes cocinar! Toca la fogata.', qualquer: 'Siempre', lendario: '¡Legendario!',
      periodos: ['Madrugada', 'Mañana', 'Tarde', 'Noche'], ing: { 0: ['{0} común', '{0} comunes'], 1: ['{0} poco común', '{0} poco comunes'], 2: ['{0} raro', '{0} raros'] },
      pratos: { peixe_frito: ['Pescado Frito', 'Espera menor en los próximos 5 lanzamientos.'], caldeirada: ['Caldereta del Pescador', 'Barra verde un 15% mayor en los próximos 8 lanzamientos.'], moqueca: ['Moqueca', 'Raros, épicos y legendarios aparecen más en los próximos 8 lanzamientos.'] },
      peixes: { lambari: 'Lambari', tilapia: 'Tilapia', carpa: 'Carpa', bagre: 'Bagre', koi: 'Koi Real', dourado: 'Dorado' , piau: 'Piau', tambaqui: 'Tambaquí', acara: 'Acará', peixe_dourado_gordo: 'Pez Dorado Burbuja', carpa_espelho: 'Carpa Espejo', piaba_lago: 'Piabita del Lago', jundia: 'Jundiá', carpa_lua: 'Carpa Luna', traira: 'Tararira', carpa_fantasma: 'Carpa Fantasma', monstro_lago: 'Monstruo del Lago'} },
    fr: { segure: 'Maintiens pour charger le lancer, puis lâche', solte: 'Lâche pour lancer !', espera: 'Attends une touche...', agora: 'MAINTENANT ! Touche pour ferrer !',
      luta: 'Maintiens pour monter la barre verte, lâche pour descendre', lento: "Trop lent ! Le poisson s'est enfui.", fugiu: "Le poisson s'est échappé ! Réessaie.", cedo: 'Tu as remonté la ligne trop tôt.',
      perfeita: 'PÊCHE PARFAITE !', novo: 'Nouveau !', repetido: 'Tu as déjà celui-ci !', de: '{0} sur 17', icone: "Le poisson de l'icône du jeu !", outra: 'Touche pour repêcher',
      som0: 'Son : non', som1: 'Son : oui', faltam: 'Encore {0} poissons !', todos: 'Les 17 ! Encore {0}.', album: 'Poissons déjà pêchés : {0}',
      cozinhar: 'Cuisiner', fogueira: 'Feu de camp', balde: 'Dans le seau : {0}', nada: 'aucun poisson', precisa: 'Il faut : {0}', pronto: 'Prêt : {0} !', voltar: 'Touche hors du panneau pour revenir', ocupado: 'Finis cette prise pour cuisiner.', pode: 'Tu peux cuisiner ! Touche le feu de camp.', qualquer: 'Toujours', lendario: 'Légendaire !',
      periodos: ['Nuit', 'Matin', 'Après-midi', 'Soir'], ing: { 0: ['{0} commun', '{0} communs'], 1: ['{0} peu commun', '{0} peu communs'], 2: ['{0} rare', '{0} rares'] },
      pratos: { peixe_frito: ['Poisson Frit', 'Attente plus courte pour les 5 prochains lancers.'], caldeirada: ['Bouillabaisse du Pêcheur', 'Barre verte 15 % plus grande pour les 8 prochains lancers.'], moqueca: ['Moqueca', 'Les rares, épiques et légendaires viennent plus souvent pendant les 8 prochains lancers.'] },
      peixes: { lambari: 'Lambari', tilapia: 'Tilapia', carpa: 'Carpe', bagre: 'Poisson-chat', koi: 'Koï Royale', dourado: 'Dorado' , piau: 'Piau', tambaqui: 'Tambaqui', acara: 'Acará', peixe_dourado_gordo: 'Poisson Rouge Bulle', carpa_espelho: 'Carpe Miroir', piaba_lago: 'Petite Piaba du Lac', jundia: 'Jundiá', carpa_lua: 'Carpe Lune', traira: 'Trahira', carpa_fantasma: 'Carpe Fantôme', monstro_lago: 'Monstre du Lac'} },
  };
  const t = () => T[(document.documentElement.lang || 'en').slice(0, 2)] || T.en;
  const TOTAL = 676;
  // os peixes do Lago na demo: r = raridade (0 comum ... 4 lendário), per = período do jogo (0 madrugada, 1 manhã, 2 tarde, 3 noite; -1 qualquer hora),
  // dif, padrão e tamanhos do fish.json. O Dourado é do Rio e aparece de visita (é o peixe do ícone).
  const PEIXES = [
    { id: 'tilapia', r: 0, per: 1, dif: 25, padrao: 'calmo', cm: [15, 35] }, { id: 'piau', r: 1, per: 1, dif: 42, padrao: 'saltitante', cm: [15, 35] },
    { id: 'tambaqui', r: 2, per: 1, dif: 62, padrao: 'mergulhador', cm: [40, 90] }, { id: 'koi', r: 2, per: 1, dif: 60, padrao: 'erratico', cm: [40, 80] },
    { id: 'acara', r: 0, per: 2, dif: 22, padrao: 'calmo', cm: [10, 22] }, { id: 'peixe_dourado_gordo', r: 1, per: 2, dif: 35, padrao: 'flutuador', cm: [8, 15] },
    { id: 'carpa_espelho', r: 2, per: 2, dif: 62, padrao: 'mergulhador', cm: [40, 85] }, { id: 'dourado', r: 2, per: -1, dif: 65, padrao: 'saltitante', cm: [40, 90] },
    { id: 'carpa', r: 0, per: 3, dif: 30, padrao: 'mergulhador', cm: [30, 70] }, { id: 'piaba_lago', r: 0, per: 3, dif: 12, padrao: 'saltitante', cm: [4, 9] },
    { id: 'jundia', r: 1, per: 3, dif: 40, padrao: 'mergulhador', cm: [25, 50] }, { id: 'carpa_lua', r: 2, per: 3, dif: 64, padrao: 'flutuador', cm: [40, 85] },
    { id: 'lambari', r: 0, per: 0, dif: 15, padrao: 'calmo', cm: [6, 14] }, { id: 'bagre', r: 1, per: 0, dif: 40, padrao: 'mergulhador', cm: [25, 60] },
    { id: 'traira', r: 1, per: 0, dif: 50, padrao: 'rapido', cm: [20, 50] }, { id: 'carpa_fantasma', r: 3, per: 0, dif: 78, padrao: 'erratico', cm: [50, 95] },
    { id: 'monstro_lago', r: 4, per: 0, dif: 90, padrao: 'mergulhador', cm: [150, 300] }];
  for (const p of PEIXES) p.nivel = Math.min(2, p.r);   // quantas exclamações na mordida
  const N = PEIXES.length, PESO = [60, 25, 10, 4, 2];   // Balance.RarityWeight
  // receitas do jogo (aqui a Moqueca leva peixes do Lago); o efeito vale por "usos" arremessos
  const PRATOS = [{ id: 'peixe_frito', pede: { 0: 2 }, efeito: 'espera', usos: 5 }, { id: 'caldeirada', pede: { 0: 2, 1: 1 }, efeito: 'zona', usos: 8 },
    { id: 'moqueca', pede: { 0: 1, 1: 2 }, efeito: 'sorte', usos: 8 }];
  const HORA_S = 15;   // segundos reais por hora do jogo: o dia inteiro em 6 minutos
  const PADRAO = { calmo: [.7, 60, 160, .6, 0, 0, 0], rapido: [1.4, 140, 500, .85, 0, 0, 0], flutuador: [1, 90, 300, .7, 1, 0, .5], erratico: [1.8, 95, 600, .9, 4, 0, 0], saltitante: [.9, 80, 300, .6, 0, .8, 0], mergulhador: [1, 100, 350, .8, 0, .25, -.5] };
  const H = 236, TOPO = 34, PES = [100, 150 - TOPO], TELA = [PES[0] - 18, PES[1] - 45], BARRA = 140, AREA = 42, VARA = 24;
  const CINZA = matchMedia('(prefers-reduced-motion: reduce)');

  const cv = document.getElementById('pesca'), G0 = cv.getContext('2d', { alpha: false }); let g = G0;
  // camadas para pintar o pescador com a luz da hora (como o jogo faz com o _light do FishingWorld)
  const cam = document.createElement('canvas'), gc = cam.getContext('2d'), cam2 = document.createElement('canvas'), gc2 = cam2.getContext('2d');
  const al = document.getElementById('pesca-album'), ga = al.getContext('2d');
  const comecar = document.getElementById('pesca-comecar'), btSom = document.getElementById('pesca-som'), btFogo = document.getElementById('pesca-cozinhar'), fim = document.getElementById('pesca-fim'), fala = document.getElementById('pesca-fala');
  const P = PESCA_PECAS; let cena, pecas, W = 480, S = 2, pronto = false, rodando = false, larguraCaixa = 0;

  /* ---------- tela: pontos inteiros do aparelho, para a pixel art ficar nítida ---------- */
  function mede() {
    const caixa = larguraCaixa = cv.parentElement.clientWidth, dpr = window.devicePixelRatio || 1, D = Math.round(caixa * dpr);
    S = Math.max(1, Math.ceil(D / (caixa < 560 ? 262 : 480))); W = Math.max(200, Math.floor(D / S));
    cv.width = cam.width = cam2.width = W; cv.height = cam.height = cam2.height = H; cv.style.width = caixa + 'px'; cv.style.height = Math.round(H * caixa / W) + 'px';
    desenhaAlbum(); desenho();
  }
  const R = (x, y, w, h, c, a) => { if (a !== undefined) g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); if (a !== undefined) g.globalAlpha = 1; };
  function peca(n, x, y, w, h, ctx) { const o = P.onde[n]; if (o) (ctx || g).drawImage(pecas, o[0], o[1], o[2], o[3], Math.round(x), Math.round(y), w || o[2], h || o[3]); }
  function desenhaPrato(id, x, y, z) { const o = P.onde['d_' + id], liso = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false; peca('d_' + id, x, y, o[2] * z, o[3] * z); g.imageSmoothingEnabled = liso; }   // ampliado sem borrar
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
  function rotuloFogo() { PX.poeTexto(btFogo.querySelector('[data-px]'), t().cozinhar); PX.desenha(btFogo.querySelector('[data-px]')); }
  btSom.addEventListener('click', () => { som = !som; if (som && !ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); fazSons(); } if (ac) ac.resume(); rotuloSom(); toca('bite0'); cv.focus({ preventScroll: true }); });

  /* ---------- estado ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a), lim = (v, a, b) => Math.min(b, Math.max(a, v));
  let est = 'parado', T0 = 0, tEst = 0, segura = false, forca = 0, dir = 1, boia = null, de, ate, peixe, espera, belisca, tBelisca, quadro = 'parado', ponta = [0, 0], mao = [0, 0];
  let L = null, resultado = null, recado = '', aneis = [], gotas = [], seguidas = 0; const pegos = {};
  let hora = 9, cozinha = null, prato = null, efeito = null, cozinhou = false, faixa = null; const balde = [0, 0, 0];
  const periodo = h => h < 6 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3;
  // a cena e a luz de cada hora: as quatro cenas tiradas do jogo, misturadas nas passagens
  const CHAVES = [[0, 'noite'], [4.5, 'noite'], [6, 'amanhecer'], [7.5, 'dia'], [16.5, 'dia'], [18.7, 'por'], [20.5, 'noite'], [24, 'noite']];
  function mistura() { let i = 0; while (i < CHAVES.length - 2 && hora >= CHAVES[i + 1][0]) i++; const [ha, a] = CHAVES[i], [hb, b] = CHAVES[i + 1], k = lim((hora - ha) / (hb - ha), 0, 1);
    return { a, b, k, luz: P.luz[a].map((v, j) => v + (P.luz[b][j] - v) * k) }; }
  let mx = { a: 'dia', b: 'dia', k: 0, luz: [1, 1, 1] };
  function vai(e) { est = e; tEst = 0; const f = { parado: t().segure, esperando: t().espera, mordida: t().agora, luta: t().luta }[e]; if (f && e !== 'parado') fala.textContent = f; }
  function sorteia() {
    const n = Object.keys(pegos).length, per = periodo(hora), aqui = PEIXES.filter(p => p.per === per || p.per === -1);
    if (n === 0) { const f = aqui.filter(p => p.r === 0); return f[Math.random() * f.length | 0]; }   // o primeiro é sempre um peixe fácil
    const lista = aqui.map(p => [p, PESO[p.r] * (pegos[p.id] ? .5 : n >= N - 3 ? 5 : n >= 2 ? 2.5 : 1) * (n < 3 && p.dif >= 60 ? 0 : 1) * (efeito === 'sorte' && p.r >= 2 ? 2 : 1)]);
    let s = Math.random() * lista.reduce((a, b) => a + b[1], 0);
    for (const [p, w] of lista) if ((s -= w) <= 0) return p; return lista[0][0];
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
    efeito = prato ? PRATOS.find(r => r.id === prato.id).efeito : null; if (prato && --prato.usos <= 0) prato = null;
  }
  function respinga(x, y, n) { for (let i = 0; i < n; i++) gotas.push({ x, y, vx: rnd(-26, 26), vy: rnd(-60, -18), v: rnd(.35, .7) }); aneis.push({ x, y, t: 0 }); }
  function comecaLuta() {
    const d = lim(peixe.dif / 100, .05, 1), p = PADRAO[peixe.padrao];
    const area = Math.round(AREA * (efeito === 'zona' ? 1.15 : 1)); L = { area, d, p, z: 0, vz: 0, y: area / 2, v: 0, alvo: AREA / 2, troca: .5, terco: 0, parado: 0, prog: .34, folga: .9, perf: true, quebra: -1, t: 0, tr: 0, tic: 0, dentro: true };
    vai('luta'); toca('nibble');
  }
  function passoLuta(dt) {
    const l = L, [taxa0, vel0, ace0, amp0, trem0, pulo, vies] = l.p, d = l.d; l.t += dt;
    l.vz += (segura ? 430 : -360) * dt; if ((segura && l.vz < 0) || (!segura && l.vz > 0)) l.vz *= Math.max(0, 1 - 1.4 * dt);
    l.vz = lim(l.vz, -190, 190); l.z += l.vz * dt;
    if (l.z < 0) { l.z = 0; l.vz = l.vz < -40 ? -l.vz * .45 : 0; } if (l.z > BARRA - l.area) { l.z = BARRA - l.area; if (l.vz > 0) l.vz *= -.2; }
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
    const f = l.y + l.tr; l.dentro = f >= l.z && f <= l.z + l.area; if (l.folga > 0) l.folga -= dt;
    if (l.dentro) { l.prog += .17 * dt; if ((l.tic -= dt) <= 0) { toca('tick', .8 + l.prog * .7, .35); l.tic = .11; } }
    else if (l.folga <= 0) { l.prog -= .21 * .82 * dt; if (l.perf) { l.quebra = 0; toca('estrela', 1, .5); } l.perf = false; }
    if (l.quebra >= 0) l.quebra += dt;
    if (l.prog >= 1) pegou(l.perf); else if (l.prog <= 0) { recado = t().fugiu; fala.textContent = recado; boia = null; seguidas = 0; toca('fugiu'); vai('recado'); }
  }
  function pegou(perf) {
    const novo = !pegos[peixe.id], cm = Math.round(rnd(peixe.cm[0], peixe.cm[1])); pegos[peixe.id] = (pegos[peixe.id] || 0) + 1; if (peixe.r <= 2) balde[peixe.r]++; respinga(boia[0], boia[1], 14); boia = null; resultado = { p: peixe, novo, perf, cm };
    toca(novo ? 'novo' : 'pegou'); vai('mostra'); const n = Object.keys(pegos).length;
    fala.textContent = `${perf ? t().perfeita + ' ' : ''}${t().peixes[peixe.id]}, ${cm} cm. ${novo ? t().novo + ' ' + t().de.replace('{0}', n) : t().repetido}`;
    desenhaAlbum(); if (n >= 3) convite();
  }
  function convite() {
    const n = Object.keys(pegos).length, h = fim.querySelector('h3'); fim.hidden = false;
    PX.poeTexto(h, (n >= N ? t().todos : t().faltam).replace('{0}', TOTAL - n)); fim.querySelectorAll('[data-px]').forEach(PX.desenha);
  }

  /* ---------- simulação ---------- */
  function passo(dt) {
    T0 += dt; tEst += dt; if (faixa) faixa.t += dt;
    const antes = periodo(hora); hora = (hora + dt / HORA_S) % 24; mx = mistura();
    if (periodo(hora) !== antes) { faixa = { txt: t().periodos[periodo(hora)], t: 0 }; if (est === 'parado') fala.textContent = faixa.txt; }
    if (est === 'carregando') { forca += dir * 1.4 * dt; if (forca >= 1) { forca = 1; dir = -1; } else if (forca <= 0) { forca = 0; dir = 1; } }
    else if (est === 'lancando') {
      const k = Math.min(1, tEst / .55); boia = [de[0] + (ate[0] - de[0]) * k, de[1] + (ate[1] - de[1]) * k - Math.sin(k * Math.PI) * 40];
      if (k >= 1) { boia = ate.slice(); respinga(boia[0], boia[1], 8); toca('splash', 1, .6); peixe = sorteia(); espera = rnd(1.8, 4.2) * (efeito === 'espera' ? .5 : 1); tBelisca = rnd(.8, 1.6); belisca = 0; vai('esperando'); }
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
  const tensao = () => { if (est !== 'luta') return 0; const f = L.y + L.tr, d = f < L.z ? L.z - f : f > L.z + L.area ? f - L.z - L.area : 0; return lim(d / (BARRA * .4), 0, 1); };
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
    tingido(() => { g.globalAlpha = .22; for (let sy = 0; sy < 45; sy += 2) g.drawImage(pecas, o[0], o[1] + 43 - sy, o[2], 2, x + Math.round(Math.sin(T0 * 3 + sy * .6)), 157 - TOPO + sy, o[2], 2); g.globalAlpha = 1; });
    // o píer por cima do reflexo
    doCena(0, P.agua + (148 - 110), 130, 9, 0, 148 - TOPO); fogueira();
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
    const zt = Math.round(B - l.z - l.area), cor = perigo ? '#f06048' : l.dentro ? '#7aff80' : '#58c868', pul = .5 + .5 * Math.sin(l.t * 9);
    R(X, zt, 34, l.area, cor, .38 + (l.dentro ? .14 * pul : 0)); R(X, zt, 34, 2, cor, .9); R(X, zt + l.area - 2, 34, 2, cor, .9);
    const o = P.onde['f_' + peixe.id], k = Math.min(1, 30 / o[2], 22 / o[3]), w = Math.round(o[2] * k), h = Math.round(o[3] * k), fy = B - l.y - l.tr, fx = X + 17 - w / 2 + (l.t * 8 | 0) % 2, py = lim(fy - h / 2, Y, B - h);
    if (pegos[peixe.id]) peca('f_' + peixe.id, fx, py, w, h); else g.drawImage(sombra(peixe.id), Math.round(fx), Math.round(py), w, h);
    for (let j = 4; j < 136; j++) { R(X + 2, Y + j, 1, 1, '#fff', .35); if (j % 9 < 5) R(X + 3, Y + j, 1, 1, '#fff', .15); }
    const hp = Math.round(BARRA * l.prog), qx = bx + 46; R(qx - 1, Y - 1, 6, 142, '#5a4a3a'); R(qx, Y, 4, 140, '#0e0604');
    for (let j = 0; j < hp; j++) { const u = j / BARRA, mix = (a, b, v) => a.map((c, i) => Math.round(c + (b[i] - c) * v)); const c = u < .5 ? mix([224, 64, 48], [240, 192, 64], u * 2) : mix([240, 192, 64], [88, 216, 88], u * 2 - 1); R(qx, B - 1 - j, 4, 1, `rgb(${c})`); }
    if (hp > 2) R(qx, B - hp, 4, 1, '#fff');
    if (l.perf) { estrela(bx + 29, by + 1, 4, '#ffe040'); R(bx + 28, by, 1, 1, '#fff8c0'); } else { if (l.quebra < 1) { const q = l.quebra; g.globalAlpha = 1 - q; estrela(bx + 29 - q * 8, by + 1 + q * q * 30, 3, '#999'); estrela(bx + 29 + q * 8, by + 1 + q * q * 30, 3, '#999'); g.globalAlpha = 1; } else estrela(bx + 29, by + 1, 4, '#5a4a40'); }
    const mx = bx + 29, my = by + 177, an = l.t * (l.dentro ? 9 : 1.5), disco = (r, c) => { g.fillStyle = c; for (let y = -r; y <= r; y++) { const m = Math.floor(Math.sqrt(r * r - y * y + .5)); g.fillRect(mx - m, my + y, m * 2 + 1, 1); } };
    disco(7, '#140804'); disco(6, '#c8ccd4'); disco(5, '#9a9ca8'); for (let i = 0; i < 3; i++) for (let r = 1; r < 5; r++) R(mx + Math.cos(an + i * 2.094) * r, my + Math.sin(an + i * 2.094) * r, 1, 1, '#e8eaf0');
    R(mx - 1, my - 1, 3, 3, '#d8a848'); R(mx + Math.cos(an * 1.3) * 9, my + Math.sin(an * 1.3) * 9, 2, 2, '#d8a848');
  }
  const _s = {}; function sombra(id, cor = '#1f2947') { const k = id + cor; if (_s[k]) return _s[k]; const o = P.onde['f_' + id], c = document.createElement('canvas'); c.width = o[2]; c.height = o[3]; const x = c.getContext('2d'); x.drawImage(pecas, o[0], o[1], o[2], o[3], 0, 0, o[2], o[3]); x.globalCompositeOperation = 'source-in'; x.fillStyle = cor; x.fillRect(0, 0, o[2], o[3]); return _s[k] = c; }
  const alturaCartao = r => r.perf ? 144 : 152; // tela estreita: o cartão fica na água, para não tapar o peixe erguido
  function cartao() {
    const r = resultado, nome = t().peixes[r.p.id], larg = Math.min(W - 12, 210), x = Math.round(Math.min(W - larg - 6, Math.max(6, W / 2 - larg / 2 + (W > 400 ? 60 : 0)))), y = W > 400 ? 12 : alturaCartao(r), dizer = [r.p.id === 'dourado' && r.novo ? t().icone : r.p.r === 4 && r.novo ? t().lendario + ' ' + t().de.replace('{0}', Object.keys(pegos).length) : r.novo ? t().novo + ' ' + t().de.replace('{0}', Object.keys(pegos).length) : t().repetido], h = r.perf ? 60 : 46;
    R(x - 2, y - 2, larg + 4, h + 4, '#2a160a'); R(x, y, larg, h, '#94592f'); R(x, y, larg, 2, '#b8743f'); R(x, y, 2, h, '#b8743f'); R(x, y + h - 2, larg, 2, '#6e3f20'); R(x + larg - 2, y, 2, h, '#6e3f20');
    const cx = x + larg / 2; let yy = y + 7; if (r.perf) { meio(t().perfeita, yy, '#ffe066', 'b', '#2a160a', cx); yy += 15; }
    const tam = ` ${r.cm} cm`, w = PX.largura('b', nome) + PX.largura('t', tam); let nx = Math.round(cx - w / 2); letra(nome, nx, yy, '#fdf0d5', 'b', g, '#2a160a'); letra(tam, nx + PX.largura('b', nome) + 4, yy, '#f2d9a8', 't', g, '#2a160a');
    meio(dizer[0], yy + 16, r.novo ? '#9af08a' : '#f2d9a8', 't', '#2a160a', cx);
    if (tEst > .9) meio(t().outra, H - 18, '#fdf0d5', 't', '#1a1020');
  }
  function desenho() {
    const q = CINZA.matches ? 0 : (T0 / .35 | 0) % P.nAgua; doCena(0, 0, W, P.agua, 0, 0); doCena(0, P.agua + q * P.altoAgua, W, P.altoAgua, 0, P.agua);
    if (est === 'esperando' && espera - tEst < 1.6) { const k = lim(1 - (espera - tEst) / 1.6, 0, 1), s = sombra(peixe.id, '#0c2340'); g.globalAlpha = .18 + .3 * k; g.drawImage(s, Math.round(boia[0] + 40 * (1 - k) - s.width + 4), Math.round(boia[1] + 8 - s.height / 2 + 4)); g.globalAlpha = 1; }
    for (const a of aneis) { const r = 2 + a.t * 14; g.fillStyle = `rgba(200,230,250,${.6 * (1 - a.t / .9)})`; for (let i = 0; i < 24; i++) g.fillRect(Math.round(a.x + Math.cos(i / 24 * 6.283) * r), Math.round(a.y + Math.sin(i / 24 * 6.283) * r * .4), 1, 1); }
    const frente = pescador(); tingido(() => { desenhaBoia(); frente(); linha(); }); for (const p of gotas) R(p.x, p.y, 1, 1, '#a8d8f8');
    if (est === 'carregando') { const x = PES[0] - 20, y = PES[1] - 38, h = Math.round(30 * forca); R(x, y, 6, 32, '#1a1020'); R(x + 1, y + 1, 4, 30, '#3a2416'); R(x + 1, y + 31 - h, 4, h, `hsl(${(1 - forca) * 120},85%,52%)`); }
    relogio(); if (est === 'mordida') exclama(); if (est === 'luta') barra(); if (est === 'mostra' && resultado) cartao(); if (faixa) mostraFaixa();
    if (cozinha) { painel(); return; }
    const dica = { parado: podeAlgum() && !cozinhou && (T0 % 6) < 3 ? t().pode : t().segure, carregando: t().solte, esperando: t().espera, mordida: t().agora, luta: L && L.t < 6 ? t().luta : '', recado }[est];
    if (dica) { const larg = est === 'luta' ? barraX() - 12 : 0, n = linhas('t', dica, larg).length; meio(dica, H - 5 - n * 13, est === 'mordida' ? '#ffe066' : '#fdf0d5', 't', '#1a1020', larg ? barraX() / 2 : 0, larg); } // na luta, ao lado da barra
  }


  /* ---------- a hora do dia: duas cenas misturadas e o pescador com a luz da hora ---------- */
  function doCena(sx, sy, w, h, dx, dy) {
    g.drawImage(cena, sx, P.cenas[mx.a] + sy, w, h, dx, dy, w, h);
    if (mx.k > 0 && mx.b !== mx.a) { g.globalAlpha = mx.k; g.drawImage(cena, sx, P.cenas[mx.b] + sy, w, h, dx, dy, w, h); g.globalAlpha = 1; }
  }
  function tingido(fn) {
    if (mx.luz.every(v => v > .995)) { fn(); return; }
    gc.clearRect(0, 0, W, H); const g0 = g; g = gc; fn(); g = g0; gc2.clearRect(0, 0, W, H); gc2.drawImage(cam, 0, 0);
    gc.globalCompositeOperation = 'multiply'; gc.fillStyle = `rgb(${mx.luz.map(v => Math.round(v * 255))})`; gc.fillRect(0, 0, W, H);
    gc.globalCompositeOperation = 'destination-in'; gc.drawImage(cam2, 0, 0); gc.globalCompositeOperation = 'source-over'; g.drawImage(cam, 0, 0);
  }
  const FOGO = [22, PES[1] - 19];   // a fogueira no píer, à esquerda da placa
  function fogueira() {
    const [x, y] = FOGO, noite = 1 - mx.luz[0];
    if (noite > .1) { const gr = g.createRadialGradient(x + 8, y + 12, 1, x + 8, y + 12, 26); gr.addColorStop(0, `rgba(255,170,70,${.32 * noite})`); gr.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = gr; g.fillRect(x - 20, y - 14, 56, 52); }
    peca('o_fogueira', x, y);
    if (!CINZA.matches && (T0 * 8 | 0) % 3 === 0) R(x + 6 + (T0 * 31 | 0) % 4, y + 3 + (T0 * 17 | 0) % 3, 1, 1, '#ffe080');
    if (podeAlgum()) for (let i = 0; i < 3; i++) { const k = (T0 * .7 + i / 3) % 1; R(x + 7 + Math.round(Math.sin(k * 9 + i) * 2), y - 2 - k * 12, 1, 1, '#ffffff', .8 * (1 - k)); }   // fumacinha: dá para cozinhar
  }
  const naFogueira = (px, py) => px >= FOGO[0] - 8 && px <= FOGO[0] + 24 && py >= FOGO[1] - 14 && py <= FOGO[1] + 24;
  function relogio() {
    const hh = hora | 0, mm = (hora % 1) * 60 / 10 | 0, txt = `${String(hh).padStart(2, '0')}:${mm}0 ${t().periodos[periodo(hora)]}`, w = PX.largura('t', txt) + 18;
    R(4, 4, w, 14, '#1a1020', .55); const dia = hora >= 6 && hora < 19;
    if (dia) { R(8, 8, 5, 5, '#ffd84a'); R(9, 7, 3, 7, '#ffd84a'); R(7, 9, 7, 3, '#ffd84a'); } else ['.###', '##..', '#...', '#...', '##..', '.###'].forEach((l, j) => { for (let i = 0; i < 4; i++) if (l[i] === '#') R(8 + i, 7 + j, 1, 1, '#f2ecd0'); });
    letra(txt, 18, 6, '#fdf0d5', 't');
    if (prato) { const o = P.onde['d_' + prato.id]; R(4, 20, o[2] + 26, o[3] + 4, '#1a1020', .55); desenhaPrato(prato.id, 6, 22, 1); letra('x' + prato.usos, 9 + o[2], 22 + Math.round(o[3] / 2) - 5, '#ffe066', 't'); }
  }
  function mostraFaixa() {
    if (faixa.t > 2.6) { faixa = null; return; } const a = faixa.t < .3 ? faixa.t / .3 : faixa.t > 2 ? (2.6 - faixa.t) / .6 : 1;
    g.globalAlpha = a;
    if (faixa.prato) {   // o prato pronto, grande, numa plaquinha escura (como os avisos do jogo)
      const o = P.onde['d_' + faixa.prato], z = 3, bw = Math.max(PX.largura('b', faixa.txt), o[2] * z) + 20, bx = Math.round(W / 2 - bw / 2);
      R(bx, 29, bw, 76, '#1a1020', .7); R(bx, 29, bw, 1, '#ffe066', .6); R(bx, 104, bw, 1, '#ffe066', .6);
      desenhaPrato(faixa.prato, Math.round(W / 2 - o[2] * z / 2), 52 - Math.round(Math.abs(Math.sin(faixa.t * 5)) * (faixa.t < 1 ? 3 : 0)), z);
    }
    meio(faixa.txt, 36, '#ffe066', 'b', '#1a1020');
    g.globalAlpha = 1;
  }

  /* ---------- a fogueira: cozinhar com os peixes do balde (receitas do jogo) ---------- */
  const podeFazer = pr => Object.entries(pr.pede).every(([r, q]) => balde[r] >= q);
  const podeAlgum = () => PRATOS.some(podeFazer);
  const ingrediente = (r, q) => t().ing[r][q > 1 ? 1 : 0].replace('{0}', q);
  const noBalde = () => balde.map((q, r) => q ? ingrediente(r, q) : '').filter(Boolean).join(', ') || t().nada;
  function abreCozinha() {
    if (cozinha) { cozinha = null; return; }
    if (!(est === 'parado' || est === 'recado' || (est === 'mostra' && tEst > .5))) { fala.textContent = t().ocupado; return; }
    if (est !== 'parado') { resultado = null; boia = null; vai('parado'); }
    cozinha = { sel: Math.max(0, PRATOS.findIndex(podeFazer)), rows: [], caixa: [0, 0, 0, 0] }; segura = false;
    fala.textContent = `${t().fogueira}. ${t().balde.replace('{0}', noBalde())}. ` + PRATOS.map(pr => `${t().pratos[pr.id][0]}: ${t().pratos[pr.id][1]} ${t().precisa.replace('{0}', Object.entries(pr.pede).map(([r, q]) => ingrediente(r, q)).join(', '))}.`).join(' ');
  }
  function cozinhar(i) {
    const pr = PRATOS[i]; if (!podeFazer(pr)) { toca('fugiu', 1.5, .3); return; }
    for (const [r, q] of Object.entries(pr.pede)) balde[r] -= q; prato = { id: pr.id, usos: pr.usos }; cozinhou = true; cozinha = null; toca('novo', 1.2);
    faixa = { txt: t().pronto.replace('{0}', t().pratos[pr.id][0]), t: 0, prato: pr.id }; fala.textContent = faixa.txt + ' ' + t().pratos[pr.id][1];
  }
  function painel() {
    const larg = Math.min(W - 10, 320), x = Math.round((W - larg) / 2), y = 5, h = H - 10, cx = x + larg / 2;
    R(0, 0, W, H, '#0a0610', .45); R(x - 2, y - 2, larg + 4, h + 4, '#2a160a'); R(x, y, larg, h, '#94592f'); R(x, y, larg, 2, '#b8743f'); R(x, y, 2, h, '#b8743f'); R(x, y + h - 2, larg, 2, '#6e3f20'); R(x + larg - 2, y, 2, h, '#6e3f20');
    cozinha.caixa = [x, y, larg, h]; meio(t().fogueira, y + 5, '#ffe066', 'b', '#2a160a', cx);
    let yy = y + 19 + meio(t().balde.replace('{0}', noBalde()), y + 19, '#f2d9a8', 't', '#2a160a', cx, larg - 12) * 12;
    cozinha.rows = [];
    PRATOS.forEach((pr, i) => {
      const pode = podeFazer(pr), z = estreito() ? 1 : 2, tx = x + 12 + 20 * z, tw = larg - 22 - 20 * z, ef = estreito() && i !== cozinha.sel ? [] : linhas('t', t().pratos[pr.id][1], tw), pede = linhas('t', t().precisa.replace('{0}', Object.entries(pr.pede).map(([r, q]) => ingrediente(r, q)).join(', ')), tw), rh = Math.max(18 + (ef.length + pede.length) * 12, 16 * z + 8);
      const sel = i === cozinha.sel; R(x + 5, yy, larg - 10, rh, sel ? '#ffe066' : '#6e3f20'); R(x + 6, yy + 1, larg - 12, rh - 2, pode ? '#7d4a26' : '#6a4632');
      const o = P.onde['d_' + pr.id]; desenhaPrato(pr.id, x + 8, yy + Math.max(4, Math.round(rh / 2 - o[3] * z / 2)), z);
      letra(t().pratos[pr.id][0], tx, yy + 4, pode ? '#fdf0d5' : '#d8c4a0', 'b', g, '#2a160a');
      ef.forEach((l, k) => letra(l, tx, yy + 17 + k * 12, '#f2d9a8', 't', g, '#2a160a'));
      pede.forEach((l, k) => letra(l, tx, yy + 17 + (ef.length + k) * 12, pode ? '#9af08a' : '#f0a080', 't', g, '#2a160a'));
      cozinha.rows.push([x + 5, yy, larg - 10, rh]); yy += rh + 3;
    });
    if (yy + 14 < y + h - 2) meio(t().voltar, y + h - 15, '#fdf0d5', 't', '#2a160a', cx);
  }
  const estreito = () => W < 400;   // tela estreita: só o prato escolhido mostra o que faz (o primeiro toque escolhe, o segundo cozinha)

  /* ---------- a página do Livro: uma fotinho para cada peixe ---------- */
  function desenhaAlbum() {
    if (!pronto) return; const caixa = al.parentElement.clientWidth, cols = caixa < 780 ? 3 : 6, s = cols === 3 ? Math.max(1, Math.min(2.5, Math.floor(caixa / 220 * 2) / 2)) : 2, lw = Math.floor(caixa / s), ALTO = 90, lh = Math.ceil(N / cols) * ALTO + 10, dpr = Math.max(1, Math.round(s * (window.devicePixelRatio || 1)));
    al.width = lw * dpr; al.height = lh * dpr; al.style.width = caixa + 'px'; al.style.height = Math.round(lh * caixa / lw) + 'px'; ga.imageSmoothingEnabled = false; ga.setTransform(dpr, 0, 0, dpr, 0, 0);
    ga.fillStyle = '#f1e3c0'; ga.fillRect(0, 0, lw, lh); ga.fillStyle = '#e3d4b1'; for (let y = 8; y < lh; y += 14) ga.fillRect(0, y, lw, 1);
    const passo = lw / cols, CW = 66; PEIXES.forEach((p, i) => {
      const x = Math.round(passo * (i % cols) + (passo - CW) / 2), y = 8 + (i / cols | 0) * ALTO + [0, 2, 1, 2, 0, 1][i % 6], tem = pegos[p.id], f = P.onde['f_' + p.id];
      ga.fillStyle = '#b5a98a'; ga.fillRect(x + 1, y + 1, CW, 78); ga.fillStyle = '#fbf8f0'; ga.fillRect(x, y, CW, 78); ga.fillStyle = 'rgba(244,222,150,.85)'; ga.fillRect(x + CW / 2 - 8, y - 3, 16, 6);
      const gr = ga.createLinearGradient(0, y + 3, 0, y + 33); gr.addColorStop(0, tem ? '#3e8ab4' : '#c4bba8'); gr.addColorStop(1, tem ? '#2b627e' : '#87806f'); ga.fillStyle = gr; ga.fillRect(x + 3, y + 3, CW - 6, 30);
      const k = Math.min(1, (CW - 8) / f[2], 28 / f[3]), fw = Math.round(f[2] * k), fh = Math.round(f[3] * k), fx = Math.round(x + CW / 2 - fw / 2), fy = Math.round(y + 18 - fh / 2);
      if (tem) peca('f_' + p.id, fx, fy, fw, fh, ga); else ga.drawImage(sombra(p.id, '#6f6660'), fx, fy, fw, fh);
      const ls = PX.quebra('t', tem ? t().peixes[p.id] : '???', CW - 4).slice(0, 2); ls.forEach((l, j) => letra(l, Math.round(x + CW / 2 - PX.largura('t', l) / 2), y + (ls.length > 1 ? 36 : 42) + j * 12, tem ? '#5a3418' : '#8a6a4a', 't', ga));
      const quando = p.per < 0 ? t().qualquer : t().periodos[p.per]; letra(quando, Math.round(x + CW / 2 - PX.largura('t', quando) / 2), y + 63, '#9a7a5a', 't', ga);
    });
    al.setAttribute('aria-label', t().album.replace('{0}', PEIXES.filter(p => pegos[p.id]).map(p => t().peixes[p.id]).join(', ') || '0'));
  }

  /* ---------- controles e ciclo ---------- */
  const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  const dentro = ([px, py], [x, y, w, h]) => px >= x && px <= x + w && py >= y && py <= y + h;
  cv.addEventListener('pointerdown', e => {
    if (!rodando || e.button > 0) return; e.preventDefault(); cv.focus({ preventScroll: true }); const pt = ponto(e);
    if (cozinha) { const i = cozinha.rows.findIndex(r => dentro(pt, r)); if (i >= 0) { if (estreito() && cozinha.sel !== i) cozinha.sel = i; else { cozinha.sel = i; cozinhar(i); } } else if (!dentro(pt, cozinha.caixa)) cozinha = null; return; }
    if ((est === 'parado' || est === 'recado' || (est === 'mostra' && tEst > .5)) && naFogueira(...pt)) { abreCozinha(); return; }
    try { cv.setPointerCapture(e.pointerId); } catch (_) { } aperta(); });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(ev, () => { if (segura) solta(); });
  // no iPhone, segurar o dedo selecionaria um texto da página e abriria o menu Copiar: o toque na cena é só do jogo
  for (const ev of ['touchstart', 'touchmove', 'touchend']) cv.addEventListener(ev, e => { if (rodando && e.cancelable) e.preventDefault(); }, { passive: false });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('keydown', e => {
    if (!rodando) return;
    if (cozinha) { e.preventDefault(); if (e.repeat) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') cozinha.sel = (cozinha.sel + (e.key === 'ArrowDown' ? 1 : PRATOS.length - 1)) % PRATOS.length;
      else if (e.key === ' ' || e.key === 'Enter') cozinhar(cozinha.sel); else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') cozinha = null; return; }
    if (e.key === 'c' || e.key === 'C') { e.preventDefault(); abreCozinha(); return; }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) aperta(); } });
  btFogo.addEventListener('click', () => { abreCozinha(); cv.focus({ preventScroll: true }); });
  cv.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!cozinha) solta(); } }); cv.addEventListener('blur', () => { if (segura) solta(); });
  let ant = 0, visivel = true; function quadroA(agora) { if (!rodando) return; const dt = Math.min(.05, (agora - ant) / 1000 || 0); ant = agora; if (visivel) { if (!cozinha) passo(dt); desenho(); } requestAnimationFrame(quadroA); }
  new IntersectionObserver(e => { visivel = e[0].isIntersecting; }).observe(cv);
  const carrega = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  window.PESCA = { // chamado pelo botão do site
    async comeca() {
      [cena, pecas] = await Promise.all([carrega('pesca/cena.png?v=3'), carrega('pesca/pecas.png?v=4')]); pronto = rodando = true; comecar.hidden = true; btSom.hidden = false; btFogo.hidden = false; al.hidden = false; cv.parentElement.classList.add('jogando');
      mx = mistura(); mede(); rotuloSom(); rotuloFogo(); fala.textContent = t().segure; cv.focus({ preventScroll: true }); new ResizeObserver(() => { if (cv.parentElement.clientWidth !== larguraCaixa) mede(); }).observe(cv.parentElement); ant = performance.now(); requestAnimationFrame(quadroA);
    },
    lingua() { if (!pronto) return; rotuloSom(); rotuloFogo(); desenhaAlbum(); if (!fim.hidden) convite(); },
    _teste: { estado: () => ({ est, hora, prato, balde: balde.slice(), peixe: peixe && peixe.id, prog: L && L.prog, z: L && L.z, y: L && L.y + L.tr, pegos, W, S }), aperta, solta, passo: (dt, n) => { for (let i = 0; i < n; i++) passo(dt); desenho(); }, forca: id => { peixe = PEIXES.find(p => p.id === id); }, pausa: p => { rodando = !p; if (!p) requestAnimationFrame(quadroA); }, hora: h => { hora = h; mx = mistura(); }, balde, cozinha: () => cozinha, abre: abreCozinha, cozinhar, prato: () => prato },
  };
})();
