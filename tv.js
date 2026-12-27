/* TV 90. Dois modos:
   AO VIVO   a TV vive a mesma data e hora de 28 anos atrás (ou o ano escolhido), com a grade real da época (epoca.json)
   MARATONA  a grade antiga do app, em faixas fixas (grade.json) */
'use strict';
var $ = function (s) { return document.querySelector(s); };
var DIA = 86400000, MIN = 60000;
var ANO_MIN = 1995, ANO_MAX = 2000;

// ================== canais ==================
// redes: nome(s) da emissora em epoca.json (o canal 9 vira RedeTV! em novembro de 1999)
var CANAIS = [
  { numero: 2, nome: 'CULTURA', redes: ['cultura'], luz: '120,150,190' },
  { numero: 3, nome: 'TELECURSO', remontada: 'telecurso', luz: '90,140,200' },
  { numero: 4, nome: 'SBT', redes: ['sbt'], luz: '190,150,80', vhf: 1 },
  { numero: 5, nome: 'GLOBO', redes: ['globo'], luz: '110,150,190' },
  { numero: 7, nome: 'RECORD', redes: ['record'], luz: '150,130,170', vhf: 1 },
  { numero: 9, nome: 'MANCHETE', redes: ['manchete', 'redetv'], luz: '180,110,90', vhf: 1 },
  { numero: 11, nome: 'GAZETA', redes: ['gazeta'], luz: '180,90,80', vhf: 1 },
  { numero: 13, nome: 'BAND', redes: ['band'], luz: '100,170,120', vhf: 1 },
  { numero: 32, nome: 'MTV', remontada: 'mtv', luz: '190,170,70', vhf: 1 },
  { numero: 40, nome: 'CARTOON', remontada: 'cartoon', luz: '150,160,160' },
  { numero: 41, nome: 'FOX KIDS', remontada: 'foxkids', luz: '200,130,60' }
];
var NOME_REDE = { redetv: 'REDETV!' };
// faixas do modo maratona para os canais que não existiam em grade.json: [início, nome, programa do acervo]
var MARATONA = {
  2: [['00:00', 'Ensaio e Bem Brasil', 'ensaio'], ['02:00', 'Roda Viva', 'rodaviva'], ['06:00', 'Rá-Tim-Bum', 'ratimbum'], ['07:30', 'Cocoricó', 'cocorico'], ['09:00', 'Castelo Rá-Tim-Bum', 'castelo'], ['11:00', 'Glub Glub', 'glub'], ['12:00', 'Mundo da Lua', 'mundolua'], ['14:00', 'O Mundo de Beakman', 'beakman'], ['15:30', 'X-Tudo', 'xtudo'], ['16:30', 'Doug', 'doug'], ['18:00', 'As Aventuras de Tintim', 'tintim'], ['19:00', 'Confissões de Adolescente', 'confissoes'], ['20:30', 'Bem Brasil', 'bembrasil'], ['22:30', 'Musikaos', 'musikaos']],
  7: [['00:00', '25ª Hora', 'hora25'], ['02:00', 'Especial Sertanejo', 'sertanejo'], ['06:00', 'Os Três Patetas', 'patetas'], ['08:00', 'Pokémon', 'pokemon'], ['11:00', 'Eliana & Alegria', 'elianarec'], ['13:00', 'Super Vicky', 'vicky'], ['14:30', 'Zorro', 'zorro'], ['16:30', 'Note e Anote', 'noteanote'], ['18:00', 'Cidade Alerta', 'cidadealerta'], ['20:00', 'Ratinho Livre', 'ratinholivre'], ['21:30', 'Escolinha do Barulho', 'barulho'], ['23:00', 'Leão Livre', 'leaolivre']],
  9: [['00:00', 'U.S. Manga', 'usmanga'], ['02:00', 'Pantanal', 'pantanal'], ['06:00', 'Heróis japoneses', 'herois'], ['08:00', 'Shurato', 'shurato'], ['09:30', 'Sessão Animada', 'sessaoanimada'], ['10:30', 'Super Campeões', 'campeoes'], ['12:00', 'Samurai Warriors', 'samurai'], ['13:30', 'O Fantástico Jaspion', 'jaspion'], ['14:30', 'Yu Yu Hakusho', 'yuyu'], ['16:00', 'Clássicos da Manchete', 'classicosmanchete'], ['17:00', 'Os Cavaleiros do Zodíaco', 'cdz'], ['19:00', 'Sailor Moon', 'sailor'], ['20:00', 'Jornal da Manchete', 'jmanchete'], ['21:00', 'Xica da Silva', 'xica'], ['22:00', 'Pantanal', 'pantanal'], ['23:00', 'Câmera Manchete', 'cameramanchete']],
  11: [['00:00', 'Mesa Redonda', 'mesaredonda'], ['03:00', 'Arquivo da Gazeta', 'r_gazeta'], ['10:00', 'Mulheres', 'mulheres'], ['12:00', 'Arquivo da Gazeta', 'r_gazeta'], ['17:00', 'Clip Trip', 'cliptrip'], ['19:00', 'CNT Jornal', 'cntjornal'], ['20:00', '190 Urgente', 'urgente190'], ['21:00', 'Juca Kfouri Ao Vivo', 'kfouri'], ['22:00', 'Mesa Redonda', 'mesaredonda']],
  13: [['00:00', 'Flash com Amaury Jr.', 'amaury'], ['02:00', 'Arquivo da Band', 'r_band'], ['07:00', 'O Gordo e o Magro', 'gordomagro'], ['09:00', 'Caverna do Dragão', 'caverna'], ['12:00', 'Esporte Total', 'esportetotal'], ['14:00', 'Band Kids', 'bandkids'], ['17:00', 'Dragon Ball Z', 'dbz'], ['20:00', 'Meu Pé de Laranja Lima', 'laranjalima'], ['21:00', 'Supermarket', 'supermarket'], ['22:00', 'Programa H', 'programah']],
  40: [['00:00', 'Dragon Ball Z', 'dbz'], ['02:00', 'Clássicos do Cartoon', 'classicoscn'], ['07:00', 'Tom e Jerry', 'tomjerry'], ['09:00', 'Os Flintstones', 'flintstones'], ['11:00', 'Corrida Maluca', 'corrida'], ['13:00', 'Scooby-Doo', 'scooby'], ['15:00', 'ThunderCats', 'thundercats'], ['16:00', 'Cartoon Cartoons', 'cartooncartoons'], ['18:30', 'Dragon Ball Z', 'dbz'], ['20:00', 'Speed Racer', 'speed'], ['21:30', 'Tom e Jerry', 'tomjerry']]
};
// o que vale a pena avisar no guia
var FAVORITOS = ['cdz', 'dbz', 'dbclassico', 'bandkids', 'yuyu', 'shurato', 'samurai', 'sailor', 'campeoes', 'jaspion', 'jiraiya', 'blackrx', 'winspector', 'solbrain', 'patrine', 'maskman', 'superhuman', 'wmac', 'dragonflyz', 'ultraman', 'arrepio', 'streetfighter', 'herois', 'especialnac', 'especialgringo', 'mtvnoar', 'estrada', 'rockstoria', 'entrevista', 'gastotal', 'luau', 'acustico', 'bembrasil', 'musikaos', 'livre', 'castelo', 'chaves', 'saidebaixo', 'prespaco', 'elianarec'];
var DESTAQUE_ANO = { 1995: 'Cavaleiros do Zodíaco na Manchete, TV Colosso e Castelo Rá-Tim-Bum', 1996: 'Shurato, Sailor Moon e Samurai Warriors na Manchete', 1997: 'Yu Yu Hakusho estreia na Manchete, e a Fox Kids chega ao Brasil', 1998: 'Yu Yu Hakusho na Manchete, Disney Club no SBT e Programa H na Band', 1999: 'Dragon Ball Z estreia em junho no Cartoon e em outubro na Band', 2000: 'Band Kids, Musikaos e RedeTV!' };

// ================== estado ==================
var ERA = null, ACERVO = null, velha = {}, series = {};
var idx = 0, player = null, ready = false, ligada = false;
var volume = 70, mudo = false, atual = null, sintonia = 0;
var ruins = {}, ajuste = {};
var modo = 'vivo', ano = 'auto';
function ler(k, p) { try { return localStorage.getItem('tv90:' + k) || p; } catch (e) { return p; } }
function gravar(k, v) { try { localStorage.setItem('tv90:' + k, v); } catch (e) {} }

var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var d2 = function (n) { return (n < 10 ? '0' : '') + n; };
var fmt = function (t) { var d = new Date(t); return d2(d.getHours()) + ':' + d2(d.getMinutes()); };
var iso = function (d) { return d.getFullYear() + '-' + d2(d.getMonth() + 1) + '-' + d2(d.getDate()); };
function meiaNoite(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
function maisDias(t, n) { var d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); }
var numDia = function (t) { var d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA); };
var hm = function (s) { return +s.slice(0, 2) * 60 + +s.slice(3, 5); };
function sorteio(n) { n = (n ^ 61) ^ (n >>> 16); n = n + (n << 3) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); return (n ^ n >>> 15) >>> 0; }

// ================== a data da época ==================
function anoAlvo(t) {
  if (ano !== 'auto') return +ano;
  return Math.max(ANO_MIN, Math.min(ANO_MAX, new Date(t).getFullYear() - 28));
}
// mesma hora, mesmo dia da semana e a data mais próxima no ano escolhido (com 28 anos de distância a data é idêntica)
function dataEpoca(t) {
  var d = new Date(t), e = new Date(t); e.setFullYear(anoAlvo(t));
  var dif = (d.getDay() - e.getDay() + 7) % 7; if (dif > 3) dif -= 7;
  e.setDate(e.getDate() + dif);
  if (ano !== 'auto' && e.getFullYear() !== +ano) e.setDate(e.getDate() + (e.getFullYear() < +ano ? 7 : -7));     // não escapa do ano escolhido
  return e;
}
var memoDia = {};
// grade de jornal para uma emissora: a do próprio dia; se não houver, a do mesmo dia da semana mais perto daquela data
function gradeDoDia(redes, quando) {
  var alvo = iso(quando), chave = redes.join() + alvo; if (memoDia[chave] !== undefined) return memoDia[chave];
  var tAlvo = quando.getTime(), wd = quando.getDay(), melhor = null, menor = 1e18;
  Object.keys(ERA.dias).forEach(function (d) {
    var o = ERA.dias[d], rede = null; redes.forEach(function (r) { if (o[r]) rede = r; }); if (!rede) return;
    var x = new Date(d + 'T12:00:00'), dist = Math.abs(x.getTime() - tAlvo) / DIA;
    if (d !== alvo) {
      if (/-(12-24|12-25|12-31|01-01)$/.test(d)) return;             // feriados só valem no próprio dia
      if (x.getDay() !== wd) dist += 400;
      if (d.slice(0, 4) !== alvo.slice(0, 4)) dist += 60;
      if (redes.length > 1 && (rede === 'redetv') !== (alvo >= '1999-11-15')) dist += 900;   // Manchete antes, RedeTV! depois
    } else dist = -1;
    if (dist < menor) { menor = dist; melhor = { iso: d, rede: rede, arr: o[rede] }; }
  });
  return memoDia[chave] = melhor;
}

// ================== faixas (o que está na grade) ==================
var memoFaixas = {};
function faixasDe(canal, m0) {
  var k = modo + ano + '|' + canal.numero + '|' + m0; if (memoFaixas[k]) return memoFaixas[k];
  var out = [], alvo, i, seg;
  if (modo === 'vivo') {
    alvo = dataEpoca(m0 + 12 * 60 * MIN);
    if (canal.redes) {
      var g = gradeDoDia(canal.redes, alvo), amanha = gradeDoDia(canal.redes, dataEpoca(maisDias(m0, 1) + 12 * 60 * MIN));
      var volta = maisDias(m0, 1) + amanha.arr[0] * MIN;
      for (i = 0; i < g.arr.length; i += 2) {
        var t = ERA.titulos[g.arr[i + 1]];
        out.push({ ini: m0 + g.arr[i] * MIN, nome: t[0], chave: t[1] || null, rede: g.rede, dia: g.iso, sem: !t[1] });
      }
      out = out.filter(function (f) { return f.ini < volta; });
      seg = out[out.length - 1]; fechar(out, Math.min(seg.ini + 150 * MIN, volta));
      if (seg.fim < volta) out.push({ ini: seg.fim, fim: volta, nome: 'Fora do ar', fora: 1, rede: g.rede, dia: g.iso });
    } else {
      var s = iso(alvo), gr = null; ERA.remontadas[canal.remontada].forEach(function (x) { if (x.de <= s) gr = x; });
      if (!gr || !gr.sem) return memoFaixas[k] = [{ ini: m0, fim: maisDias(m0, 1), nome: 'Este canal ainda não existia', fora: 2, rede: canal.remontada }];
      var lista = gr.sem[alvo.getDay()], ant = -1, soma = 0;
      lista.forEach(function (x) { var mi = hm(x[0]) + soma; if (mi < ant) { soma = 1440; mi += 1440; } ant = mi; out.push({ ini: m0 + mi * MIN, nome: x[1], chave: x[2], rede: canal.remontada }); });
      var am = gr.sem[(alvo.getDay() + 1) % 7]; fechar(out, maisDias(m0, 1) + hm(am[0][0]) * MIN);
    }
  } else {
    var v = velha[canal.numero];
    if (v && v.faixas) {
      var wd = new Date(m0).getDay();
      v.faixas.filter(function (f) { return !f.dias || f.dias.indexOf(wd) >= 0; }).map(function (f) { return { ini: m0 + hm(f.inicio) * MIN, nome: f.nome, itens: f.itens }; })
        .sort(function (a, b) { return a.ini - b.ini; }).forEach(function (f) { out.push(f); });
    } else if (v) out.push({ ini: m0, nome: v.nome, itens: v.itens });
    else MARATONA[canal.numero].forEach(function (x) { out.push({ ini: m0 + hm(x[0]) * MIN, nome: x[1], chave: x[2], rede: canal.remontada || canal.redes[0] }); });
    var p = maisDias(m0, 1); fechar(out, p + primeiraVelha(canal, p));
  }
  var vez = {}; out.forEach(function (f) { if (f.chave) { f.ord = vez[f.chave] || 0; vez[f.chave] = f.ord + 1; } });
  out.forEach(function (f) { if (f.chave) f.vezes = vez[f.chave]; });
  return memoFaixas[k] = out;
}
function primeiraVelha(canal, m) {
  var v = velha[canal.numero]; if (!v || !v.faixas) return 0;
  var wd = new Date(m).getDay(), a = v.faixas.filter(function (f) { return !f.dias || f.dias.indexOf(wd) >= 0; }).map(function (f) { return hm(f.inicio); });
  return Math.min.apply(null, a) * MIN;
}
function fechar(l, fim) { l.forEach(function (f, i) { f.fim = i + 1 < l.length ? l[i + 1].ini : fim; }); }
function faixaEm(canal, t) {
  for (var k = 0; k > -2; k--) {
    var l = faixasDe(canal, maisDias(meiaNoite(t), k));
    for (var i = l.length - 1; i >= 0; i--) if (l[i].ini <= t && t < l[i].fim) return l[i];
  }
  return null;
}
function nomeCanal(canal, f) { return (f && NOME_REDE[f.rede]) || canal.nome; }

// ================== o que passa dentro de cada faixa ==================
function listaDe(chave) {
  var p = ACERVO[chave]; if (!p) return [];
  if (p.ids && !p.v) p.v = p.ids.map(function (id, i) { return { i: id, d: p.dur, t: p.n + ', episódio ' + (i + 1) }; });
  return p.v;
}
function girar(l, n) { if (!l.length) return l; n = ((n % l.length) + l.length) % l.length; return l.slice(n).concat(l.slice(0, n)); }
// ordem do dia: séries seguem de onde pararam; o resto prefere gravação do próprio dia, depois do mesmo ano, depois as outras
function ordem(chave, f) {
  var p = ACERVO[chave], l = listaDe(chave), dia = numDia(f.ini);
  if (p && p.s) return girar(l, dia * (f.vezes || 1) + (f.ord || 0));
  var n = dia * 5 + (f.ord || 0) * 3 + new Date(f.ini).getHours();
  if (modo !== 'vivo') return girar(l, n);
  var a = anoAlvo(f.ini), hoje = [], perto = [], livre = [], longe = [];
  l.forEach(function (x) { if (x.dt && x.dt === iso(dataEpoca(f.ini))) hoje.push(x); else if (!x.a) livre.push(x); else if (Math.abs(x.a - a) <= 1) perto.push(x); else longe.push(x); });
  longe.sort(function (x, y) { return Math.abs(x.a - a) - Math.abs(y.a - a); });
  return hoje.concat(girar(perto, n), girar(livre, n), longe);
}
var INTERVALO = 140;
function comercial(f, k) {
  var l = ordem('i_' + f.rede, f); if (!l.length) return null;
  var h = sorteio(Math.floor(f.ini / MIN) + k * 977), x = l[h % Math.min(l.length, 9)]; if (ruins[x.i]) x = l[(h + 1) % l.length];
  var n = Math.max(1, Math.floor(x.d / INTERVALO)), ini = (h >>> 9) % n * INTERVALO;
  return { id: x.i, dur: Math.min(INTERVALO, x.d - ini), inicio: ini, titulo: x.t, comercial: 1 };
}
// monta a sequência da faixa aos poucos, até cobrir o segundo pedido
function encher(f, ate) {
  if (!f.seq) { f.seq = []; f.total = 0; f.nCom = 0; f.fila = (f.chave ? ordem(f.chave, f) : []); f.passo = 0; f.arq = null; }
  var guarda = 0;
  while (f.total <= ate && guarda++ < 4000) {
    var x = f.fila[f.passo++], arquivo = false;
    if (!x) {                                     // acabou o material do programa: entra o arquivo da emissora
      if (!f.arq) { f.arq = ordem('r_' + f.rede, f); f.nArq = 0; }
      if (!f.arq.length) { f.passo = 0; if (!f.fila.length) return; continue; }      // sem arquivo próprio (MTV, desenhos): repete a lista
      x = f.arq[f.nArq++ % f.arq.length]; arquivo = true;
    }
    if (ruins[x.i]) { if (guarda > 3000) return; continue; }
    var ini = x.p || 0, partes = (!x.c && x.d > 1100 && ACERVO['i_' + f.rede]) ? Math.ceil(x.d / 840) : 1, tam = x.d / partes;
    for (var k = 0; k < partes; k++) {
      var a = Math.round(k * tam), b = Math.round((k + 1) * tam);
      poe(f, { id: x.i, dur: b - a, inicio: ini + a, titulo: x.t, parte: partes > 1 ? [k + 1, partes] : null, arquivo: arquivo });
      if (x.d > 420 || (f.passo % 3) === 0 || k < partes - 1) { var c = comercial(f, f.nCom++); if (c) poe(f, c); }
    }
  }
}
function poe(f, it) { f.seq.push(it); f.total += it.dur; }

// posição do canal agora: {canal, faixa, item, i, offset}
function posicao(canal, agora) {
  agora = agora || Date.now();
  var f = faixaEm(canal, agora); if (!f) return null;
  if (f.fora) return { canal: canal, faixa: f, item: null, offset: (agora - f.ini) / 1000 };
  var id = canal.numero + '|' + f.ini, aj = ajuste[id] || 0, t, i;
  if (f.itens) {                                  // maratona antiga: laço que continua de um dia para o outro
    var total = f.itens.reduce(function (s, x) { return s + x.dur; }, 0); if (!total) return null;
    var abs = (numDia(f.ini) - 20791) * ((f.fim - f.ini) / 1000) + (agora - f.ini) / 1000 + aj;
    var ciclo = Math.floor(abs / total); t = abs - ciclo * total;
    for (i = 0; i < f.itens.length; i++) { if (t < f.itens[i].dur) return { canal: canal, faixa: f, item: itemVelho(f.itens, i, ciclo), i: i, ciclo: ciclo, offset: t, idFaixa: id }; t -= f.itens[i].dur; }
    return null;
  }
  t = (agora - f.ini) / 1000 + aj; encher(f, t + 5);
  for (i = 0; i < f.seq.length; i++) { if (t < f.seq[i].dur) return { canal: canal, faixa: f, item: f.seq[i], i: i, offset: t, idFaixa: id }; t -= f.seq[i].dur; }
  return null;
}
function itemVelho(itens, i, ciclo) {
  var it = itens[i]; if (!it.serie) return { id: it.id, dur: it.dur, inicio: it.inicio || 0, titulo: it.titulo, comercial: /^(Intervalo|Vinheta)/.test(it.titulo) };
  var s = series[it.serie], n = 0, antes = 0; itens.forEach(function (x, k) { if (x.serie === it.serie) { n++; if (k < i) antes++; } });
  var ep = ((ciclo * n + antes) % s.ids.length + s.ids.length) % s.ids.length;
  return { id: s.ids[ep], dur: it.dur, inicio: 0, titulo: s.titulo + ', episódio ' + (ep + 1) + ' de ' + s.ids.length };
}

// ================== sintonia ==================
var proximaFaixa = 0;
function sintonizar() {
  if (!ligada || !ready) return;
  var meu = ++sintonia, canal = CANAIS[idx], p = posicao(canal), n = 0;
  while (p && p.item && ruins[p.item.id] && n++ < 80) { ajuste[p.idFaixa] = (ajuste[p.idFaixa] || 0) + (p.item.dur - p.offset) + .5; p = posicao(canal); }
  atual = p; clearTimeout(proximaFaixa); foraDoAr(p); pintaCanal(p);
  if (!p) { chiado(true); return; }
  proximaFaixa = setTimeout(sintonizar, Math.max(1500, Math.min(p.faixa.fim - Date.now() + 400, 2e9)));     // troca de programa na hora certa
  if (!p.item) { try { player.stopVideo(); } catch (e) {} chiado(false); aviso(''); clearTimeout(vigia); return; }
  var cfg = { videoId: p.item.id, startSeconds: Math.floor(p.item.inicio + p.offset) };
  if (p.item.inicio || p.item.parte || p.item.comercial) cfg.endSeconds = Math.floor(p.item.inicio + p.item.dur);
  player.loadVideoById(cfg); aplicarVolume(); vigiar(meu); sinalDoCanal();
}
function foraDoAr(p) {
  var on = !!(p && p.faixa.fora); $('#barras').style.display = on ? 'block' : 'none'; if (!on) return;
  $('#barrasTxt').innerHTML = p.faixa.fora === 2 ? '<b>' + esc(p.canal.nome) + '</b>ainda não existia em ' + anoAlvo(Date.now()) : '<b>FORA DO AR</b>' + esc(nomeCanal(p.canal, p.faixa)) + ' volta às ' + fmt(p.faixa.fim);
}

// ---- vigia: destrava o vídeo que não começa e avisa na tela ----
var vigia = 0, ultimoErro = null, jaTocou = false, pollAnuncio = 0;
function aviso(txt) { var a = $('#aviso'); a.textContent = txt || ''; a.style.display = txt ? 'block' : 'none'; }
var estado = function () { return player && player.getPlayerState ? player.getPlayerState() : -9; };
// anúncio: o player diz "não começou" (-1) mas já está carregando conteúdo
var emAnuncio = function () { return estado() === -1 && (player.getVideoLoadedFraction() || 0) > 0; };
function modoAnuncio(meu) {
  chiado(false); aviso(''); document.body.classList.add('anuncio'); clearInterval(pollAnuncio);
  pollAnuncio = setInterval(function () {
    var st = estado(); if (meu !== sintonia || !ligada || st === 1 || st === 0) { clearInterval(pollAnuncio); document.body.classList.remove('anuncio'); }
  }, 1000);
}
function vigiar(meu) {
  clearTimeout(vigia); clearInterval(pollAnuncio); document.body.classList.remove('anuncio'); ultimoErro = null; aviso('');
  vigia = setTimeout(function () {
    if (meu !== sintonia || !ligada || estado() === 1) return;
    if (emAnuncio()) return modoAnuncio(meu);
    player.playVideo();
    vigia = setTimeout(function () {
      if (meu !== sintonia || !ligada || estado() === 1) return;
      if (emAnuncio()) return modoAnuncio(meu);
      player.mute(); player.playVideo();                 // o navegador costuma liberar o vídeo sem som
      vigia = setTimeout(function () {
        if (meu !== sintonia || !ligada) return;
        if (estado() === 1) { if (!mudo) aviso('O navegador bloqueou o som. Toque na tela para ativar'); return; }
        if (emAnuncio()) return modoAnuncio(meu);
        var est = estado();
        if ((est === -1 || est === 5) && atual && jaTocou) return falhou();
        aviso('Sem sinal' + (ultimoErro ? ' (erro ' + ultimoErro + ')' : '') + '. Toque na tela para tentar de novo');
      }, 4000);
    }, 3000);
  }, 5000);
}
function falhou() { if (atual && atual.item) ruins[atual.item.id] = 1; pular(); }
function cliqueTela() {
  if (!ligada || !ready) return; aviso('');
  if (atual && atual.faixa && atual.faixa.fora) return;
  if (estado() === 1) { mudo = false; aplicarVolume(); return; }
  player.playVideo(); setTimeout(aplicarVolume, 300); jaTocou = true; vigiar(sintonia);
}
// o vídeo acabou (ou falhou) antes do previsto: adianta este canal até o próximo item
function pular() {
  if (!atual || !atual.item) return;
  var p = posicao(CANAIS[idx]);
  if (p && p.item && p.item.id === atual.item.id && p.i === atual.i) ajuste[p.idFaixa] = (ajuste[p.idFaixa] || 0) + (p.item.dur - p.offset) + .5;
  chiado(true); setTimeout(function () { chiado(false); sintonizar(); }, 500);
}
window.onYouTubeIframeAPIReady = function () {
  player = new YT.Player('player', {
    width: '100%', height: '100%',
    playerVars: { autoplay: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, modestbranding: 1, iv_load_policy: 3, playsinline: 1, cc_load_policy: 0, origin: location.origin },
    events: {
      onReady: function () { ready = true; if (ligada) sintonizar(); },
      onStateChange: function (e) {
        if (e.data === 1) { chiado(false); jaTocou = true; }
        if (e.data === 3) setTimeout(function () { if (estado() === 3 && ligada) chiado(true); }, 600);
        if (e.data === 0) pular();
      },
      onError: function (e) { ultimoErro = e && e.data; if (atual && atual.item) { console.warn('Vídeo indisponível, pulando:', atual.item.id, atual.item.titulo); falhou(); } }
    }
  });
};

// ================== chiado, estalos e sinal fraco ==================
var cv = $('#static'), cx = cv.getContext('2d'), chiando = false, fraco = false, raf = 0, audio = null, ruido = null, img = null;
function desenhaEstatica() {
  if (!img) img = cx.createImageData(cv.width, cv.height);
  var p = new Uint32Array(img.data.buffer), s = Math.random() * 4294967296 >>> 0;
  for (var i = 0; i < p.length; i++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; var v = s & 255; p[i] = 0xff000000 | v << 16 | v << 8 | v; }
  cx.putImageData(img, 0, 0);
  if (chiando || fraco) raf = setTimeout(function () { requestAnimationFrame(desenhaEstatica); }, 45);
}
function nivelRuido() { if (ruido) ruido.gain.setTargetAtTime(mudo || !ligada ? 0 : (chiando ? .05 : fraco ? .012 : 0) * volume / 100, audio.currentTime, .02); }
function chiado(on) {
  if (on === chiando) return; var parado = !chiando && !fraco; chiando = on; cv.style.display = on ? 'block' : ''; if (on && parado) desenhaEstatica(); nivelRuido();
}
function iniciaAudio() {
  audio = new (window.AudioContext || window.webkitAudioContext)();
  var buf = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate), ch = buf.getChannelData(0); for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  var src = audio.createBufferSource(); src.buffer = buf; src.loop = true; ruido = audio.createGain(); ruido.gain.value = 0; src.connect(ruido); ruido.connect(audio.destination); src.start(); audio.ruido = buf;
}
function estalo(freq, dur, vol) {            // clique do botão giratório, tranco de ligar, lã de aço
  if (!audio || mudo) return; var s = audio.createBufferSource(), g = audio.createGain(), b = audio.createBiquadFilter(), t = audio.currentTime;
  s.buffer = audio.ruido; b.type = 'bandpass'; b.frequency.value = freq; b.Q.value = 1.4; g.gain.setValueAtTime(vol * volume / 100, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(b); b.connect(g); g.connect(audio.destination); s.start(t, Math.random()); s.stop(t + dur);
}
// de vez em quando um canal de antena pega mal; mexer no bombril resolve, e fica resolvido até desligar a TV
var consertado = {}, tSinal = 0;
function sinalDoCanal() {
  var c = CANAIS[idx], ruim = MODO !== 'tv' && c.vhf && !consertado[c.numero] && sorteio(numDia(Date.now()) * 31 + c.numero * 7 + new Date().getHours()) % 10 < 3;
  mostraFraco(!!ruim); clearTimeout(tSinal); if (ruim) tSinal = setTimeout(function () { consertado[c.numero] = 1; mostraFraco(false); }, 14000);
}
function mostraFraco(on) { var parado = !chiando && !fraco; fraco = on; cv.classList.toggle('fraco', on); $('#osdSinal').style.display = on ? 'block' : 'none'; if (on && parado) desenhaEstatica(); nivelRuido(); }
function bombril() {
  var a = $('#antena'); a.classList.remove('mexe'); void a.offsetWidth; a.classList.add('mexe'); estalo(5200, .16, .14);
  if (!ligada) return; if (fraco) { consertado[CANAIS[idx].numero] = 1; clearTimeout(tSinal); setTimeout(function () { mostraFraco(false); }, 450); }
}

// ================== textos na tela ==================
var osdTimer = 0, volTimer = 0, infoTimer = 0;
function pintaCanal(p) {
  var c = CANAIS[idx]; $('#led7').textContent = ligada ? d2(c.numero) : ''; document.documentElement.style.setProperty('--brilho', c.luz); $('#kCanal i').style.transform = 'rotate(' + (idx * 30 - 150) + 'deg)';
  document.querySelectorAll('#chips button').forEach(function (b) { var s = +b.dataset.n === c.numero; b.classList.toggle('sel', s); if (s) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2; });
}
function mostraCanal() {
  var c = CANAIS[idx], f = faixaEm(c, Date.now());
  $('#osdCh').innerHTML = d2(c.numero) + '<small>' + esc(nomeCanal(c, f)) + '</small>'; $('#osdCh').style.display = 'block';
  clearTimeout(osdTimer); osdTimer = setTimeout(function () { $('#osdCh').style.display = 'none'; }, 3500); mostraInfo(5000);
}
function seguinte(canal, f) { var g = faixaEm(canal, f.fim + 1000); return g ? fmt(g.ini) + ' ' + esc(g.nome) : ''; }
function mostraInfo(ms) {
  var c = CANAIS[idx], p = posicao(c); if (!p || p.faixa.fora === 2) { $('#info').style.display = 'none'; return; } var f = p.faixa, agora = Date.now(), linhas = [], e = dataEpoca(agora);
  linhas.push('<b>' + esc(f.nome) + '</b>' + (f.sem ? ' <span class="fraca">(sem gravação)</span>' : ''));
  if (p.item) {
    var t = p.item.comercial ? 'Intervalo comercial' : p.item.titulo.replace(/ \(\d+\/\d+\)$/, '').replace(/ \(parte \d+\/\d+\)$/, '');
    if (f.sem || p.item.arquivo) t = 'No lugar: ' + t;
    if (t.toLowerCase() !== f.nome.toLowerCase()) linhas.push('<span class="fraca">' + esc(t) + '</span>');
  }
  linhas.push(fmt(f.ini) + ' às ' + fmt(f.fim) + (modo === 'vivo' ? ' · ' + d2(e.getDate()) + '/' + d2(e.getMonth() + 1) + '/' + e.getFullYear() : '') + '<br>A seguir: ' + seguinte(c, f));
  $('#info').innerHTML = linhas.join('<br>') + '<div class="bar"><i style="width:' + Math.max(1, (agora - f.ini) / (f.fim - f.ini) * 100).toFixed(1) + '%"></i></div>';
  $('#info').style.display = 'block'; $('#osdVol').style.display = 'none'; clearTimeout(infoTimer); infoTimer = setTimeout(function () { $('#info').style.display = 'none'; }, ms || 7000);
}
function mostraVol() {
  var n = Math.round(volume / 5); $('#osdVol').textContent = mudo ? 'MUDO' : 'VOLUME ' + '█'.repeat(n) + '·'.repeat(20 - n); $('#osdVol').style.display = 'block'; $('#info').style.display = 'none';
  clearTimeout(volTimer); volTimer = setTimeout(function () { $('#osdVol').style.display = 'none'; }, 1800); $('#kVol i').style.transform = 'rotate(' + (volume * 2.7 - 135) + 'deg)';
}
function aplicarVolume() { if (!player || !ready) return; player.setVolume(volume); if (mudo) player.mute(); else player.unMute(); nivelRuido(); }

// ================== videocassete e folhinha ==================
var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], SEM = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
function lua(d) {                              // fase real da lua naquela data
  var f = ((d.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / DIA / 29.530588853) % 1; if (f < 0) f += 1;
  var nome = ['nova', 'crescente', 'crescente', 'cheia', 'cheia', 'minguante', 'minguante', 'nova'][Math.floor(f * 8)], x = Math.cos(f * 2 * Math.PI) * 8, esq = f > .5;
  return { nome: 'lua ' + nome, svg: '<circle cx="10" cy="10" r="8" fill="#4a453b"/><path d="M10 2A8 8 0 0 ' + (esq ? 0 : 1) + ' 10 18A' + Math.abs(x).toFixed(2) + ' 8 0 0 ' + ((f < .25 || f > .75) !== esq ? 0 : 1) + ' 10 2Z" fill="#f6f1dd"/><circle cx="10" cy="10" r="8" fill="none" stroke="#4a453b"/>' };
}
var minutoVisto = '';
function relogio() {
  var agora = Date.now(), d = modo === 'vivo' && ERA ? dataEpoca(agora) : new Date(agora), k = iso(d) + fmt(agora) + modo + ano; if (k === minutoVisto) return; minutoVisto = k;
  $('#vModo').textContent = modo === 'vivo' ? 'AO VIVO' : 'MARATONA'; $('#vModo').className = modo === 'vivo' ? 'on' : ''; $('#bVivo').setAttribute('aria-pressed', modo === 'vivo');
  $('#vData').textContent = d2(d.getDate()) + '-' + d2(d.getMonth() + 1) + '-' + String(d.getFullYear()).slice(2); $('#vHora').textContent = fmt(agora); $('#vAno').textContent = d.getFullYear();
  $('#fAno').textContent = d.getFullYear(); $('#fMes').textContent = MESES[d.getMonth()]; $('#fDia').textContent = d.getDate(); $('#fSem').textContent = SEM[d.getDay()]; $('.folha').classList.toggle('dom', d.getDay() === 0);
  var l = lua(d); $('#fLua').innerHTML = l.svg; $('#fLuaNome').textContent = l.nome;
}
function mudaModo(novo) { modo = novo; gravar('modo', modo); minutoVisto = ''; relogio(); if (ligada) { chiado(true); mostraCanal(); setTimeout(sintonizar, 300); } if (guiaAberto()) desenhaGuia(); }
function mudaAno(passo) {
  var a = anoAlvo(Date.now()) + passo; if (a < ANO_MIN) a = ANO_MAX; if (a > ANO_MAX) a = ANO_MIN;
  ano = a === Math.max(ANO_MIN, Math.min(ANO_MAX, new Date().getFullYear() - 28)) ? 'auto' : String(a); gravar('ano', ano); mudaModo('vivo');
}

// ================== guia (caderno de TV) ==================
var guiaCanal = 0, focoGuia = 0;
var guiaAberto = function () { return $('#guide').style.display === 'block'; };
function diaDaGrade(canal) { var agora = Date.now(), m0 = meiaNoite(agora), l = faixasDe(canal, m0); return agora < l[0].ini ? faixasDe(canal, maisDias(m0, -1)) : l; }
function destaques() {
  var agora = Date.now(), out = [], vistos = {};
  CANAIS.forEach(function (c, i) { [0, 1].forEach(function (k) { faixasDe(c, maisDias(meiaNoite(agora), k)).forEach(function (f) {
    var p = FAVORITOS.indexOf(f.chave); if (p < 0 || f.fim <= agora || f.ini > agora + 20 * 60 * MIN || vistos[f.chave + c.numero]) return; vistos[f.chave + c.numero] = 1; out.push({ f: f, c: c, i: i, p: p }); }); }); });
  return out.sort(function (a, b) { return a.p - b.p; }).slice(0, 9).sort(function (a, b) { return a.f.ini - b.f.ini; });
}
function abreGuia() { guiaCanal = idx; $('#guide').style.display = 'block'; desenhaGuia(); $('#guide').scrollTop = 0; }
function fechaGuia() { $('#guide').style.display = 'none'; }
function desenhaGuia() {
  var c = CANAIS[guiaCanal], agora = Date.now(), l = diaDaGrade(c), e = dataEpoca(l[0].ini + 60 * MIN), vivo = modo === 'vivo', f0 = l[0], nota = '';
  if (vivo) {
    if (c.redes) nota = f0.dia === iso(e) ? 'Grade publicada em ' + e.getDate() + ' de ' + MESES[e.getMonth()] + ' de ' + e.getFullYear() + '.' : 'Não achei a grade exata deste dia. Esta é de ' + f0.dia.split('-').reverse().join('/') + ', a mais próxima no mesmo dia da semana.';
    else nota = c.remontada === 'telecurso' ? 'Aulas em sequência.' : 'Este canal não saía na programação do jornal. A grade foi remontada com os programas que estavam no ar em cada ano.';
    if (c.redes) nota += ' Transcrição do blog <a href="' + ERA.fonteUrl + '" target="_blank" rel="noopener">' + esc(ERA.fonte) + '</a>. Em cinza, o que não tem gravação: no lugar entra o arquivo da emissora.';
  }
  var a0 = anoAlvo(agora), h = '<div class="pagina"><button class="fechar" data-g="fecha" aria-label="Fechar">×</button><div class="topo"><h1>Caderno de TV</h1><p>' + (vivo ? SEM[e.getDay()] + '<br>' + e.getDate() + ' de ' + MESES[e.getMonth()] + ' de ' + e.getFullYear() : 'Maratona<br>faixas fixas') + '</p></div>';
  h += '<div class="comandos"><button class="vivo' + (vivo ? ' sel' : '') + '" data-g="vivo">Ao vivo</button>';
  for (var y = ANO_MIN; y <= ANO_MAX; y++) h += '<button data-ano="' + y + '" class="' + (vivo && y === a0 ? 'sel' : '') + '">' + y + '</button>';
  h += '<span>' + (vivo ? (a0 + 28 === new Date().getFullYear() ? 'A data de hoje, 28 anos atrás. ' : '') + esc(DESTAQUE_ANO[a0]) : 'Ligue o ao vivo para seguir a grade da época') + '</span></div><div class="canais">';
  CANAIS.forEach(function (k, i) { h += '<button data-c="' + i + '" class="' + (i === guiaCanal ? 'sel' : '') + '"><b>' + k.numero + '</b>' + esc(nomeCanal(k, faixaEm(k, agora))) + '</button>'; });
  h += '</div><div class="colunas"><div><h2>' + esc(nomeCanal(c, f0)) + '</h2><ul class="lista">';
  l.forEach(function (f) { h += '<li class="' + (f.ini <= agora && agora < f.fim ? 'agora' : f.sem ? 'sem' : '') + '"><time>' + fmt(f.ini) + '</time><span>' + esc(f.nome) + '</span></li>'; });
  h += '</ul></div><div class="destaques"><h3>Não perca</h3>';
  destaques().forEach(function (x) { h += '<button data-c="' + x.i + '" data-ir="1"><time>' + (x.f.ini <= agora ? 'agora' : fmt(x.f.ini)) + '</time><span>' + esc(x.f.nome) + '<small>' + (meiaNoite(x.f.ini) > agora ? 'amanhã, ' : '') + 'canal ' + x.c.numero + ', ' + esc(nomeCanal(x.c, x.f)) + '</small></span></button>'; });
  $('#guide').innerHTML = h + '</div></div>' + (nota ? '<p class="nota">' + nota + '</p>' : '') + '</div>';
}
$('#guide').addEventListener('click', function (ev) {
  var b = ev.target.closest('button'); if (!b) { if (ev.target === this) fechaGuia(); return; }
  if (b.dataset.g === 'fecha') return fechaGuia();
  if (b.dataset.g === 'vivo') return mudaModo(modo === 'vivo' ? 'maratona' : 'vivo');
  if (b.dataset.ano) { var pos = $('#guide').scrollTop; mudaAno(+b.dataset.ano - anoAlvo(Date.now())); $('#guide').scrollTop = pos; return; }
  if (b.dataset.c) { var i = +b.dataset.c; if (b.dataset.ir || i === guiaCanal) { fechaGuia(); if (!ligada) ligar(); trocar(i); return; } var sx = $('.canais').scrollLeft; guiaCanal = i; desenhaGuia(); $('.canais').scrollLeft = sx; }
});

// ================== controles ==================
var MODO = (function () {
  var q = (/[?&]modo=(\w+)/.exec(location.search) || [])[1]; if (['pc', 'mobile', 'tv'].indexOf(q) >= 0) return q; var ua = navigator.userAgent;
  if (/SMART-TV|SmartTV|Tizen|Web0S|webOS|NetCast|GoogleTV|Android TV|AFT[A-Z]|BRAVIA|Roku|HbbTV|CrKey|VIDAA/i.test(ua)) return 'tv';
  var toque = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window; return toque && Math.min(screen.width, screen.height) < 900 ? 'mobile' : 'pc';
})();
document.body.classList.add('m-' + MODO);
// calcula --u (1% da largura da TV) para o conjunto caber na janela
function ajusta() {
  var w = innerWidth, h = innerHeight, u, st = document.documentElement.style, cheia = MODO === 'tv' || document.body.classList.contains('cinema');
  if (MODO === 'mobile' && !cheia) { u = w > h ? h * 1.3333 / 100 : w / 100; st.setProperty('--topo', (17 - .5 + 72.6 + 12.5 + 3.2 + 2 + 14) * u + 'px'); }
  else if (cheia) {                                                // tela larga leva alto-falante e botões; tela quadrada, só o tubo
    var estreita = w / h < 1.6; document.body.classList.toggle('estreita', estreita); u = Math.min(w / 100, h * 1.7778 / 100);
    st.setProperty('--tela', Math.min(h - u * 3, (w - u * (estreita ? 4 : 24)) / 1.3333) + 'px');
  }
  else u = Math.min(h / 90.5, w * (w > 1180 ? .66 : w > 860 ? .8 : .96) / 100);
  st.setProperty('--u', u.toFixed(3) + 'px');
}
addEventListener('resize', ajusta); ajusta();

function trocar(novo) {
  idx = (novo + CANAIS.length) % CANAIS.length; gravar('canal', CANAIS[idx].numero); estalo(900, .05, .5); chiado(true); mostraFraco(false); pintaCanal(); mostraCanal(); $('#osdVol').style.display = 'none';
  // no PC espera um pouco (zapear rápido); no celular e na TV carrega já, ainda dentro do toque (libera o som)
  clearTimeout(trocar.t); if (MODO === 'pc') trocar.t = setTimeout(sintonizar, 350); else sintonizar();
}
var digitos = '', digTimer = 0;
function digitar(d) {
  digitos += d; $('#osdCh').textContent = (digitos + '--').slice(0, 2); $('#osdCh').style.display = 'block'; clearTimeout(digTimer);
  digTimer = setTimeout(function () {
    var n = +digitos, i = -1; digitos = ''; CANAIS.forEach(function (c, k) { if (c.numero === n) i = k; });
    if (i >= 0) return trocar(i); chiado(true); setTimeout(function () { chiado(false); mostraCanal(); }, 1200);
  }, digitos.length >= 2 ? 150 : 1200);
}
var wake = null;
function telaAcesa(on) {
  if (on && navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').then(function (w) { wake = w; }).catch(function () {});
  else if (!on && wake) { wake.release().catch(function () {}); wake = null; }
}
function ligar() {
  if (!ERA) return; var tb = $('#tubo');
  if (ligada) {
    ligada = false; consertado = {}; clearTimeout(proximaFaixa); clearTimeout(vigia); if (player && player.stopVideo) player.stopVideo(); chiado(false); mostraFraco(false); aviso(''); telaAcesa(false); estalo(180, .25, .8); nivelRuido();
    tb.className = 'tubo fecha'; ['#info', '#osdCh', '#osdVol'].forEach(function (s) { $(s).style.display = 'none'; });
    setTimeout(function () { if (!ligada) { $('#off').style.display = 'flex'; document.body.classList.remove('ligada'); $('#barras').style.display = 'none'; } }, 430); $('#led').className = ''; $('#led7').textContent = ''; focaLigar(); return;
  }
  ligada = true; if (!audio) iniciaAudio(); audio.resume(); estalo(140, .3, 1); tb.className = 'tubo abre'; document.body.classList.add('ligada');
  $('#off').style.display = 'none'; $('#led').className = 'on'; chiado(true); mostraCanal(); pintaCanal(); sintonizar(); telaAcesa(true);
  if (MODO === 'tv') { var d = $('#tvdica'); d.style.opacity = 1; clearTimeout(ligar.t); ligar.t = setTimeout(function () { d.style.opacity = 0; }, 9000); }
}
function cinema() {
  var on = document.body.classList.toggle('cinema'); ajusta();
  if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); else if (!on && document.fullscreenElement) document.exitFullscreen();
}
document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) document.body.classList.remove('cinema'); ajusta(); });
var ACOES = {
  chup: function () { trocar(idx + 1); }, chdown: function () { trocar(idx - 1); },
  volup: function () { volume = Math.min(100, volume + 5); mudo = false; aplicarVolume(); mostraVol(); }, voldown: function () { volume = Math.max(0, volume - 5); aplicarVolume(); mostraVol(); },
  mute: function () { mudo = !mudo; aplicarVolume(); mostraVol(); }, info: function () { mostraInfo(); }
};
function acao(k) {
  if (k === 'power') return ligar(); if (k === 'guide') return guiaAberto() ? fechaGuia() : abreGuia(); if (k === 'full') return cinema();
  if (k === 'vivo') return mudaModo(modo === 'vivo' ? 'maratona' : 'vivo'); if (k === 'anomais') return mudaAno(1); if (k === 'anomenos') return mudaAno(-1);
  if (!ligada) return; if (/^\d$/.test(k)) return digitar(k); if (ACOES[k]) ACOES[k]();
}
// ---- teclado do PC e controle remoto da Smart TV ----
var VOLTAR = { Backspace: 1, Escape: 1, GoBack: 1, BrowserBack: 1, XF86Back: 1 };
document.addEventListener('keydown', function (e) {
  var kc = e.keyCode, voltar = VOLTAR[e.key] || kc === 10009 || kc === 461 || kc === 8, ok = e.key === 'Enter' || kc === 13 || kc === 23, noBotao = document.activeElement && document.activeElement.tagName === 'BUTTON' && MODO === 'pc';
  var comuns = { l: 'vivo', L: 'vivo', ColorF1Green: 'vivo', ColorF2Yellow: 'anomais', ColorF3Blue: 'anomenos', ',': 'anomenos', '.': 'anomais', f: 'full', F: 'full', p: 'power', P: 'power' }, cor = { 404: 'vivo', 405: 'anomais', 406: 'anomenos' };
  if (comuns[e.key] || cor[kc]) { e.preventDefault(); return acao(comuns[e.key] || cor[kc]); }
  if (guiaAberto()) {
    var g = $('#guide');
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); guiaCanal = (guiaCanal + (e.key === 'ArrowRight' ? 1 : -1) + CANAIS.length) % CANAIS.length; return desenhaGuia(); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); g.scrollTop += (e.key === 'ArrowDown' ? 1 : -1) * g.clientHeight * .4; return; }
    if (ok && !noBotao) { e.preventDefault(); fechaGuia(); if (!ligada) ligar(); if (guiaCanal !== idx) trocar(guiaCanal); return; }
    if (voltar || e.key === 'g' || e.key === 'G') { e.preventDefault(); fechaGuia(); } return;
  }
  if (!ligada) { if (ok && !noBotao) { e.preventDefault(); ligar(); } else if (e.key === 'g' || e.key === 'G') abreGuia(); return; }
  if (ok && !noBotao) { e.preventDefault(); if ($('#info').style.display === 'block') { $('#info').style.display = 'none'; abreGuia(); } else mostraInfo(); return; }
  if (voltar) { if ($('#info').style.display === 'block') { e.preventDefault(); $('#info').style.display = 'none'; } return; }
  if (e.key === 'b' || e.key === 'B') return bombril();
  var map = { ArrowUp: 'chup', PageUp: 'chup', ChannelUp: 'chup', ArrowDown: 'chdown', PageDown: 'chdown', ChannelDown: 'chdown', ArrowRight: 'volup', ArrowLeft: 'voldown', AudioVolumeUp: 'volup', AudioVolumeDown: 'voldown', '+': 'volup', '=': 'volup', '-': 'voldown', m: 'mute', M: 'mute', AudioVolumeMute: 'mute', i: 'info', I: 'info', Info: 'info', g: 'guide', G: 'guide', Guide: 'guide', ColorF0Red: 'guide' };
  var cod = { 427: 'chup', 428: 'chdown', 33: 'chup', 34: 'chdown', 403: 'guide', 457: 'info', 166: 'chup', 167: 'chdown' }, k = /^\d$/.test(e.key) ? e.key : (map[e.key] || cod[kc]);
  if (!k && kc >= 48 && kc <= 57) k = String(kc - 48); if (!k && kc >= 96 && kc <= 105) k = String(kc - 96); if (k) { e.preventDefault(); acao(k); }
});
function focaLigar() { if (MODO === 'tv') setTimeout(function () { $('#powerBtn').focus(); }, 50); }
// ---- toque: deslizar troca de canal, tocar mostra a informação ----
var tY = null, tX = 0, tT = 0, tBarra = 0;
$('#clique').addEventListener('touchstart', function (e) { var t = e.touches[0]; tY = t.clientY; tX = t.clientX; tT = Date.now(); }, { passive: true });
$('#clique').addEventListener('touchend', function (e) {
  if (tY === null) return; var t = e.changedTouches[0], dy = t.clientY - tY, dx = t.clientX - tX; tY = null;
  if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx)) { e.preventDefault(); return acao(dy < 0 ? 'chup' : 'chdown'); }
  if (Math.abs(dx) < 15 && Math.abs(dy) < 15 && Date.now() - tT < 500) { e.preventDefault(); cliqueTela(); if (ligada) mostraInfo(); document.body.classList.add('barra'); clearTimeout(tBarra); tBarra = setTimeout(function () { document.body.classList.remove('barra'); }, 5000); }
});
$('#clique').onclick = function () { if (MODO !== 'mobile') { cliqueTela(); if (ligada) mostraInfo(); } };
$('#aviso').onclick = cliqueTela; $('#powerBtn').onclick = ligar; $('#antena').onclick = bombril; $('#osdSinal').onclick = bombril;
['#remote', '#mbar', '.painel', '.teclas'].forEach(function (s) { $(s).addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return; if (b.dataset.n) { CANAIS.forEach(function (c, i) { if (c.numero === +b.dataset.n) { if (!ligada) ligar(); trocar(i); } }); } else acao(b.dataset.k); if (MODO === 'pc') b.blur();
  clearTimeout(tBarra); tBarra = setTimeout(function () { document.body.classList.remove('barra'); }, 5000);
}); });
$('#kCanal').addEventListener('wheel', function (e) { e.preventDefault(); acao(e.deltaY < 0 ? 'chup' : 'chdown'); }, { passive: false });
$('#kVol').addEventListener('wheel', function (e) { e.preventDefault(); acao(e.deltaY < 0 ? 'volup' : 'voldown'); }, { passive: false });
// se a aba ficou em segundo plano, volta para o ponto certo da grade
document.addEventListener('visibilitychange', function () { if (!document.hidden && ligada) { sintonizar(); telaAcesa(true); } });

// ================== início ==================
$('#chips').innerHTML = CANAIS.map(function (c) { return '<button data-n="' + c.numero + '">' + d2(c.numero) + ' ' + esc(c.nome) + '</button>'; }).join('');
if (location.protocol === 'file:') $('#off').innerHTML = '<div id="barrasTxt" style="display:block">Abra pelo iniciar.bat. O YouTube não toca em página aberta direto do arquivo.</div>';
Promise.all(['epoca.json', 'acervo.json', 'grade.json'].map(function (u) { return fetch(u).then(function (r) { return r.json(); }); })).then(function (r) {
  ERA = r[0]; ACERVO = r[1]; series = r[2].series || {}; r[2].canais.forEach(function (c) { velha[c.numero === 2 ? 3 : c.numero] = c; });
  modo = ler('modo', 'vivo'); ano = ler('ano', 'auto'); var n = +ler('canal', 5); CANAIS.forEach(function (c, i) { if (c.numero === n) idx = i; });
  relogio(); setInterval(relogio, 1000); pintaCanal(); $('#kVol i').style.transform = 'rotate(' + (volume * 2.7 - 135) + 'deg)'; focaLigar();
  var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
}).catch(function (e) { aviso('Não consegui ler a programação: ' + e.message); });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(function () {});
