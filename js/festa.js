// Clima das datas comemorativas: um visual por mês, pela data daquele mês (fogos no
// Ano Novo, confete no Carnaval, folhas no outono, ovinhos na Páscoa, bandeirinhas
// na Festa Junina, pipas em agosto, Nossa Senhora Aparecida em outubro, neve no Natal...).
// As partículas do mês de hoje caem bem suaves num <canvas> fixo que não recebe
// toques, e um enfeite
// pequeno fica em cima do quadradinho de cada mês, com o tema dele (enfeiteHtml).
// Para testar outro mês: ?festa=6 (número do mês) ou ?festa=natal.
(function () {
  "use strict";

  var C = {
    natal: ["#FF4D5E", "#FFD45C", "#2EE59D", "#38B6FF", "#FF8AC0"],
    ouro: ["#FFD45C", "#FFF3C4", "#FFFFFF", "#E8C873"],
    carnaval: ["#FF2E92", "#FFD45C", "#00E5FF", "#2EE59D", "#A66BFF", "#FF8A3D"],
    outono: ["#FF8A3D", "#FFC233", "#E0603A", "#C9A227"],
    pastel: ["#FFB3C7", "#FFE59A", "#B8F2D0", "#B9D8FF", "#D9C2FF"],
    trabalho: ["#FFA726", "#FFD45C", "#9AA8B4"],
    junina: ["#FF4D5E", "#FFD45C", "#2EE59D", "#38B6FF", "#FF8A3D", "#FF8AC0"],
    fogueira: ["#FFB020", "#FF7A1A", "#FFD45C"],
    sp: ["#FFFFFF", "#E0283C", "#8C98A4"],
    pipa: ["#FF4D5E", "#FFD45C", "#38B6FF", "#2EE59D", "#A66BFF"],
    brasil: ["#00B347", "#FFDF00", "#2F6BFF"],
    cores: ["#FF5C6A", "#FFD45C", "#00C8E8", "#2EE59D", "#A66BFF"],
    ceu: ["#FFFFFF", "#9CC8FF", "#FFDF00"]
  };

  // um visual por mês, pela data comemorativa daquele mês: o que cai pela tela
  // (tipo, cores, densidade) e o enfeite do quadradinho do mês na linha dos meses
  var MESES = [
    { tema: "anonovo", titulo: "Ano Novo", part: [["fogo", C.ouro, 0.25], ["brilho", C.ouro, 0.5]], enf: "fogos", enfCores: C.ouro },
    { tema: "carnaval", titulo: "Carnaval", part: [["confete", C.carnaval, 1], ["serpentina", C.carnaval, 0.2]], enf: "confete", enfCores: C.carnaval },
    { tema: "outono", titulo: "Outono", part: [["folha", C.outono, 0.6]], enf: "folhas", enfCores: C.outono },
    { tema: "pascoa", titulo: "Páscoa", part: [["ovo", C.pastel, 0.38], ["coelho", ["#F4EEE6", "#E6D3BC", "#CFC6BD"], 0.07]], enf: "ovos", enfCores: C.pastel },
    { tema: "trabalho", titulo: "Dia do Trabalho", part: [["engrenagem", C.trabalho, 0.35]], enf: "engrenagens", enfCores: C.trabalho },
    { tema: "junina", titulo: "Festa Junina", part: [["junina", C.junina, 0.5], ["faisca", C.fogueira, 0.4]], enf: "bandeirinhas", enfCores: C.junina },
    { tema: "novejulho", titulo: "9 de Julho", part: [["confete", C.sp, 0.5], ["brilho", ["#FFFFFF", "#E0283C"], 0.3]], enf: "sp", enfCores: C.sp },
    { tema: "agosto", titulo: "Ventos de agosto", part: [["pipa", C.pipa, 0.22]], enf: "pipas", enfCores: C.pipa },
    { tema: "independencia", titulo: "Independência do Brasil", part: [["confete", C.brasil, 0.6], ["brilho", ["#FFFFFF", "#FFDF00"], 0.3]], enf: "brasil", enfCores: C.brasil },
    { tema: "aparecida", titulo: "Nossa Senhora Aparecida", part: [["brilho", C.ouro, 0.6], ["petala", ["#FFFFFF", "#FFB3C7", "#9CC8FF"], 0.25]], enf: "aparecida", enfCores: C.ouro },
    { tema: "republica", titulo: "Proclamação da República", part: [["cavaleiro", ["#E8EEF5"], 0.05], ["brilho", C.ceu, 0.6]], enf: "estrelas", enfCores: C.ceu },
    { tema: "natal", titulo: "Natal", part: [["neve", ["#FFFFFF"], 1]], enf: "luzes", enfCores: C.natal }
  ];
  // mês sem feriado: folhinhas de calendário em branco caindo (dias comuns, nada marcado)
  var SEM_FERIADO = { tema: "semferiado", titulo: "Sem feriado", part: [["folhinha", ["#C9D3DC", "#B7C3CE", "#DDE4EA"], 0.4]] };
  var TEMAS = {};
  MESES.forEach(function (m, i) { m.mes = i; TEMAS[m.tema] = m; });

  // para testar: ?festa=natal (nome do tema) ou ?festa=6 (número do mês)
  function forcado() {
    var f = null;
    try { f = new URLSearchParams(location.search).get("festa"); } catch (e) { /* sem URL */ }
    if (!f) return null;
    if (TEMAS[f]) return TEMAS[f];
    return MESES[+f - 1] || null;
  }

  // o mês tem feriado ou ponto facultativo na lista da linha dos meses (js/feriados.js)?
  // (ponto facultativo dentro de um recesso não conta, como na linha dos meses)
  function temFeriado(ano, mi) {
    if (!window.Feriados) return true;
    var ini = ano + "-" + String(mi + 1).padStart(2, "0") + "-01", fim = ini.slice(0, 8) + String(new Date(ano, mi + 1, 0).getDate()).padStart(2, "0");
    var recs = [ano - 1, ano, ano + 1].reduce(function (l, a) { return l.concat(window.Feriados.doAno(a)); }, []).filter(function (f) { return f.tipo === "recesso"; });
    var lista = window.Feriados.doAno(ano);
    if (!lista.length) return true;   // ano sem lista de feriados: fica o tema do mês
    return lista.some(function (f) {
      if (f.tipo === "recesso" || f.inicio > fim || f.fim < ini) return false;
      return !(f.tipo === "ponto" && recs.some(function (r) { return f.inicio >= r.inicio && f.fim <= r.fim; }));
    });
  }

  // o visual de agora: o do mês de hoje (mês sem feriado: nada cai pela tela)
  function temaAgora() {
    var h = new Date();
    return forcado() || (temFeriado(h.getFullYear(), h.getMonth()) ? MESES[h.getMonth()] : null);
  }

  // ---------- enfeite do quadradinho do mês ----------
  // Natal (pisca-pisca) e junho (bandeirinhas) repetem um varal pela largura toda;
  // os outros meses têm uma cena pequena e variada no centro (26 x 9).
  function f(n) { return Math.round(n * 100) / 100; }
  // movimento: só no enfeite do mês atual (VIVO); os outros meses ficam parados
  var VIVO = false, PISCA = false;   // PISCA: só acender e apagar (vale mesmo com "reduzir movimento")
  function rep(dur, ini) { return ' dur="' + dur + 's" begin="' + (ini || 0) + 's" repeatCount="indefinite"'; }
  // balança em volta de um ponto (graus)
  function gira(c, cx, cy, ang, dur, ini) {
    if (!VIVO) return c;
    return '<g transform="translate(' + cx + ' ' + cy + ')"><g><animateTransform attributeName="transform" type="rotate" values="' + (-ang) + ';' + ang + ';' + (-ang) + '"' + rep(dur, ini) + '/><g transform="translate(' + (-cx) + ' ' + (-cy) + ')">' + c + '</g></g></g>';
  }
  // gira sem parar (engrenagem); sentido 1 ou -1
  function roda360(c, cx, cy, dur, sentido) {
    if (!VIVO) return c;
    return '<g><animateTransform attributeName="transform" type="rotate" from="0 ' + cx + ' ' + cy + '" to="' + (360 * sentido) + ' ' + cx + ' ' + cy + '"' + rep(dur) + '/>' + c + '</g>';
  }
  // sobe e desce de leve
  function flutua(c, dy, dur, ini) {
    if (!VIVO) return c;
    return '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ' + (-dy) + ';0 0"' + rep(dur, ini) + '/>' + c + '</g>';
  }
  // acende e apaga
  function pisca(c, dur, ini, min) {
    if (!PISCA) return c;
    return '<g><animate attributeName="opacity" values="1;' + (min == null ? 0.25 : min) + ';1"' + rep(dur, ini) + '/>' + c + '</g>';
  }
  // fogo de artifício: estoura (cresce e some) e volta
  function fogo(x, y, r, n, c, ini) {
    var d = "";
    for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n; d += "M" + f(Math.cos(a) * r * 0.35) + " " + f(Math.sin(a) * r * 0.35) + "L" + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r); }
    var corpo = '<path d="' + d + '" stroke="' + c + '" stroke-width=".7" stroke-linecap="round"/><circle r=".6" fill="' + c + '"/>';
    var an = VIVO ? '<animateTransform attributeName="transform" type="scale" values=".2;1;1.08" keyTimes="0;.35;1"' + rep(1.8, ini) + '/><animate attributeName="opacity" values="0;1;0" keyTimes="0;.3;1"' + rep(1.8, ini) + '/>' : "";
    return '<g transform="translate(' + x + ' ' + y + ')"><g>' + an + corpo + '</g></g>';
  }
  function estrelaSvg(x, y, r, c) {
    var d = "";
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + f(x + Math.cos(a) * rr) + " " + f(y + Math.sin(a) * rr); }
    return '<path d="' + d + 'Z" fill="' + c + '"/>';
  }
  function folha(x, y, ang, c, e, ini) { return gira('<path d="M0 -3 Q2.2 0 0 3 Q-2.2 0 0 -3Z" fill="' + c + '" transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + e + ')"/>', x, y - 2, 14, 2.4, ini); }
  function ovo(x, y, e, c, ini) { return gira('<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><path d="M0 -2.6 C2 -2.6 2 2.2 0 2.2 C-2 2.2 -2 -2.6 0 -2.6Z" fill="' + c + '"/><path d="M-1.5 -.2 l.75 -.6 .75 .6 .75 -.6 .75 .6" stroke="#fff" stroke-width=".5" fill="none"/></g>', x, y + 2, 10, 1.6, ini); }
  function roda(x, y, r, n, c, sentido, dur) {
    var d = "";
    for (var i = 0; i < n * 4; i++) { var a = i * Math.PI / (n * 2), rr = (i % 4 < 2) ? r : r * 0.74; d += (i ? "L" : "M") + f(x + Math.cos(a) * rr) + " " + f(y + Math.sin(a) * rr); }
    var h = r * 0.32;
    return roda360('<path fill-rule="evenodd" fill="' + c + '" d="' + d + 'Z M' + f(x - h) + ' ' + y + ' a' + f(h) + ' ' + f(h) + ' 0 1 0 ' + f(2 * h) + ' 0 a' + f(h) + ' ' + f(h) + ' 0 1 0 ' + f(-2 * h) + ' 0Z"/>', x, y, dur, sentido);
  }
  function balao(x, y, rx, c, ax, ini) { return flutua('<path d="M' + x + ' ' + f(y + rx * 1.2) + ' Q' + f((x + ax) / 2 + 0.6) + ' ' + f(y + rx * 1.2 + 2) + ' ' + ax + ' 8.8" stroke="#9AA8B4" stroke-width=".35" fill="none"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + f(rx * 1.2) + '" fill="' + c + '"/><ellipse cx="' + f(x - rx * 0.35) + '" cy="' + f(y - rx * 0.4) + '" rx="' + f(rx * 0.25) + '" ry="' + f(rx * 0.35) + '" fill="#fff" opacity=".45"/>', 0.8, 2.6, ini); }
  // fitas onduladas dos lados da bandeira (balançam)
  function fita(x, dir, c1, c2) {
    var s = dir;
    var f1 = '<path d="M' + x + ' 2.6 q' + (2 * s) + ' -1.6 ' + (4 * s) + ' 0 t' + (4 * s) + ' 0" stroke="' + c1 + '" stroke-width=".9" fill="none" stroke-linecap="round"/>';
    var f2 = '<path d="M' + x + ' 5.4 q' + (2 * s) + ' 1.6 ' + (4 * s) + ' 0 t' + (4 * s) + ' 0" stroke="' + c2 + '" stroke-width=".9" fill="none" stroke-linecap="round"/>';
    return gira(f1, x, 2.6, 7, 1.6, 0) + gira(f2, x, 5.4, 7, 1.6, 0.8);
  }
  // bandeira tremulando (inclina de leve para um lado e para o outro)
  function bandeira(c) {
    if (!VIVO) return c;
    return '<g transform="translate(8 1)"><g><animateTransform attributeName="transform" type="skewY" values="0;5;0;-5;0"' + rep(2.2) + '/><g transform="translate(-8 -1)">' + c + '</g></g></g>';
  }
  var BANDEIRA_SP = '<g transform="translate(8 1)"><rect width="10" height="7" rx=".6" fill="#FFFFFF"/><rect y="1.4" width="10" height="1.4" fill="#1F2933"/><rect y="4.2" width="10" height="1.4" fill="#1F2933"/><rect width="4" height="3.4" fill="#E0283C"/><circle cx="2" cy="1.7" r="1" fill="#fff"/></g>';
  var BANDEIRA_BR = '<g transform="translate(8 1)"><rect width="10" height="7" rx=".6" fill="#00B347"/><path d="M5 .8 L9.2 3.5 L5 6.2 L.8 3.5 Z" fill="#FFDF00"/><circle cx="5" cy="3.5" r="1.6" fill="#2F6BFF"/><path d="M3.5 3.3 Q5 2.7 6.5 3.5" stroke="#fff" stroke-width=".35" fill="none"/></g>';

  var CENAS = {
    anonovo: function () { return fogo(13, 4.4, 3.9, 12, "#FFD45C", 0) + fogo(5, 3, 2.4, 8, "#FFFFFF", 0.6) + fogo(21, 5.4, 2.7, 10, "#FFF3C4", 1.2) + pisca('<circle cx="9" cy="7.6" r=".5" fill="#FFD45C"/><circle cx="24.5" cy="1.5" r=".45" fill="#E8C873"/>', 1.1, 0) + pisca('<circle cx="17.5" cy="1.3" r=".5" fill="#fff"/><circle cx="1.6" cy="7" r=".45" fill="#FFF3C4"/>', 1.1, 0.55); },
    carnaval: function () {
      return gira('<path d="M1.5 1.5 q1.6 1.8 0 3.4 t0 3.4" stroke="#FFD45C" stroke-width=".7" fill="none"/>', 1.5, 1.5, 12, 1.4, 0) + gira('<path d="M24.5 1.2 q-1.6 1.8 0 3.4 t0 3.4" stroke="#00E5FF" stroke-width=".7" fill="none"/>', 24.5, 1.2, 12, 1.4, 0.7) +
        flutua('<path d="M8 3.2 Q13 1.6 18 3.2 Q18.4 6.6 15.2 7.2 Q13 6.1 10.8 7.2 Q7.6 6.6 8 3.2Z" fill="#A66BFF"/><ellipse cx="11" cy="4.5" rx="1.25" ry=".8" fill="#0E1722"/><ellipse cx="15" cy="4.5" rx="1.25" ry=".8" fill="#0E1722"/>' +
          gira('<path d="M17.3 3 Q19.5 .2 21.2 .9 Q19.6 2 18 3.6Z" fill="#FF2E92"/>', 17.6, 3.2, 10, 1.2, 0) + gira('<path d="M8.7 3 Q6.8 .6 5.2 1.4 Q6.7 2.2 8.1 3.6Z" fill="#FFD45C"/>', 8.4, 3.2, 10, 1.2, 0.6), 0.6, 1.2) +
        pisca('<circle cx="4.3" cy="6.4" r=".8" fill="#2EE59D"/><circle cx="21.6" cy="7" r=".8" fill="#FF2E92"/>', 0.9, 0, 0.3) + pisca('<rect x="5.6" y="3.6" width=".9" height="1.8" transform="rotate(30 6 4.5)" fill="#FF8A3D"/><rect x="21.8" y="3.4" width=".9" height="1.8" transform="rotate(-25 22.2 4.3)" fill="#2EE59D"/>', 0.9, 0.45, 0.3);
    },
    outono: function () { return '<path d="M.5 6.4 Q13 1.6 25.5 5.8" stroke="#8B5A2B" stroke-width=".6" fill="none"/>' + folha(3.6, 5, -50, "#FF8A3D", 0.9, 0) + folha(7.6, 3.6, 25, "#FFC233", 0.8, 0.4) + folha(11.8, 3.1, -15, "#E0603A", 1.1, 0.8) + folha(15.8, 3.3, 40, "#C9A227", 0.85, 1.2) + folha(19.8, 4.2, -30, "#FF8A3D", 1, 1.6) + folha(23.4, 5.2, 55, "#E0603A", 0.75, 2); },
    pascoa: function () {
      var g = "";
      for (var x = 0; x <= 26; x += 1.3) g += (x ? "L" : "M") + f(x) + " " + (x % 2.6 < 1.3 ? 8.9 : 7.7);
      return '<path d="' + g + '" stroke="#7BD88F" stroke-width=".5" fill="none" opacity=".75"/>' +
        flutua(gira('<ellipse cx="11.6" cy="2.7" rx=".95" ry="2.3" fill="#F4F1EA"/><ellipse cx="11.6" cy="2.9" rx=".4" ry="1.5" fill="#FFB3C7"/>', 11.6, 4.8, 9, 1.6, 0) + gira('<ellipse cx="14.4" cy="2.7" rx=".95" ry="2.3" fill="#F4F1EA"/><ellipse cx="14.4" cy="2.9" rx=".4" ry="1.5" fill="#FFB3C7"/>', 14.4, 4.8, 9, 1.6, 0.8) +
        '<circle cx="13" cy="6.3" r="2.4" fill="#F4F1EA"/><circle cx="12.1" cy="5.9" r=".3" fill="#1F2933"/><circle cx="13.9" cy="5.9" r=".3" fill="#1F2933"/><circle cx="13" cy="6.7" r=".35" fill="#FF8AC0"/>', 0.7, 0.9) +
        ovo(5, 6.1, 1, "#FFB3C7", 0) + ovo(8.2, 7, 0.7, "#B9D8FF", 0.4) + ovo(18, 7, 0.75, "#FFE59A", 0.8) + ovo(21.4, 6.1, 1, "#B8F2D0", 1.2) + ovo(24.6, 7.2, 0.6, "#D9C2FF", 0.2);
    },
    trabalho: function () { return roda(10.5, 4.6, 3.7, 6, "#FFA726", 1, 8) + roda(16.1, 3.2, 2.3, 5, "#9AA8B4", -1, 5) + roda(4.6, 6.2, 1.7, 4, "#FFD45C", -1, 4) + gira('<g transform="rotate(-35 22 4.5)"><rect x="21.6" y="3.4" width=".8" height="5" rx=".3" fill="#C9A227"/><rect x="20" y="2.2" width="4" height="1.6" rx=".4" fill="#9AA8B4"/></g>', 23.5, 8, 18, 0.9, 0); },
    novejulho: function () { return fita(8, -1, "#FFFFFF", "#E0283C") + fita(18, 1, "#E0283C", "#FFFFFF") + bandeira(BANDEIRA_SP) + pisca(estrelaSvg(2.2, 7.4, 1, "#FFFFFF"), 1.4, 0) + pisca(estrelaSvg(23.8, 1.4, 0.9, "#E0283C"), 1.4, 0.7); },
    agosto: function () {
      return pisca('<path d="M19 2.4 q2 -.9 4 0 t3 0" stroke="#fff" stroke-width=".35" fill="none" opacity=".5"/>', 1.6, 0, 0) + pisca('<path d="M17.5 6.6 q2 -.9 4 0 t4 0" stroke="#fff" stroke-width=".35" fill="none" opacity=".5"/>', 1.6, 0.8, 0) +
        gira(flutua('<path d="M12 .4 L15 3.4 L12 7 L9 3.4Z" fill="#FF4D5E"/><path d="M12 .4 V7 M9 3.4 H15" stroke="#fff" stroke-width=".35" opacity=".7"/><path d="M12 7 q1.6 .8 2.6 .2 t2.8 .4 2.4 -.6" stroke="#FFD45C" stroke-width=".45" fill="none"/><path d="M14.3 7.6 l.6 -.6 .1 .9Z M17 7.7 l.6 -.6 .1 .9Z" fill="#38B6FF"/>', 0.7, 2, 0), 12, 3.6, 8, 2.4, 0) +
        gira('<path d="M4.5 1.2 L6.3 3 L4.5 5.2 L2.7 3Z" fill="#2EE59D"/><path d="M4.5 5.2 q-.8 1 0 1.8 t0 1.6" stroke="#A66BFF" stroke-width=".4" fill="none"/>', 4.5, 3.2, 10, 1.8, 0.5);
    },
    independencia: function () { return fita(8, -1, "#00B347", "#FFDF00") + fita(18, 1, "#FFDF00", "#00B347") + bandeira(BANDEIRA_BR) + pisca(estrelaSvg(2.2, 7.4, 1, "#FFDF00"), 1.4, 0) + pisca(estrelaSvg(23.8, 1.4, 0.9, "#FFFFFF"), 1.4, 0.7); },
    // Nossa Senhora Aparecida: manto azul com borda dourada, coroa e rosto escuro,
    // com uma luz dourada atrás que acende e apaga devagar, rosas e estrelinhas dos lados
    aparecida: function () {
      var r = "";
      for (var i = 0; i < 14; i++) { var a = i * Math.PI / 7; r += "M" + f(13 + Math.cos(a) * 2.6) + " " + f(4.6 + Math.sin(a) * 2.6) + "L" + f(13 + Math.cos(a) * 4.2) + " " + f(4.6 + Math.sin(a) * 4.2); }
      return pisca('<circle cx="13" cy="4.6" r="3.6" fill="#FFD45C" opacity=".22"/><path d="' + r + '" stroke="#FFD45C" stroke-width=".35" stroke-linecap="round" opacity=".8"/>', 2.4, 0, 0.3) +
        '<path d="M13 1.5 Q15.7 3.6 16.2 8.7 L9.8 8.7 Q10.3 3.6 13 1.5Z" fill="#1F4FA8" stroke="#E8C873" stroke-width=".4" stroke-linejoin="round"/>' +
        '<path d="M13 3.6 V8.5" stroke="#E8C873" stroke-width=".25" opacity=".7"/>' +
        '<ellipse cx="13" cy="2.75" rx=".62" ry=".72" fill="#5A3A26"/>' +
        '<path d="M12.6 4.6 L13 3.9 L13.4 4.6 L13 5.4Z" fill="#5A3A26"/>' +
        '<path d="M11.9 1.95 L12.05 .7 L12.5 1.3 L13 .3 L13.5 1.3 L13.95 .7 L14.1 1.95Z" fill="#FFD45C" stroke="#C9A227" stroke-width=".15"/>' +
        pisca(estrelaSvg(5.4, 2.6, 0.9, "#FFD45C") + estrelaSvg(20.8, 6.6, 0.8, "#FFFFFF"), 2.4, 0.8, 0.3) +
        pisca(estrelaSvg(20.6, 2.2, 0.8, "#FFF3C4") + estrelaSvg(5.6, 6.8, 0.7, "#FFFFFF"), 2.4, 1.6, 0.3) +
        flutua('<circle cx="2.6" cy="5" r=".9" fill="#FF8AC0"/><circle cx="2.6" cy="5" r=".4" fill="#FF4D7A"/>', 0.4, 2.6, 0) +
        flutua('<circle cx="23.4" cy="4.2" r=".9" fill="#FFFFFF"/><circle cx="23.4" cy="4.2" r=".4" fill="#FFB3C7"/>', 0.4, 2.6, 1.3);
    },
    republica: function () {
      return '<path d="M13 1.6 V7.3 M10 4.4 H16.2" stroke="#9CC8FF" stroke-width=".3" opacity=".5"/>' +
        pisca(estrelaSvg(13, 1.5, 1.4, "#FFFFFF"), 1.6, 0) + pisca(estrelaSvg(13, 7.4, 1.6, "#FFDF00"), 1.6, 0.8) + pisca(estrelaSvg(9.8, 4.4, 1.2, "#9CC8FF"), 1.6, 0.4) + pisca(estrelaSvg(16.4, 3.9, 1.1, "#FFFFFF"), 1.6, 1.2) + estrelaSvg(14.7, 5.7, 0.6, "#FFFFFF") +
        pisca(estrelaSvg(3.8, 3, 0.8, "#9CC8FF") + estrelaSvg(20.8, 6.6, 0.7, "#FFDF00"), 1.2, 0.3, 0.1) + pisca(estrelaSvg(6.4, 6.8, 0.6, "#FFFFFF") + estrelaSvg(23.6, 2.4, 0.9, "#FFFFFF"), 1.2, 0.9, 0.1);
    }
  };

  // mês sem feriado: o mesmo desenho em todos — uma folhinha de calendário cinza
  // com os dias comuns acendendo um por um (os dias passam, sem nada a comemorar).
  // Só acende e apaga, então vale também com "reduzir movimento".
  function semFeriadoSvg() {
    var g = '<path d="M11 .5 V2 M15 .5 V2" stroke="#9AA8B4" stroke-width=".5" stroke-linecap="round"/>' +
      '<rect x="9.4" y="1.2" width="7.2" height="7.4" rx=".8" fill="#243140" stroke="#5F6E7A" stroke-width=".4"/>' +
      '<path d="M9.6 2.9 H16.4" stroke="#5F6E7A" stroke-width=".4"/>';
    var xs = [10.9, 13, 15.1], ys = [4.5, 6.8];
    for (var k = 0; k < 6; k++) {
      var x = xs[k % 3], y = ys[Math.floor(k / 3)];
      g += '<circle cx="' + x + '" cy="' + y + '" r=".55" fill="#5F6E7A"/>';
      if (PISCA) g += '<circle cx="' + x + '" cy="' + y + '" r=".7" fill="#9CC8FF" opacity="0"><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.08;.17;1"' + rep(6, k) + '/></circle>';
    }
    return g;
  }
  function semFeriadoHtml(viewBox) {
    return '<svg class="fer-icone" width="18" height="16" viewBox="' + (viewBox || "8 0 10 9") + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + semFeriadoSvg() + '</svg>';
  }

  // ---------- desenho pequeno de cada feriado (lista do calendário do mês) ----------
  // bandeira num mastro, tremulando (x, y: canto de cima do pano)
  function bandeiraEm(c, x, y) {
    if (!VIVO) return c;
    return '<g transform="translate(' + x + ' ' + y + ')"><g><animateTransform attributeName="transform" type="skewY" values="0;5;0;-5;0"' + rep(2.2) + '/><g transform="translate(' + (-x) + ' ' + (-y) + ')">' + c + '</g></g></g>';
  }
  // varal curto (pisca-pisca ou bandeirinhas) entre x0 e x1
  function varal(tipo, x0, x1, cores) {
    var passo = tipo === "luzes" ? 2.9 : 3.2, n = Math.max(2, Math.floor((x1 - x0) / passo)), p = (x1 - x0) / n, v = "", fio = "M" + f(x0) + " 1.4";
    for (var k = 0; k < n; k++) {
      var x = f(x0 + p * (k + 0.5)), c = cores[k % cores.length];
      v += tipo === "luzes"
        ? '<rect x="' + f(x - 0.45) + '" y="1.9" width=".9" height=".8" fill="#7C8A96"/>' + pisca('<ellipse cx="' + x + '" cy="4.3" rx="1.05" ry="1.6" fill="' + c + '"/>', 2.4, (k % 3) * 0.8, 0.25)
        : gira('<path d="M' + f(x - 1.3) + ' 1.6 H' + f(x + 1.3) + ' V5.2 L' + x + ' 4.1 L' + f(x - 1.3) + ' 5.2 Z" fill="' + c + '"/>', x, 1.6, 9, 1.6 + (k % 3) * 0.2, (k % 5) * 0.25);
      fio += " Q" + x + " 2.6 " + f(x0 + p * (k + 1)) + " 1.4";
    }
    return '<path d="' + fio + '" stroke="#9AA8B4" stroke-width=".4" fill="none" opacity=".7"/>' + v;
  }
  // um desenho pequeno por tema, centrado em cx (cabe em ~9 de largura); w: largura da faixa
  var MINI = {
    cruz: function (cx) {   // cruz com luz suave atrás (Cinzas e Semana Santa)
      return pisca('<path d="M' + f(cx - 3.2) + ' 3.1 H' + f(cx + 3.2) + ' M' + cx + ' .2 V8" stroke="#FFF3C4" stroke-width="2.2" stroke-linecap="round" opacity=".25"/>', 2.4, 0, 0.2) +
        '<rect x="' + f(cx - 0.5) + '" y=".8" width="1" height="7.6" rx=".3" fill="#E8C873"/><rect x="' + f(cx - 2.3) + '" y="2.6" width="4.6" height="1" rx=".3" fill="#E8C873"/>' +
        '<path d="M' + f(cx - 3.4) + ' 8.6 Q' + cx + ' 7.6 ' + f(cx + 3.4) + ' 8.6Z" fill="#7BD88F" opacity=".7"/>';
    },
    servidor: function (cx) {   // prédio público com colunas
      var col = "";
      for (var i = 0; i < 4; i++) col += '<rect x="' + f(cx - 2.6 + i * 1.55) + '" y="3.6" width=".7" height="3.9" fill="#E8EEF2"/>';
      return '<path d="M' + f(cx - 3.6) + ' 3.3 L' + cx + ' .9 L' + f(cx + 3.6) + ' 3.3Z" fill="#9CC8FF"/>' + col +
        '<rect x="' + f(cx - 3.6) + '" y="7.6" width="7.2" height=".9" fill="#9CC8FF"/>' + pisca('<circle cx="' + cx + '" cy="2.4" r=".4" fill="#FFD45C"/>', 2.4, 0, 0.3);
    },
    anonovo: function (cx) { return fogo(cx, 4.3, 3.6, 10, "#FFD45C", 0) + fogo(f(cx + 2.8), 2, 1.6, 7, "#FFFFFF", 0.9); },
    aniversp: function (cx) {   // bolo de aniversário nas cores de São Paulo
      return '<rect x="' + f(cx - 3) + '" y="4.6" width="6" height="3.8" rx=".5" fill="#FFFFFF"/><rect x="' + f(cx - 3) + '" y="5.6" width="6" height=".8" fill="#E0283C"/><rect x="' + f(cx - 3) + '" y="7" width="6" height=".6" fill="#1F2933"/>' +
        '<path d="M' + f(cx - 3.8) + ' 8.6 H' + f(cx + 3.8) + '" stroke="#9AA8B4" stroke-width=".4" stroke-linecap="round"/><rect x="' + f(cx - 0.3) + '" y="2.6" width=".6" height="2" fill="#E0283C"/>' +
        pisca('<ellipse cx="' + cx + '" cy="1.8" rx=".5" ry=".85" fill="#FFD45C"/>', 1.2, 0, 0.4);
    },
    pascoa: function (cx) {
      return flutua('<ellipse cx="' + f(cx - 1.6) + '" cy="2.7" rx=".8" ry="2" fill="#F4F1EA"/><ellipse cx="' + f(cx + 0.6) + '" cy="2.7" rx=".8" ry="2" fill="#F4F1EA"/><ellipse cx="' + f(cx - 1.6) + '" cy="2.9" rx=".35" ry="1.3" fill="#FFB3C7"/><ellipse cx="' + f(cx + 0.6) + '" cy="2.9" rx=".35" ry="1.3" fill="#FFB3C7"/>' +
        '<circle cx="' + f(cx - 0.5) + '" cy="6.2" r="2.2" fill="#F4F1EA"/><circle cx="' + f(cx - 1.3) + '" cy="5.9" r=".28" fill="#1F2933"/><circle cx="' + f(cx + 0.3) + '" cy="5.9" r=".28" fill="#1F2933"/><circle cx="' + f(cx - 0.5) + '" cy="6.6" r=".32" fill="#FF8AC0"/>', 0.6, 0.9) + ovo(f(cx + 3.2), 7.1, 0.6, "#FFE59A", 0.4);
    },
    tiradentes: function (cx) {   // bandeira de Minas: triângulo vermelho no branco
      var x = f(cx - 2.8);
      return '<path d="M' + f(cx - 3.4) + ' .9 V8.7" stroke="#9AA8B4" stroke-width=".45" stroke-linecap="round"/>' +
        bandeiraEm('<rect x="' + x + '" y="1" width="6.4" height="4.6" rx=".4" fill="#FFFFFF"/><path d="M' + f(cx + 0.4) + ' 1.7 L' + f(cx + 2.1) + ' 4.8 L' + f(cx - 1.3) + ' 4.8 Z" fill="#E0283C"/>', x, 1);
    },
    corpus: function (cx) {   // ostensório: hóstia branca com raios dourados
      var r = "";
      for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; r += "M" + f(cx + Math.cos(a) * 1.7) + " " + f(3.4 + Math.sin(a) * 1.7) + "L" + f(cx + Math.cos(a) * 3.1) + " " + f(3.4 + Math.sin(a) * 3.1); }
      return pisca('<path d="' + r + '" stroke="#FFD45C" stroke-width=".45" stroke-linecap="round"/>', 2.4, 0, 0.35) +
        '<circle cx="' + cx + '" cy="3.4" r="1.5" fill="#FFFFFF" stroke="#E8C873" stroke-width=".4"/><rect x="' + f(cx - 0.3) + '" y="4.9" width=".6" height="2.8" fill="#E8C873"/><path d="M' + f(cx - 1.8) + ' 8.7 Q' + cx + ' 7 ' + f(cx + 1.8) + ' 8.7Z" fill="#E8C873"/>';
    },
    finados: function (cx) {   // vela acesa e flores
      return pisca('<circle cx="' + f(cx - 0.6) + '" cy="2.6" r="1.7" fill="#FFB020" opacity=".25"/>', 1.6, 0, 0.4) +
        '<rect x="' + f(cx - 1.5) + '" y="3.8" width="1.8" height="4.9" rx=".3" fill="#F4F1EA"/>' + pisca('<ellipse cx="' + f(cx - 0.6) + '" cy="2.7" rx=".6" ry="1.05" fill="#FFB020"/><ellipse cx="' + f(cx - 0.6) + '" cy="2.95" rx=".25" ry=".5" fill="#FFF3C4"/>', 1.2, 0, 0.55) +
        '<path d="M' + f(cx + 2) + ' 8.7 V6.4" stroke="#2EE59D" stroke-width=".35"/><circle cx="' + f(cx + 2) + '" cy="5.9" r=".9" fill="#D9C2FF"/><circle cx="' + f(cx + 2) + '" cy="5.9" r=".35" fill="#FFD45C"/>';
    },
    republica: function (cx) {
      return pisca(estrelaSvg(cx, 2.4, 1.6, "#FFFFFF"), 1.6, 0) + pisca(estrelaSvg(f(cx - 2.4), 6.3, 1.2, "#FFDF00"), 1.6, 0.8) + pisca(estrelaSvg(f(cx + 2.4), 6.5, 1.1, "#9CC8FF"), 1.6, 1.2);
    },
    consciencia: function (cx) {   // punho erguido num anel vermelho, amarelo e verde
      var anel = "", cs = ["#E0283C", "#FFD45C", "#00B347"], cir = 2 * Math.PI * 3.9;
      cs.forEach(function (c, i) { anel += '<circle cx="' + cx + '" cy="4.5" r="3.9" fill="none" stroke="' + c + '" stroke-width=".6" stroke-dasharray="' + f(cir / 3) + ' ' + f(cir * 2 / 3) + '" stroke-dashoffset="' + f(-cir * i / 3) + '"/>'; });
      return roda360(anel, cx, 4.5, 14, 1) +
        '<rect x="' + f(cx - 0.9) + '" y="5" width="1.8" height="3.4" fill="#5A3A26"/><rect x="' + f(cx - 1.6) + '" y="1.6" width="3.2" height="3.8" rx=".7" fill="#5A3A26"/>' +
        '<path d="M' + f(cx - 0.8) + ' 1.8 V3.2 M' + cx + ' 1.8 V3.2 M' + f(cx + 0.8) + ' 1.8 V3.2 M' + f(cx - 1.4) + ' 3.6 H' + f(cx + 0.6) + '" stroke="#2E1C10" stroke-width=".22" stroke-linecap="round"/>';
    },
    justica: function (cx) {   // balança da justiça
      var prato = function (x) { return '<path d="M' + x + ' 2.2 L' + f(x - 1.1) + ' 5 M' + x + ' 2.2 L' + f(x + 1.1) + ' 5" stroke="#E8C873" stroke-width=".25"/><path d="M' + f(x - 1.4) + ' 5 H' + f(x + 1.4) + ' Q' + x + ' 6.8 ' + f(x - 1.4) + ' 5Z" fill="#FFD45C"/>'; };
      return '<path d="M' + cx + ' 1.6 V8 M' + f(cx - 1.8) + ' 8.5 H' + f(cx + 1.8) + '" stroke="#E8C873" stroke-width=".55" stroke-linecap="round"/><circle cx="' + cx + '" cy="1.4" r=".5" fill="#FFD45C"/>' +
        gira('<path d="M' + f(cx - 3) + ' 2.2 H' + f(cx + 3) + '" stroke="#E8C873" stroke-width=".45" stroke-linecap="round"/>' + prato(f(cx - 3)) + prato(f(cx + 3)), cx, 2.2, 6, 2.4, 0);
    }
  };

  // o desenho de cada feriado, pelo nome dele: a cena do enfeite do mês quando
  // ela existe, ou um desenho próprio (os feriados que não têm enfeite de mês)
  var DESENHO_FERIADO = [
    [/forense|justi[çc]a/i, "justica"], [/natal/i, "natal"], [/ano novo|confraterniza/i, "anonovo"],
    [/anivers[áa]rio/i, "aniversp"], [/carnaval/i, "carnaval"], [/cinzas|endoen[çc]as|santa|paix[ãa]o/i, "cruz"],
    [/p[áa]scoa/i, "pascoa"], [/tiradentes/i, "tiradentes"], [/trabalho/i, "trabalho"], [/corpus/i, "corpus"],
    [/revolu[çc][ãa]o|constitucionalista|9 de julho/i, "novejulho"], [/independ/i, "independencia"], [/aparecida/i, "aparecida"],
    [/servidor/i, "servidor"], [/finados/i, "finados"], [/rep[úu]blica/i, "republica"], [/zumbi|consci[êe]ncia negra/i, "consciencia"]
  ];
  // ponto facultativo: o mesmo desenho para todos — uma xícara de café amarela
  // (a cor do ponto facultativo) com a fumacinha subindo: dia de folga opcional.
  // Com "reduzir movimento" a fumaça só aparece e some, sem subir.
  function pontoSvg() {
    var g = '<path d="M9.9 8.4 H16.1" stroke="#C9A21E" stroke-width=".55" stroke-linecap="round"/>' +
      '<path d="M15.1 4.9 Q16.8 4.9 16.8 5.95 Q16.8 7 15.1 7" fill="none" stroke="#FFD23F" stroke-width=".55"/>' +
      '<path d="M10.5 4.3 H15.3 V6.4 Q15.3 7.9 12.9 7.9 Q10.5 7.9 10.5 6.4 Z" fill="#FFD23F"/>' +
      '<path d="M10.5 4.3 H15.3" stroke="#FFE680" stroke-width=".35"/>';
    [11.7, 12.9, 14.1].forEach(function (x, k) {
      var fio = '<path d="M' + x + ' 3.7 q-.5 -.55 0 -1.1 q.5 -.55 0 -1.1" fill="none" stroke="#E8EEF3" stroke-width=".35" stroke-linecap="round"';
      if (!PISCA) { g += fio + ' opacity=".7"/>'; return; }
      var sobe = VIVO ? '<animateTransform attributeName="transform" type="translate" values="0 .4;0 -.5"' + rep(2.4, k * 0.8) + '/>' : "";
      g += fio + ' opacity="0"><animate attributeName="opacity" values="0;.9;0" keyTimes="0;.4;1"' + rep(2.4, k * 0.8) + '/>' + sobe + '</path>';
    });
    return g;
  }

  // recesso (férias): guarda-sol listrado balançando de leve na areia, com o sol piscando
  function recessoSvg() {
    var sol = pisca('<circle cx="16.9" cy="1.5" r=".95" fill="#FFD23F"/>', 2.6, 0, 0.45);
    var guarda = '<path d="M13 3.3 L13.7 8.3" stroke="#C9CED3" stroke-width=".4" stroke-linecap="round"/>' +
      '<path d="M9.6 4 Q13 -0.4 16.4 4 Z" fill="#FF8A3D"/>' +
      '<path d="M11.9 3.95 Q13 0.6 14.1 3.95 Z" fill="#FFF3E0"/>' +
      '<path d="M9.6 4 Q10.45 3.5 11.3 4 Q12.15 3.5 13 4 Q13.85 3.5 14.7 4 Q15.55 3.5 16.4 4" fill="none" stroke="#E0702A" stroke-width=".3"/>';
    return sol + gira(guarda, 13.7, 8.3, 4, 3.2) +
      '<path d="M8.6 8.6 Q13 7.7 17.4 8.6" fill="none" stroke="#E8C27A" stroke-width=".6" stroke-linecap="round"/>';
  }

  // svg pequeno e animado do feriado (vazio se o nome não for conhecido);
  // com "reduzir movimento" ligado só pisca, sem se mexer
  function iconeFeriado(nome, tipo) {
    if (tipo === "recesso") { PISCA = true; VIVO = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); return '<svg class="fer-icone" width="18" height="16" viewBox="8 0 10 9" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + recessoSvg() + '</svg>'; }
    if (tipo === "ponto") { PISCA = true; VIVO = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); return '<svg class="fer-icone" width="18" height="16" viewBox="8 0 10 9" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + pontoSvg() + '</svg>'; }
    if (nome === "") { PISCA = true; VIVO = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); return semFeriadoHtml(); }
    var achou = DESENHO_FERIADO.find(function (d) { return d[0].test(String(nome || "")); });
    if (!achou) return "";
    var t = achou[1], g, larga = !MINI[t];
    PISCA = true;
    VIVO = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (t === "natal") g = varal("luzes", 0.6, 25.4, C.natal);
    else if (MINI[t]) g = MINI[t](13);
    else g = CENAS[t]();
    // desenho próprio: quadradinho (só o meio da faixa); cena do mês: a faixa inteira
    return '<svg class="fer-icone" ' + (larga ? 'width="46" height="16" viewBox="0 0 26 9"' : 'width="18" height="16" viewBox="8 0 10 9"') +
      ' preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + g + '</svg>';
  }

  // enfeite pequeno em cima do quadradinho do mês, com o tema daquele mês;
  // só o do mês atual se mexe (e nada se mexe com "reduzir movimento" ligado)
  function enfeiteHtml(ano, mi) {
    var t = MESES[mi];
    if (!t) return "";
    // com "reduzir movimento" ligado (Ajustes > Acessibilidade > Movimento, no iPhone/iPad),
    // nada se desloca, mas as luzes continuam acendendo e apagando devagar (só brilho, sem movimento)
    var hoje = new Date();
    PISCA = ano === hoje.getFullYear() && mi === hoje.getMonth();
    VIVO = PISCA && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // mês sem feriado: o mesmo desenho em todos (folhinha de calendário), para saber de cara que não tem feriado
    if (!temFeriado(ano, mi)) return '<span class="la-enfeite la-enf-nada' + (PISCA ? " vivo" : "") + '" aria-hidden="true" title="Sem feriado no mês"><svg width="100%" height="100%" viewBox="0 0 26 9" preserveAspectRatio="xMidYMid meet">' + semFeriadoSvg() + '</svg></span>';
    var cores = t.enfCores, abre = '<span class="la-enfeite la-enf-' + t.enf + (PISCA ? " vivo" : "") + '" aria-hidden="true" title="' + t.titulo + '">';
    var cena = CENAS[t.tema];
    if (cena) return abre + '<svg width="100%" height="100%" viewBox="0 0 26 9" preserveAspectRatio="xMidYMid meet">' + cena() + '</svg></span>';
    // varal repetido: pisca-pisca (Natal) ou bandeirinhas (junho). Desenhado peça por
    // peça (sem <pattern>), porque o Safari do iPhone/iPad não anima o que fica dentro
    // de um pattern; 30 peças cobrem até 300px, o resto o quadradinho corta.
    var n = cores.length, passo = 10, v = "", fio = "";
    for (var k = 0; k < 30; k++) {
      var x = k * passo + passo / 2, c = cores[k % n];
      v += t.enf === "luzes"
        ? '<rect x="' + (x - 0.9) + '" y="1.6" width="1.8" height="1.4" fill="#7C8A96"/>' + pisca('<ellipse cx="' + x + '" cy="5.2" rx="2" ry="2.6" fill="' + c + '"/>', 2.4, (k % 3) * 0.8, 0.25)
        : gira('<path d="M' + (x - 3.2) + ' 1.4 H' + (x + 3.2) + ' V8 L' + x + ' 6 L' + (x - 3.2) + ' 8 Z" fill="' + c + '"/>', x, 1.4, 9, 1.6 + (k % 3) * 0.2, (k % 5) * 0.25);
      fio += (k ? " " : "M0 1.4 ") + "Q" + (x) + " 2.6 " + (x + passo / 2) + " 1.4";
    }
    return abre + '<svg width="100%" height="9"><path d="' + fio + '" stroke="#9AA8B4" stroke-width=".6" fill="none" opacity=".7"/>' + v + '</svg></span>';
  }

  // ---------- desenho ----------
  var cv = null, ctx = null, tema = null, nomeTema = "", parts = [], W = 0, H = 0, dpr = 1, ultimo = 0, rodando = false, quieto = false;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pega(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function nova(tipo, cores, espalhar) {
    var p = { tipo: tipo, cor: pega(cores), x: rnd(0, W), y: espalhar ? rnd(-20, H) : rnd(-40, -10), fase: rnd(0, 6.28), rot: rnd(0, 6.28) };
    if (tipo === "neve") { p.r = Math.random() < 0.3 ? rnd(1.8, 2.8) : rnd(3, 6.2); p.vy = rnd(10, 16) + p.r * 1.6; p.vx = rnd(-4, 4); p.vr = rnd(-0.7, 0.7); p.a = rnd(0.45, 0.85); p.forma = (Math.random() * 3) | 0; }
    else if (tipo === "confete") { p.r = rnd(2.8, 4.8); p.vy = rnd(22, 42); p.vx = rnd(-8, 8); p.vr = rnd(-2, 2); p.a = rnd(0.5, 0.8); p.forma = (Math.random() * 3) | 0; }
    else if (tipo === "serpentina") { p.r = rnd(12, 20); p.vy = rnd(18, 28); p.vx = rnd(-5, 5); p.vr = rnd(-1, 1); p.a = 0.7; }
    else if (tipo === "petala") { p.r = rnd(3, 5); p.vy = rnd(16, 28); p.vx = rnd(-10, 10); p.vr = rnd(-1.2, 1.2); p.a = rnd(0.45, 0.75); }
    else if (tipo === "brilho") { p.r = rnd(1.3, 2.8); p.forma = Math.random() < 0.5 ? 1 : 0; p.vy = rnd(3, 8); p.vx = rnd(-2, 2); p.a = 0; p.vida = rnd(0, 1); p.vel = rnd(0.15, 0.35); if (!espalhar) p.y = rnd(0, H); }
    else if (tipo === "bandeira") { p.r = rnd(4, 6); p.vy = rnd(16, 30); p.vx = rnd(-6, 6); p.vr = rnd(-1.2, 1.2); p.a = rnd(0.4, 0.65); }
    else if (tipo === "folha") { p.r = rnd(4, 6.5); p.vy = rnd(14, 24); p.vx = rnd(-12, 12); p.vr = rnd(-1.5, 1.5); p.a = rnd(0.45, 0.75); }
    else if (tipo === "ovo") { p.r = rnd(4.5, 7); p.vy = rnd(14, 24); p.vx = rnd(-5, 5); p.vr = rnd(-0.8, 0.8); p.a = rnd(0.6, 0.85); p.forma = (Math.random() * 3) | 0; p.cor2 = pega(["#FFFFFF", "#FF8AC0", "#7FB3FF", "#FFD45C", "#8FE3B5"]); }
    else if (tipo === "engrenagem") { p.r = rnd(4, 7); p.vy = rnd(12, 22); p.vx = rnd(-4, 4); p.vr = rnd(-1.2, 1.2) || 0.6; p.a = rnd(0.35, 0.6); }
    else if (tipo === "junina") { p.r = rnd(4, 6); p.vy = rnd(16, 28); p.vx = rnd(-6, 6); p.vr = rnd(-1, 1); p.a = rnd(0.45, 0.7); }
    else if (tipo === "pipa") { p.r = rnd(6, 9); p.vy = rnd(8, 14); p.vx = rnd(6, 14); p.vr = 0; p.a = rnd(0.45, 0.65); p.x = espalhar ? rnd(0, W) : rnd(-60, W * 0.6); }
    else if (tipo === "fogo") { p.r = rnd(14, 26); p.vy = 0; p.vx = 0; p.y = rnd(H * 0.08, H * 0.6); p.vida = espalhar ? rnd(-2, 1) : rnd(-2.5, -0.3); p.vel = rnd(0.45, 0.65); p.a = 0.85; p.cor2 = pega(cores); p.raios = 14 + ((Math.random() * 6) | 0); }
    else if (tipo === "faisca") { p.r = rnd(1, 2); p.vy = -rnd(16, 30); p.vx = rnd(-4, 4); p.a = rnd(0.4, 0.8); p.y = espalhar ? rnd(H * 0.4, H + 20) : H + rnd(5, 30); }
    else if (tipo === "cavaleiro") { p.r = rnd(17, 21); p.vx = rnd(16, 22); p.vy = 0; p.a = rnd(0.5, 0.65); p.x = espalhar ? rnd(0, W) : -50; p.y = rnd(H * 0.45, H * 0.85); }
    else if (tipo === "coelho") { p.r = rnd(6, 8); p.vx = rnd(20, 30); p.vy = 0; p.a = rnd(0.55, 0.75); p.x = espalhar ? rnd(0, W) : -30; p.y = rnd(H * 0.55, H * 0.92); }
    else if (tipo === "folhinha") { p.r = rnd(6, 9); p.vy = rnd(10, 16); p.vx = rnd(-4, 4); p.vr = rnd(-0.3, 0.3); p.rot = rnd(-0.4, 0.4); p.a = rnd(0.45, 0.65); }
    else if (tipo === "balao") { p.r = rnd(6, 9); p.vy = -rnd(14, 24); p.vx = rnd(-3, 3); p.a = 0.5; p.y = espalhar ? rnd(0, H + 40) : H + rnd(10, 60); }
    return p;
  }

  function popular() {
    parts = [];
    if (!tema || quieto) return;
    var base = Math.min(70, Math.max(18, (W * H) / 22000));
    tema.part.forEach(function (def) {
      var n = Math.round(base * def[2]);
      for (var i = 0; i < n; i++) { var p = nova(def[0], def[1], true); p.cores = def[1]; parts.push(p); }
    });
  }

  function redimensionar() {
    if (!cv) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    popular();
    if (quieto) desenhar(0, 0);
  }

  function estrela(x, y, r) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  }

  // floco de neve de verdade: seis braços com galhinhos (três desenhos diferentes)
  function floco(r, forma) {
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(0.8, r * 0.17);
    ctx.beginPath();
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a);
      ctx.moveTo(0, 0); ctx.lineTo(c * r, s * r);
      if (r < 2.6) continue;
      var nos = forma === 1 ? [0.38, 0.68] : [0.55];
      for (var k = 0; k < nos.length; k++) {
        var f = nos[k], bx = c * r * f, by = s * r * f, L = r * (forma === 1 ? 0.3 - k * 0.08 : 0.38);
        for (var sg = -1; sg <= 1; sg += 2) {
          var b = a + sg * Math.PI / 3.6;
          ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(b) * L, by + Math.sin(b) * L);
        }
      }
    }
    ctx.stroke();
    if (r < 2.6) return;
    if (forma === 2) {   // hexágono no meio
      ctx.lineWidth = Math.max(0.6, r * 0.12); ctx.beginPath();
      for (var j = 0; j <= 6; j++) { var aj = j * Math.PI / 3 + Math.PI / 6; ctx.lineTo(Math.cos(aj) * r * 0.32, Math.sin(aj) * r * 0.32); }
      ctx.stroke();
    }
    // pontinha de gelo em cada braço
    for (var m = 0; m < 6; m++) { var am = m * Math.PI / 3; ctx.beginPath(); ctx.arc(Math.cos(am) * r, Math.sin(am) * r, Math.max(0.5, r * 0.11), 0, 6.29); ctx.fill(); }
  }

  // brilho de quatro pontas (estrelinha cintilando) com um halo suave
  function cintila(x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
    var a = ctx.globalAlpha; ctx.globalAlpha = a * 0.25;
    ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, 6.29); ctx.fill();
    ctx.globalAlpha = a;
  }

  // desenha uma figura de várias partes numa tela à parte e cola com a transparência de uma vez só
  // (sem isso, as partes que se sobrepõem ficam com emendas mais claras)
  var oc = null, octx = null;
  function isolado(x, y, tam, alfa, fn) {
    var d = Math.min(2, window.devicePixelRatio || 1), px = Math.ceil(tam * 2 * d);
    if (!oc) { oc = document.createElement("canvas"); octx = oc.getContext("2d"); }
    if (oc.width < px) { oc.width = px; oc.height = px; }
    octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, px, px);
    octx.setTransform(d, 0, 0, d, tam * d, tam * d); octx.globalAlpha = 1;
    var s0 = ctx; ctx = octx;
    try { fn(); } finally { ctx = s0; }
    var a0 = ctx.globalAlpha; ctx.globalAlpha = alfa;
    ctx.drawImage(oc, 0, 0, px, px, x - tam, y - tam, tam * 2, tam * 2);
    ctx.globalAlpha = a0;
  }

  // Proclamação da República: cavaleiro com a espada erguida, a galope
  function cavaleiro(s, t, fase, brilhoCor) {
    var g = t * 9 + fase;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    // cauda
    ctx.lineWidth = 2.2 * s; ctx.beginPath(); ctx.moveTo(-10 * s, -2 * s);
    ctx.quadraticCurveTo(-16 * s, (-1 + Math.sin(g) * 1.5) * s, -18 * s, (5 + Math.sin(g + 1) * 1.5) * s); ctx.stroke();
    // pernas (duas articulações, alternando no galope)
    ctx.lineWidth = 1.9 * s;
    [[7, 0], [5, 1.6], [-7, 3.1], [-9, 4.7]].forEach(function (pe) {
      var a1 = Math.sin(g + pe[1]) * 0.55, a2 = a1 + Math.max(0, Math.sin(g + pe[1] + 1)) * 0.9;
      var jx = pe[0] * s + Math.sin(a1) * 6 * s, jy = 3 * s + Math.cos(a1) * 6 * s;
      ctx.beginPath(); ctx.moveTo(pe[0] * s, 2 * s); ctx.lineTo(jx, jy); ctx.lineTo(jx - Math.sin(a2) * 5 * s, jy + Math.cos(a2) * 5 * s); ctx.stroke();
    });
    // corpo, pescoço e cabeça
    ctx.beginPath(); ctx.ellipse(0, 0, 11.5 * s, 5.2 * s, 0, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6 * s, -3.5 * s); ctx.lineTo(11 * s, -12 * s); ctx.lineTo(12.5 * s, -15 * s); ctx.lineTo(14 * s, -13.2 * s);
    ctx.quadraticCurveTo(18 * s, -11 * s, 19.5 * s, -8 * s); ctx.lineTo(18 * s, -6.4 * s); ctx.lineTo(14 * s, -8.2 * s); ctx.lineTo(11 * s, 1 * s); ctx.closePath(); ctx.fill();
    // crina
    ctx.lineWidth = 1.2 * s; ctx.beginPath(); ctx.moveTo(11.5 * s, -13 * s); ctx.quadraticCurveTo(8 * s, -9 * s, 6 * s, -4 * s); ctx.stroke();
    // cavaleiro: perna, tronco, cabeça com quepe, capa e braço erguido
    ctx.lineWidth = 2.1 * s; ctx.beginPath(); ctx.moveTo(0, -4 * s); ctx.lineTo(3 * s, 0.5 * s); ctx.lineTo(2 * s, 4.5 * s); ctx.stroke();
    ctx.lineWidth = 3.2 * s; ctx.beginPath(); ctx.moveTo(0, -4.5 * s); ctx.lineTo(-0.8 * s, -12.5 * s); ctx.stroke();
    ctx.beginPath(); ctx.arc(-0.6 * s, -16 * s, 2.2 * s, 0, 6.29); ctx.fill();
    ctx.fillRect(-2.6 * s, -19.6 * s, 4 * s, 1.8 * s);
    var vento = Math.sin(t * 5 + fase) * 1.2;
    ctx.beginPath(); ctx.moveTo(-1.2 * s, -12.5 * s); ctx.quadraticCurveTo(-6 * s, (-11 + vento) * s, -9 * s, (-6 + vento) * s); ctx.lineTo(-2 * s, -6 * s); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.moveTo(-0.6 * s, -12 * s); ctx.lineTo(2.2 * s, -17.5 * s); ctx.lineTo(3.6 * s, -22 * s); ctx.stroke();
    // espada erguida com reflexo
    var a = ctx.globalAlpha;
    ctx.strokeStyle = brilhoCor; ctx.lineWidth = 1 * s;
    ctx.beginPath(); ctx.moveTo(3.6 * s, -22 * s); ctx.lineTo(8 * s, -34 * s); ctx.stroke();
    ctx.lineWidth = 1.2 * s; ctx.beginPath(); ctx.moveTo(2 * s, -22.8 * s); ctx.lineTo(5.2 * s, -21.2 * s); ctx.stroke();
    var lampejo = Math.max(0, Math.sin(t * 1.7 + fase));
    if (lampejo > 0.6) { ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = (lampejo - 0.6) * 2.5; cintila(8 * s, -34 * s, 3.2 * s); }
    ctx.globalAlpha = a;
  }

  // Páscoa: coelhinho pulando
  function coelho(r, t, fase) {
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.72, 0, 0, 6.29); ctx.fill();             // corpo
    ctx.beginPath(); ctx.arc(r * 0.85, -r * 0.55, r * 0.5, 0, 6.29); ctx.fill();          // cabeça
    var orelha = Math.sin(t * 4 + fase) * 0.12;
    [[0.7, -0.25], [1.0, -0.05]].forEach(function (o) {                                     // orelhas
      ctx.save(); ctx.translate(r * o[0], -r * 0.9); ctx.rotate(o[1] + orelha);
      ctx.beginPath(); ctx.ellipse(0, -r * 0.55, r * 0.17, r * 0.6, 0, 0, 6.29); ctx.fill(); ctx.restore();
    });
    ctx.beginPath(); ctx.ellipse(r * 0.45, r * 0.55, r * 0.45, r * 0.18, 0, 0, 6.29); ctx.fill();   // pata
    var a = ctx.globalAlpha;
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-r * 0.95, -r * 0.1, r * 0.3, 0, 6.29); ctx.fill();   // rabinho
    ctx.fillStyle = "#FF9BB8"; ctx.beginPath(); ctx.arc(r * 1.3, -r * 0.5, r * 0.09, 0, 6.29); ctx.fill();    // focinho
    ctx.fillStyle = "#2A2F36"; ctx.globalAlpha = a * 0.9; ctx.beginPath(); ctx.arc(r * 1.0, -r * 0.65, r * 0.08, 0, 6.29); ctx.fill();   // olho
    ctx.globalAlpha = a;
  }

  // folhinha de calendário em branco (mês sem feriado)
  function folhinha(r, cor) {
    var w = r * 1.6, h = r * 1.8, raio = r * 0.18;
    ctx.fillStyle = cor; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, raio); else ctx.rect(-w / 2, -h / 2, w, h);
    ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = "#7D8994"; ctx.fillRect(-w / 2, -h / 2, w, h * 0.27); ctx.restore();
    // argolas
    ctx.strokeStyle = "#4A5560"; ctx.lineWidth = Math.max(0.7, r * 0.13); ctx.lineCap = "round"; ctx.beginPath();
    ctx.moveTo(-w * 0.22, -h / 2 - r * 0.18); ctx.lineTo(-w * 0.22, -h / 2 + r * 0.2);
    ctx.moveTo(w * 0.22, -h / 2 - r * 0.18); ctx.lineTo(w * 0.22, -h / 2 + r * 0.2); ctx.stroke();
    // dias vazios: só a grade, sem nenhum dia marcado
    ctx.fillStyle = "#8C98A4";
    for (var l = 0; l < 3; l++) for (var c = 0; c < 4; c++) ctx.fillRect(-w * 0.36 + c * w * 0.21, -h * 0.1 + l * h * 0.19, w * 0.13, h * 0.1);
  }

  function desenharPart(p, dt, t) {
    if (dt) {
      p.y += p.vy * dt; p.x += (p.vx + Math.sin(t * 0.8 + p.fase) * 6) * dt; p.rot += (p.vr || 0) * dt;
      if (p.tipo === "brilho" || p.tipo === "fogo") { p.vida += p.vel * dt; if (p.vida > 1) { Object.assign(p, nova(p.tipo, p.cores, false), { cores: p.cores }); } }
      var sobe = p.tipo === "balao" || p.tipo === "faisca";
      if (p.tipo === "faisca" && p.y < H * 0.35) p.a -= 0.5 * dt;
      if (p.y > H + 30 || (sobe && (p.y < -40 || p.a <= 0)) || p.x < -60 || p.x > W + 60) Object.assign(p, nova(p.tipo, p.cores, false), { cores: p.cores });
    }
    ctx.fillStyle = p.cor; ctx.strokeStyle = p.cor;
    if (p.tipo === "neve") { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a; floco(p.r, p.forma); ctx.restore(); }
    else if (p.tipo === "brilho") {
      ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, p.vida)) * 0.9;
      if (p.forma) cintila(p.x, p.y, p.r * 2.6); else estrela(p.x, p.y, p.r * 1.9);
    }
    else if (p.tipo === "faisca") {   // brasa: miolo claro, halo e um rastro curto
      var al = Math.max(0, p.a) * (0.75 + 0.25 * Math.sin(t * 14 + p.fase));
      ctx.globalAlpha = al * 0.25; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.6, 0, 6.29); ctx.fill();
      ctx.globalAlpha = al * 0.5; ctx.lineWidth = p.r; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.12, p.y - p.vy * 0.18); ctx.stroke();
      ctx.globalAlpha = al; ctx.fillStyle = "#FFF3C4"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.7, 0, 6.29); ctx.fill();
    }
    else if (p.tipo === "fogo") {
      var v = p.vida;
      if (v > -0.35 && v <= 0) {   // foguete subindo com rastro
        var sobeY = p.y + (H + 10 - p.y) * (-v / 0.35);
        ctx.lineCap = "round"; ctx.lineWidth = 1.2;
        ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(p.x, sobeY); ctx.lineTo(p.x, sobeY + 14); ctx.stroke();
        ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(p.x, sobeY, 1.3, 0, 6.29); ctx.fill();
      } else if (v > 0) {   // estouro: raios com rastro que caem um pouco, brilho no centro e pontas cintilando
        var raio = p.r * (1 - Math.pow(1 - v, 3)), cai = v * v * 8, n = p.raios;
        if (v < 0.18) { ctx.globalAlpha = (0.18 - v) / 0.18 * 0.5; ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.35, 0, 6.29); ctx.fill(); }
        ctx.lineCap = "round"; ctx.lineWidth = 1.1;
        for (var k = 0; k < n; k++) {
          var an = k * 2 * Math.PI / n + p.fase, cx = Math.cos(an), sy = Math.sin(an);
          var x2 = p.x + cx * raio, y2 = p.y + sy * raio + cai, x1 = p.x + cx * raio * 0.55, y1 = p.y + sy * raio * 0.55 + cai * 0.4;
          ctx.strokeStyle = k % 2 ? p.cor : p.cor2; ctx.fillStyle = ctx.strokeStyle;
          ctx.globalAlpha = p.a * (1 - v) * 0.55; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.globalAlpha = p.a * (1 - v) * (0.7 + 0.3 * Math.sin(t * 20 + k)); ctx.beginPath(); ctx.arc(x2, y2, 1.4, 0, 6.29); ctx.fill();
        }
      }
    }
    else if (p.tipo === "cavaleiro") {
      var sc = p.r / 18;
      isolado(p.x, p.y - Math.abs(Math.sin(t * 4.5 + p.fase)) * 1.5, 40 * sc, p.a, function () {
        ctx.fillStyle = p.cor; ctx.strokeStyle = p.cor; cavaleiro(sc, t, p.fase, "#FFE7A3");
      });
    }
    else if (p.tipo === "coelho") {
      var fs = t * 3.2 + p.fase, salto = Math.abs(Math.sin(fs));
      isolado(p.x, p.y - salto * p.r * 1.6, p.r * 2.6, p.a, function () {
        ctx.rotate(Math.cos(fs) * (Math.sin(fs) > 0 ? -1 : 1) * 0.18);
        ctx.fillStyle = p.cor; coelho(p.r, t, p.fase);
      });
    }
    else if (p.tipo === "folhinha") {
      isolado(p.x, p.y, p.r * 1.8, p.a, function () {
        ctx.rotate(p.rot); ctx.scale(Math.cos(t * 1.1 + p.fase) * 0.2 + 0.8, 1); folhinha(p.r, p.cor);
      });
    }
    else if (p.tipo === "balao") {
      ctx.globalAlpha = p.a; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 0.85, p.r, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = p.a * 0.6; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(p.x, p.y + p.r); ctx.quadraticCurveTo(p.x + 3, p.y + p.r + 8, p.x - 1, p.y + p.r + 16); ctx.stroke();
    } else {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a;
      if (p.tipo === "confete") {
        var gira3 = Math.cos(t * 3 + p.fase);
        if (p.forma === 1) {   // bolinha de confete que vira de lado
          ctx.scale(gira3, 1); ctx.beginPath(); ctx.arc(0, 0, p.r * 0.75, 0, 6.29); ctx.fill();
        } else if (p.forma === 2) {   // tirinha enrolada
          ctx.scale(1, gira3); ctx.lineWidth = p.r * 0.55; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-p.r, 0);
          ctx.bezierCurveTo(-p.r * 0.4, -p.r, p.r * 0.4, p.r, p.r, 0); ctx.stroke();
        } else {   // papelzinho com reflexo de um lado
          ctx.scale(1, gira3); ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2);
          ctx.globalAlpha = p.a * 0.35 * Math.abs(gira3); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-p.r / 2, -p.r, p.r * 0.35, p.r * 2);
        }
      }
      else if (p.tipo === "bandeira") { ctx.scale(Math.cos(t * 1.6 + p.fase), 1); ctx.beginPath(); ctx.moveTo(-p.r, -p.r * 0.7); ctx.lineTo(p.r, -p.r * 0.7); ctx.lineTo(0, p.r); ctx.closePath(); ctx.fill(); }
      else if (p.tipo === "petala") {   // pétala com ponta, base estreita e nervura clara
        var pr2 = p.r; ctx.scale(Math.cos(t * 1.4 + p.fase) * 0.35 + 0.75, 1);
        ctx.beginPath(); ctx.moveTo(0, pr2); ctx.bezierCurveTo(pr2 * 0.95, pr2 * 0.3, pr2 * 0.6, -pr2, 0, -pr2 * 0.75);
        ctx.bezierCurveTo(-pr2 * 0.6, -pr2, -pr2 * 0.95, pr2 * 0.3, 0, pr2); ctx.fill();
        ctx.globalAlpha = p.a * 0.45; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(0, pr2 * 0.8); ctx.lineTo(0, -pr2 * 0.4); ctx.stroke();
      }
      else if (p.tipo === "folha") {
        ctx.scale(Math.cos(t * 1.2 + p.fase) * 0.4 + 0.7, 1);
        ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.quadraticCurveTo(p.r * 0.9, 0, 0, p.r); ctx.quadraticCurveTo(-p.r * 0.9, 0, 0, -p.r); ctx.fill();
        ctx.globalAlpha = p.a * 0.5; ctx.strokeStyle = "#5A3A1A"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(0, p.r + 2);
        for (var nv = -1; nv <= 1; nv++) { var ny = nv * p.r * 0.38; ctx.moveTo(0, ny); ctx.lineTo(p.r * 0.42, ny - p.r * 0.3); ctx.moveTo(0, ny); ctx.lineTo(-p.r * 0.42, ny - p.r * 0.3); }
        ctx.stroke();
      }
      else if (p.tipo === "ovo") {   // ovo de Páscoa pintado: faixa em zigue-zague, bolinhas ou listras, com brilho
        var r = p.r; ctx.rotate(-p.rot + Math.sin(t * 1.5 + p.fase) * 0.35);
        ctx.beginPath(); ctx.moveTo(0, -r); ctx.bezierCurveTo(r * 0.85, -r, r * 0.85, r * 0.9, 0, r * 0.9); ctx.bezierCurveTo(-r * 0.85, r * 0.9, -r * 0.85, -r, 0, -r); ctx.fill();
        ctx.save(); ctx.clip();
        ctx.strokeStyle = p.cor2; ctx.fillStyle = p.cor2; ctx.globalAlpha = p.a * 0.95; ctx.lineWidth = Math.max(0.8, r * 0.16);
        if (p.forma === 0) {
          ctx.beginPath(); for (var z = 0; z <= 8; z++) ctx.lineTo(-r + z * r * 0.25, (z % 2 ? -1 : 1) * r * 0.14 + r * 0.05); ctx.stroke();
          ctx.lineWidth = Math.max(0.6, r * 0.08); ctx.beginPath(); ctx.moveTo(-r, -r * 0.35); ctx.lineTo(r, -r * 0.35); ctx.moveTo(-r, r * 0.45); ctx.lineTo(r, r * 0.45); ctx.stroke();
        } else if (p.forma === 1) {
          for (var pz = 0; pz < 7; pz++) { ctx.beginPath(); ctx.arc(((pz * 37) % 10 / 10 - 0.5) * r * 1.3, ((pz * 53) % 10 / 10 - 0.5) * r * 1.6, Math.max(0.6, r * 0.13), 0, 6.29); ctx.fill(); }
        } else {
          for (var lz = -1; lz <= 1; lz++) { ctx.fillRect(-r, lz * r * 0.5 - r * 0.1, r * 2, r * 0.22); }
        }
        ctx.restore();
        ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = p.a * 0.4; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.45, r * 0.14, r * 0.28, -0.4, 0, 6.29); ctx.fill();
      }
      else if (p.tipo === "engrenagem") {
        var g = p.r; ctx.beginPath();
        for (var q = 0; q < 16; q++) { var aq = q * Math.PI / 8, rq = (q % 4 < 2) ? g : g * 0.75; ctx.lineTo(Math.cos(aq) * rq, Math.sin(aq) * rq); }
        ctx.closePath(); ctx.arc(0, 0, g * 0.32, 0, 6.29, true); ctx.fill("evenodd");
        ctx.globalAlpha = p.a * 0.45; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.arc(0, 0, g * 0.55, 0, 6.29); ctx.stroke();
      }
      else if (p.tipo === "junina") {
        ctx.scale(Math.cos(t * 1.6 + p.fase), 1);
        var w = p.r * 0.75, h = p.r; ctx.beginPath(); ctx.moveTo(-w, -h); ctx.lineTo(w, -h); ctx.lineTo(w, h); ctx.lineTo(0, h * 0.45); ctx.lineTo(-w, h); ctx.closePath(); ctx.fill();
        // bolinhas de chita e o cordão por cima
        ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = p.a * 0.5;
        for (var bq = 0; bq < 3; bq++) { ctx.beginPath(); ctx.arc((bq - 1) * w * 0.55, -h * 0.35 + (bq % 2) * h * 0.45, Math.max(0.5, p.r * 0.12), 0, 6.29); ctx.fill(); }
        ctx.globalAlpha = p.a * 0.8; ctx.strokeStyle = "#C9B79C"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-w * 1.4, -h - 0.4); ctx.quadraticCurveTo(0, -h + 0.8, w * 1.4, -h - 0.4); ctx.stroke();
      }
      else if (p.tipo === "pipa") {
        var pr = p.r; ctx.rotate(Math.sin(t * 1.3 + p.fase) * 0.25);
        ctx.beginPath(); ctx.moveTo(0, -pr); ctx.lineTo(pr * 0.7, 0); ctx.lineTo(0, pr * 1.25); ctx.lineTo(-pr * 0.7, 0); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = p.a * 0.5; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(0, -pr); ctx.lineTo(0, pr * 1.25); ctx.moveTo(-pr * 0.7, 0); ctx.lineTo(pr * 0.7, 0); ctx.stroke();
        ctx.strokeStyle = p.cor; ctx.globalAlpha = p.a * 0.8; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, pr * 1.25);
        for (var u = 1; u <= 4; u++) ctx.quadraticCurveTo((u % 2 ? 4 : -4) + Math.sin(t * 3 + u) * 2, pr * 1.25 + u * 5 - 2.5, 0, pr * 1.25 + u * 5);
        ctx.stroke();
      }
      else if (p.tipo === "serpentina") {   // fita enrolada em espiral, ondulando
        ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.beginPath();
        for (var sq = 0; sq <= 28; sq++) {
          var fr = sq / 28, ang2 = fr * 6 * Math.PI + t * 2 + p.fase, larg = 3.2 * (1 - fr * 0.4);
          ctx.lineTo(Math.cos(ang2) * larg, -p.r + fr * p.r * 2 + Math.sin(ang2) * 1.4);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function desenhar(t, dt) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < parts.length; i++) desenharPart(parts[i], dt, t);
    ctx.globalAlpha = 1;
  }

  function quadro(ms) {
    if (!rodando) return;
    requestAnimationFrame(quadro);
    if (document.hidden || ms - ultimo < 33) return;   // ~30 quadros por segundo: leve para a bateria
    var dt = ultimo ? Math.min(0.1, (ms - ultimo) / 1000) : 0;
    ultimo = ms;
    desenhar(ms / 1000, dt);
  }

  // fundo do topo do calendário do mês: os mesmos efeitos leves do tema do mês
  // (neve, confete, fogos, bandeirinhas...) numa faixa pequena atrás do título.
  // Para sozinho quando o quadro fecha ou troca de mês.
  function fundoAnimado(alvo, mi, ano) {
    var t = (ano != null && !temFeriado(ano, mi)) ? SEM_FERIADO : MESES[mi];
    if (!alvo || !t || !alvo.getContext) return;
    var m = { ctx: alvo.getContext("2d"), W: 0, H: 0, parts: [], ultimo: 0 };
    var calmo = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    function com(fn) { var s0 = ctx, s1 = W, s2 = H; ctx = m.ctx; W = m.W; H = m.H; try { fn(); } finally { ctx = s0; W = s1; H = s2; } }
    function medir() {
      var r = alvo.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      m.W = Math.max(1, r.width); m.H = Math.max(1, r.height);
      alvo.width = Math.round(m.W * d); alvo.height = Math.round(m.H * d);
      m.ctx.setTransform(d, 0, 0, d, 0, 0);
      var base = Math.min(36, Math.max(10, (m.W * m.H) / 2600));
      m.parts = [];
      com(function () {
        t.part.forEach(function (def) {
          var n = Math.max(1, Math.round(base * def[2]));
          for (var i = 0; i < n; i++) { var p = nova(def[0], def[1], true); p.cores = def[1]; if (p.tipo === "fogo") p.r *= 0.7; else p.r *= 1.2; m.parts.push(p); }
        });
      });
    }
    function pinta(seg, dt) {
      com(function () { ctx.clearRect(0, 0, W, H); for (var i = 0; i < m.parts.length; i++) desenharPart(m.parts[i], dt, seg); ctx.globalAlpha = 1; });
    }
    medir();
    if (calmo) { pinta(0, 0); return; }
    function passo(ms) {
      if (!alvo.isConnected) return;   // quadro fechado ou outro mês: para
      requestAnimationFrame(passo);
      if (document.hidden || ms - m.ultimo < 33) return;
      var dt = m.ultimo ? Math.min(0.1, (ms - m.ultimo) / 1000) : 0;
      m.ultimo = ms;
      if (Math.abs(alvo.getBoundingClientRect().width - m.W) > 2) medir();
      pinta(ms / 1000, dt);
    }
    requestAnimationFrame(passo);
  }

  function parar() {
    rodando = false;
    if (cv) { cv.remove(); cv = null; ctx = null; }
    tema = null; nomeTema = "";
  }

  function aplicar() {
    var esc = temaAgora();
    if (!esc) { parar(); return; }
    if (esc.tema === nomeTema && cv) return;
    parar();
    nomeTema = esc.tema; tema = esc;
    quieto = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    cv = document.createElement("canvas");
    cv.className = "festa-tela"; cv.setAttribute("aria-hidden", "true");
    cv.dataset.tema = nomeTema; cv.title = "";
    document.body.appendChild(cv);
    ctx = cv.getContext("2d");
    redimensionar();
    if (!quieto) { rodando = true; ultimo = 0; requestAnimationFrame(quadro); }
  }

  addEventListener("resize", redimensionar);
  // vira o dia/mês com o app aberto: confere o tema de novo a cada 10 minutos
  setInterval(aplicar, 10 * 60 * 1000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", aplicar); else aplicar();

  window.Festa = { aplicar: aplicar, enfeiteHtml: enfeiteHtml, fundoAnimado: fundoAnimado, iconeFeriado: iconeFeriado, meses: MESES.map(function (m) { return m.titulo; }), temas: Object.keys(TEMAS), atual: function () { return nomeTema; } };
})();
