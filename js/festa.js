// Clima das datas comemorativas: um visual por mês, pela data daquele mês (fogos no
// Ano Novo, confete e máscaras no Carnaval, Páscoa, Festa Junina, Aparecida, neve no Natal...).
// No painel, os efeitos miúdos de cada mês caem de leve dentro da caixinha do mês na linha
// dos meses (caixasMeses), e um enfeite pequeno fica em cima de cada caixinha (enfeiteHtml).
// No calendário do mês, o topo ganha as figuras e os efeitos do mês (fundoAnimado).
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
    { tema: "carnaval", titulo: "Carnaval", part: [["fogo", C.carnaval, 0.1], ["mascara", ["#FFD45C"], 0.05], ["confete", C.carnaval, 1], ["serpentina", C.carnaval, 0.2]], enf: "confete", enfCores: C.carnaval },
    { tema: "outono", titulo: "Outono", part: [["fogo", C.outono, 0.1], ["folha", C.outono, 0.6]], enf: "folhas", enfCores: C.outono },
    { tema: "pascoa", titulo: "Páscoa", part: [["fogo", C.pastel, 0.1], ["cesta", ["#B07A45"], 0.05], ["coelho", ["#F4EEE6", "#E6D3BC"], 0.05], ["ovochoc", ["#E0283C", "#2F6BFF", "#A66BFF", "#00B347", "#FF8A3D"], 0.05], ["tulipa", ["#FF8AC0", "#FFD45C", "#B9A6FF", "#FF7A8A"], 0.05], ["borboleta", ["#FFB3C7", "#9CC8FF", "#FFE59A", "#B8F2D0"], 0.2], ["petala", C.pastel, 0.3], ["brilho", ["#FFFFFF", "#FFE59A", "#FFB3C7"], 0.3]], enf: "ovos", enfCores: C.pastel },
    { tema: "trabalho", titulo: "Dia do Trabalho", part: [["fogo", ["#FFD45C", "#FFFFFF", "#E0283C"], 0.1], ["engrenagens", ["#FFC233"], 0.05], ["bigorna", ["#9AA8B4"], 0.05], ["capacete", ["#FFC233"], 0.05], ["chave", ["#B7C3CE"], 0.05], ["solda", ["#FFD45C"], 0.25], ["brilho", ["#FFD45C", "#FFFFFF"], 0.35]], enf: "engrenagens", enfCores: C.trabalho },
    { tema: "junina", titulo: "Festa Junina", varal: "bandeirinhas", part: [["fogo", C.junina, 0.1], ["fogueira", ["#FF8A3D"], 0.05], ["balaojunino", C.junina, 0.05], ["milho", ["#FFD45C"], 0.05], ["chapeu", ["#E8C27A"], 0.05], ["junina", C.junina, 0.3], ["faisca", C.fogueira, 0.4], ["brilho", C.ouro, 0.3]], enf: "bandeirinhas", enfCores: C.junina },
    { tema: "novejulho", titulo: "9 de Julho", part: [["bandeirasp", ["#FFFFFF"], 0.05], ["fogo", ["#FFFFFF", "#E0283C", "#C9CED3"], 0.25], ["confete", C.sp, 0.3], ["brilho", ["#FFFFFF", "#E0283C"], 0.4]], enf: "sp", enfCores: C.sp },
    { tema: "agosto", titulo: "Ventos de agosto", part: [["fogo", C.pipa, 0.1], ["pipa", C.pipa, 0.22]], enf: "pipas", enfCores: C.pipa },
    { tema: "independencia", titulo: "Independência do Brasil", part: [["bandeirabr", ["#FFFFFF"], 0.05], ["fogo", ["#00B347", "#FFDF00", "#2F6BFF"], 0.22], ["confete", C.brasil, 0.3], ["brilho", ["#FFFFFF", "#FFDF00"], 0.3]], enf: "brasil", enfCores: C.brasil },
    { tema: "aparecida", titulo: "Nossa Senhora Aparecida", part: [["fogo", C.ouro, 0.1], ["aparecida", ["#1F3A93"], 0.05], ["catavento", C.carnaval, 0.05], ["balao", ["#FF4D5E", "#38B6FF", "#FFD45C"], 0.05], ["rosa", ["#FF5C7A", "#FFB3C7", "#FFFFFF"], 0.05], ["pirulito", C.carnaval, 0.05], ["petala", ["#FF5C7A", "#FFB3C7", "#FFFFFF"], 0.35], ["brilho", C.ouro, 0.35]], enf: "aparecida", enfCores: C.ouro },
    { tema: "republica", titulo: "Proclamação da República", part: [["fogo", ["#00B347", "#FFDF00", "#FFFFFF"], 0.1], ["cavaleiro", ["#E8EEF5"], 0.05], ["vela", ["#F4F1EA"], 0.05], ["punho", ["#5A3A26"], 0.05], ["crisantemo", ["#D9C2FF", "#FFFFFF", "#FFB3C7"], 0.05], ["cadente", ["#FFFFFF"], 0.15], ["brilho", C.ceu, 0.45]], enf: "estrelas", enfCores: C.ceu },
    { tema: "natal", titulo: "Natal", varal: "pisca", part: [["fogo", C.natal, 0.1], ["arvore", ["#1E7A46"], 0.03], ["neve", ["#FFFFFF"], 1]], enf: "luzes", enfCores: C.natal }
  ];
  // mês sem feriado: folhinha de mesa virando os dias, ampulheta e folhinhas em branco caindo (dias comuns)
  var SEM_FERIADO = { tema: "semferiado", titulo: "Sem feriado", part: [["fogo", ["#9CC8FF", "#FFFFFF", "#FFD45C"], 0.08], ["bloco", ["#D6DEE6"], 0.05], ["ampulheta", ["#B07A45"], 0.05], ["folhinha", ["#243140"], 0.28], ["pagina", ["#C9D3DD"], 0.15], ["brilho", ["#9CC8FF", "#FFFFFF"], 0.2]] };
  var TEMAS = {};
  MESES.forEach(function (m, i) { m.mes = i; TEMAS[m.tema] = m; });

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
    trabalho: function () { return roda(10.5, 4.6, 3.7, 6, "#FFA726", 1, 8) + roda(16.1, 3.2, 2.3, 5, "#9AA8B4", -1, 5) + roda(4.6, 6.2, 1.7, 4, "#FFD45C", -1, 4) + flutua('<path d="M19.6 7.4 Q19.6 3 22.6 3 Q25.6 3 25.6 7.4Z" fill="#FFC233"/><rect x="18.8" y="7.1" width="7.6" height="1.1" rx=".4" fill="#FFC233"/><rect x="22.2" y="2.6" width=".8" height="4.6" rx=".3" fill="#FFE08A"/>', 0.5, 2, 0); },
    novejulho: function () { return fita(8, -1, "#FFFFFF", "#E0283C") + fita(18, 1, "#E0283C", "#FFFFFF") + bandeira(BANDEIRA_SP) + pisca('<ellipse cx="2.4" cy="6.6" rx="1.3" ry=".7" fill="none" stroke="#FFD45C" stroke-width=".5"/>', 1.4, 0) + pisca('<ellipse cx="23.6" cy="2.4" rx="1.3" ry=".7" fill="none" stroke="#F2C14E" stroke-width=".5"/>', 1.4, 0.7); },
    agosto: function () {
      return pisca('<path d="M19 2.4 q2 -.9 4 0 t3 0" stroke="#fff" stroke-width=".35" fill="none" opacity=".5"/>', 1.6, 0, 0) + pisca('<path d="M17.5 6.6 q2 -.9 4 0 t4 0" stroke="#fff" stroke-width=".35" fill="none" opacity=".5"/>', 1.6, 0.8, 0) +
        gira(flutua('<path d="M12 .4 L15 3.4 L12 7 L9 3.4Z" fill="#FF4D5E"/><path d="M12 .4 V7 M9 3.4 H15" stroke="#fff" stroke-width=".35" opacity=".7"/><path d="M12 7 q1.6 .8 2.6 .2 t2.8 .4 2.4 -.6" stroke="#FFD45C" stroke-width=".45" fill="none"/><path d="M14.3 7.6 l.6 -.6 .1 .9Z M17 7.7 l.6 -.6 .1 .9Z" fill="#38B6FF"/>', 0.7, 2, 0), 12, 3.6, 8, 2.4, 0) +
        gira('<path d="M4.5 1.2 L6.3 3 L4.5 5.2 L2.7 3Z" fill="#2EE59D"/><path d="M4.5 5.2 q-.8 1 0 1.8 t0 1.6" stroke="#A66BFF" stroke-width=".4" fill="none"/>', 4.5, 3.2, 10, 1.8, 0.5);
    },
    // Independência: a colina do Ipiranga com o riacho correndo e a bandeira do Brasil no alto
    independencia: function () {
      var onda = '<path d="M0 8.2 Q4 7.4 8 8.2 T16 8.2 T24 8.2 T32 8.2" stroke="#9CD3FF" stroke-width=".45" fill="none" opacity=".8"/>';
      return '<path d="M0 8.6 Q6 4.6 13 7.2 Q19 5.2 26 8.6Z" fill="#3E8A45"/><path d="M8 1 V7.6" stroke="#C9CED3" stroke-width=".45"/>' +
        (VIVO ? '<g><animateTransform attributeName="transform" type="translate" values="0 0;-8 0"' + rep(2.4) + '/>' + onda + '</g>' : onda) +
        bandeira(BANDEIRA_BR) + pisca('<path d="M21.6 1.2 L23.4 4.6" stroke="#E6ECF2" stroke-width=".5" stroke-linecap="round"/>', 1.6, 0, 0.3);
    },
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
  // recesso forense: o martelo do juiz descansando sobre a base, com "z z z" subindo
  function recessoSvg() {
    var zs = "";
    [[15.6, 3.6, 1.5, 0], [16.6, 2.3, 1.9, 0.7], [17.5, 1, 2.3, 1.4]].forEach(function (z) {
      var mov = VIVO ? '<animateTransform attributeName="transform" type="translate" values="0 .5;.3 -.4"' + rep(2.1, z[3]) + '/>' : "";
      var luz = PISCA ? '<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.7;1"' + rep(2.1, z[3]) + '/>' : "";
      zs += '<g>' + mov + '<text x="' + z[0] + '" y="' + z[1] + '" font-size="' + z[2] + '" font-weight="700" font-family="sans-serif" fill="#9CC8FF">z' + luz + '</text></g>';
    });
    return '<path d="M9 8.6 H15.4" stroke="#6B4A2E" stroke-width=".5" stroke-linecap="round"/>' +
      '<rect x="9.6" y="7.1" width="5.2" height="1.3" rx=".35" fill="#A8743F"/><path d="M9.9 7.5 H14.5" stroke="#C9965F" stroke-width=".25"/>' +
      '<g transform="rotate(-14 12 6)"><rect x="8.6" y="5.75" width="5.4" height=".6" rx=".3" fill="#C9965F"/>' +
      '<rect x="13.6" y="4.3" width="1.9" height="3.4" rx=".45" fill="#8B5A2B"/><rect x="13.6" y="4.9" width="1.9" height=".35" fill="#E8C873"/><rect x="13.6" y="6.75" width="1.9" height=".35" fill="#E8C873"/></g>' + zs;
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
  var ctx = null, W = 0, H = 0;   // tela e tamanho em que as partículas estão sendo desenhadas agora

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pega(arr) { return arr[(Math.random() * arr.length) | 0]; }

  // figuras grandes (não as partículas miúdas como confete, neve e brilho): cada uma aparece
  // uma vez só, para não repetir o mesmo desenho; a folhinha dos meses sem feriado vem em três
  // desenhos diferentes
  var MIUDAS = { neve: 1, confete: 1, serpentina: 1, petala: 1, brilho: 1, bandeira: 1, junina: 1, fogo: 1, faisca: 1, folha: 1, borboleta: 1, solda: 1, cadente: 1, pagina: 1 };
  // figuras que vêm em desenhos (ou cores) diferentes: duas máscaras, três balões
  var VARIAS = { folhinha: 3, mascara: 2, balao: 3 };
  var CICLO = { brilho: 1, fogo: 1, solda: 1, cadente: 1 };   // nascem, fazem o efeito e somem
  function quantas(tipo, n) { return MIUDAS[tipo] ? n : (VARIAS[tipo] || 1); }
  var posFig = null, seqPart = 0;   // posFig: onde nasce cada figura (no topo do calendário, fora do título)
  function nova(tipo, cores, espalhar) {
    var p = { id: ++seqPart, tipo: tipo, cor: pega(cores), x: rnd(0, W), y: espalhar ? rnd(-20, H) : rnd(-40, -10), fase: rnd(0, 6.28), rot: rnd(0, 6.28) };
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
    else if (tipo === "solda") { p.r = rnd(14, 22); p.vy = 0; p.vx = 0; p.y = rnd(H * 0.15, H * 0.7); p.vida = espalhar ? rnd(-1.5, 1) : rnd(-2.2, -0.3); p.vel = rnd(0.8, 1.1); p.a = 0.9; p.raios = 9 + ((Math.random() * 5) | 0); }
    else if (tipo === "cadente") { p.r = 2; p.vy = 0; p.vx = 0; p.y = rnd(0, H * 0.5); p.vida = espalhar ? rnd(-3, 1) : rnd(-4.5, -1.2); p.vel = rnd(0.8, 1.1); p.a = 0.9; p.x0 = null; p.dir = Math.random() < 0.5 ? 1 : -1; p.ang = rnd(0.3, 0.55); p.dist = rnd(70, 130); p.cauda = rnd(26, 44); }
    else if (tipo === "pagina") { p.r = rnd(3, 4.5); p.vy = rnd(8, 14); p.vx = rnd(-6, 6); p.vr = rnd(-1, 1); p.a = rnd(0.35, 0.55); }
    else if (tipo === "faisca") { p.r = rnd(1, 2); p.vy = -rnd(16, 30); p.vx = rnd(-4, 4); p.a = rnd(0.4, 0.8); p.y = espalhar ? rnd(H * 0.4, H + 20) : H + rnd(5, 30); }
    else if (tipo === "cavaleiro") { p.r = rnd(17, 21); p.vx = rnd(16, 22); p.vy = 0; p.a = rnd(0.5, 0.65); p.x = espalhar ? rnd(0, W) : -50; p.y = rnd(H * 0.45, H * 0.85); }
    else if (tipo === "coelho") { p.r = rnd(7.5, 9); p.vx = rnd(20, 30); p.vy = 0; p.a = rnd(0.55, 0.75); p.x = espalhar ? rnd(0, W) : -30; p.y = rnd(H * 0.55, H * 0.92); }
    else if (tipo === "folhinha") { p.r = rnd(6, 8.5); p.vy = rnd(6, 10); p.vx = rnd(-2, 2); p.vr = 0; p.rot = rnd(-0.15, 0.15); p.a = rnd(0.55, 0.75); }
    else if (FIG[tipo]) {
      var fg = FIG[tipo]; p.r = rnd(fg.r[0], fg.r[1]); p.a = rnd(fg.a[0], fg.a[1]); p.vr = rnd(-0.6, 0.6); p.rot = rnd(-0.5, 0.5);
      if (fg.anda) { p.vx = rnd(fg.anda[0], fg.anda[1]); p.vy = rnd(-2, 2); p.x = espalhar ? rnd(0, W) : -40; p.y = rnd(H * 0.2, H * 0.85); }
      else if (fg.sobe) { p.vy = -rnd(fg.sobe[0], fg.sobe[1]); p.vx = rnd(-3, 3); p.y = espalhar ? rnd(0, H + 40) : H + rnd(20, 60); }
      else { p.vy = rnd(fg.cai[0], fg.cai[1]); p.vx = rnd(-5, 5); }
      if (fg.gira === false) { p.vr = 0; p.rot = rnd(-0.15, 0.15); }
    }
    else if (tipo === "balao") { p.r = rnd(7, 9); p.vy = -rnd(12, 20); p.vx = rnd(-3, 3); p.a = 0.85; p.y = espalhar ? rnd(0, H + 40) : H + rnd(10, 60); }
    if (posFig) posFig(p, espalhar);
    return p;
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

  // ---------- figuras detalhadas (cada uma desenhada inteira e colada com transparência) ----------
  function cor(c) { ctx.fillStyle = c; ctx.strokeStyle = c; }
  function ovoPath(r) { ctx.beginPath(); ctx.moveTo(0, -r); ctx.bezierCurveTo(r * 0.85, -r, r * 0.85, r * 0.9, 0, r * 0.9); ctx.bezierCurveTo(-r * 0.85, r * 0.9, -r * 0.85, -r, 0, -r); }
  function laco(x, y, r, c) {   // laço de fita
    cor(c);
    ctx.beginPath(); ctx.ellipse(x - r * 0.55, y, r * 0.55, r * 0.32, -0.35, 0, 6.29); ctx.ellipse(x + r * 0.55, y, r * 0.55, r * 0.32, 0.35, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r * 0.22, 0, 6.29); ctx.fill();
  }
  // bandeira tremulando: o pano é desenhado em faixas verticais que sobem e descem
  function panoOndulado(w, h, t, fase, desenho) {
    var n = 14, sw = w / n;
    ctx.fillStyle = "#C9CED3"; ctx.fillRect(-w / 2 - 1.4, -h / 2 - 1, 1.2, h * 2.2);   // mastro
    for (var i = 0; i < n; i++) {
      var on = Math.sin(t * 4 + fase - i * 0.5), dy = on * h * 0.07 * (i / n);
      ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + i * sw - 0.2, -h, sw + 0.4, h * 2); ctx.clip();
      ctx.translate(-w / 2, -h / 2 + dy); desenho(w, h);
      ctx.globalAlpha = 0.16 * (1 - on) / 2; ctx.fillStyle = "#000000"; ctx.fillRect(i * sw - 0.2, 0, sw + 0.4, h); ctx.globalAlpha = 1;
      ctx.restore();
    }
  }
  function panoSP(w, h) {
    var sh = h / 13;
    for (var i = 0; i < 13; i++) { ctx.fillStyle = i % 2 ? "#FFFFFF" : "#2A2F36"; ctx.fillRect(0, i * sh, w, sh + 0.3); }
    var cw = w * 0.4, ch = sh * 7;
    ctx.fillStyle = "#E0283C"; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(cw / 2, ch / 2, ch * 0.3, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#1F3A93"; ctx.beginPath(); ctx.ellipse(cw / 2, ch / 2, ch * 0.15, ch * 0.18, 0.3, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#FFD45C";
    [[0.17, 0.17], [0.83, 0.17], [0.17, 0.83], [0.83, 0.83]].forEach(function (e) { ctx.beginPath(); ctx.arc(cw * e[0], ch * e[1], ch * 0.07, 0, 6.29); ctx.fill(); });
  }
  function panoBR(w, h) {
    ctx.fillStyle = "#00A859"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#FFDF00"; ctx.beginPath(); ctx.moveTo(w * 0.08, h / 2); ctx.lineTo(w / 2, h * 0.1); ctx.lineTo(w * 0.92, h / 2); ctx.lineTo(w / 2, h * 0.9); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.fillStyle = "#2F4FB0"; ctx.beginPath(); ctx.arc(w / 2, h / 2, h * 0.25, 0, 6.29); ctx.fill(); ctx.clip();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = h * 0.06; ctx.beginPath(); ctx.arc(w / 2 + h * 0.1, h * 1.05, h * 0.62, -2.6, -0.6); ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    [[0.46, 0.58], [0.52, 0.62], [0.55, 0.55], [0.44, 0.65], [0.5, 0.68]].forEach(function (e) { ctx.beginPath(); ctx.arc(w * e[0], h * e[1], h * 0.022, 0, 6.29); ctx.fill(); });
    ctx.restore();
  }
  function chama(x, y, r, t, fase) {   // chama de vela tremendo, com halo
    var tr = Math.sin(t * 11 + fase) * 0.08;
    ctx.fillStyle = "#FFB020"; ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
    ctx.save(); ctx.translate(x, y); ctx.rotate(tr);
    ctx.fillStyle = "#FFB020"; ctx.beginPath(); ctx.moveTo(0, -r * 1.5); ctx.quadraticCurveTo(r * 0.9, 0, 0, r * 0.6); ctx.quadraticCurveTo(-r * 0.9, 0, 0, -r * 1.5); ctx.fill();
    ctx.fillStyle = "#FFF3C4"; ctx.beginPath(); ctx.moveTo(0, -r * 0.6); ctx.quadraticCurveTo(r * 0.4, r * 0.1, 0, r * 0.45); ctx.quadraticCurveTo(-r * 0.4, r * 0.1, 0, -r * 0.6); ctx.fill();
    ctx.restore();
  }

  var FIG = {
    capacete: { r: [6, 8], a: [0.6, 0.8], cai: [11, 18], tam: function (p) { return p.r * 1.4; }, d: function (p, t) {
      var r = p.r; cor(p.cor);
      ctx.beginPath(); ctx.moveTo(-r * 0.85, r * 0.2); ctx.bezierCurveTo(-r * 0.85, -r * 0.9, r * 0.85, -r * 0.9, r * 0.85, r * 0.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#E0A21A"; ctx.beginPath(); ctx.ellipse(0, r * 0.25, r * 1.1, r * 0.2, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FFE08A"; ctx.fillRect(-r * 0.12, -r * 0.62, r * 0.24, r * 0.82);
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.ellipse(-r * 0.45, -r * 0.25, r * 0.12, r * 0.3, 0.5, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
    } },
    // Dia do Trabalho: martelo,
    chapeu: { r: [6.5, 8.5], a: [0.6, 0.8], cai: [11, 17], tam: function (p) { return p.r * 1.4; }, d: function (p, t) {
      var r = p.r; cor(p.cor);
      ctx.beginPath(); ctx.ellipse(0, r * 0.25, r * 1.15, r * 0.3, 0, 0, 6.29); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.25); ctx.quadraticCurveTo(-r * 0.55, -r * 0.7, 0, -r * 0.7); ctx.quadraticCurveTo(r * 0.55, -r * 0.7, r * 0.55, r * 0.25); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#C9963F"; ctx.fillRect(-r * 0.55, -r * 0.05, r * 1.1, r * 0.18);
      ctx.strokeStyle = "#C9963F"; ctx.lineWidth = 0.35; ctx.beginPath();
      for (var i = -2; i <= 2; i++) { ctx.moveTo(i * r * 0.2, -r * 0.6); ctx.lineTo(i * r * 0.22, -r * 0.1); }
      ctx.stroke();
      ctx.fillStyle = "#FF4D5E"; ctx.fillRect(r * 0.15, -r * 0.5, r * 0.25, r * 0.22);
      ctx.fillStyle = "#38B6FF"; ctx.fillRect(-r * 0.85, r * 0.15, r * 0.25, r * 0.18);
    } },
    // 9 de Julho: bandeira de São Paulo tremulando,
    chave: { r: [6, 8], a: [0.6, 0.8], cai: [11, 18], tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      var r = p.r; cor(p.cor);
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-r * 0.16, -r * 0.4, r * 0.32, r * 1.5, r * 0.14); else ctx.rect(-r * 0.16, -r * 0.4, r * 0.32, r * 1.5); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -r * 0.6, r * 0.45, 0, 6.29); ctx.fill();
      ctx.globalCompositeOperation = "destination-out"; ctx.fillRect(-r * 0.15, -r * 1.1, r * 0.3, r * 0.55); ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#5F6E7A"; ctx.beginPath(); ctx.arc(0, r * 0.85, r * 0.08, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.35; ctx.fillRect(-r * 0.1, -r * 0.3, r * 0.06, r * 1.3); ctx.globalAlpha = 1;
    } },
    // Festa junina: balão de papel subindo, com a chama acesa embaixo,
    crisantemo: { r: [5, 7], a: [0.55, 0.75], cai: [9, 14], tam: function (p) { return p.r * 1.3; }, d: function (p, t) {
      var r = p.r; cor(p.cor);
      for (var c = 0; c < 2; c++) for (var i = 0; i < 14; i++) {
        var a = i * Math.PI / 7 + c * 0.22, L = r * (c ? 0.65 : 1);
        ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(L * 0.55, 0, L * 0.45, r * 0.11, 0, 0, 6.29); ctx.fill(); ctx.restore();
      }
      ctx.fillStyle = "#FFD45C"; ctx.beginPath(); ctx.arc(0, 0, r * 0.22, 0, 6.29); ctx.fill();
    } },
    // Consciência Negra: punho erguido num anel vermelho, amarelo e verde,
    martelo: { r: [6, 8], a: [0.6, 0.8], cai: [11, 18], tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      var r = p.r;
      ctx.fillStyle = "#B07A45"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-r * 0.13, -r * 0.5, r * 0.26, r * 1.6, r * 0.1); else ctx.rect(-r * 0.13, -r * 0.5, r * 0.26, r * 1.6); ctx.fill();
      ctx.strokeStyle = "#8A5A2E"; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(0, -r * 0.3); ctx.lineTo(0, r * 0.9); ctx.stroke();
      cor(p.cor); ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 0.85); ctx.lineTo(r * 0.35, -r * 0.85); ctx.lineTo(r * 0.35, -r * 0.45); ctx.lineTo(-r * 0.75, -r * 0.45); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(r * 0.35, -r * 0.85); ctx.quadraticCurveTo(r * 0.9, -r * 0.8, r * 1.0, -r * 0.35); ctx.quadraticCurveTo(r * 0.7, -r * 0.55, r * 0.35, -r * 0.45); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.35; ctx.fillRect(-r * 0.75, -r * 0.85, r * 1.1, r * 0.1); ctx.globalAlpha = 1;
    } },
    // Dia do Trabalho: chave inglesa,
    milho: { r: [6, 8], a: [0.6, 0.8], cai: [11, 18], tam: function (p) { return p.r * 1.6; }, d: function (p, t) {
      var r = p.r;
      ctx.fillStyle = "#6CC04A"; ctx.beginPath(); ctx.moveTo(0, r * 1.2); ctx.quadraticCurveTo(-r * 0.9, r * 0.3, -r * 0.5, -r * 0.6); ctx.quadraticCurveTo(-r * 0.3, r * 0.4, 0, r * 1.2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, r * 1.2); ctx.quadraticCurveTo(r * 0.9, r * 0.3, r * 0.5, -r * 0.6); ctx.quadraticCurveTo(r * 0.3, r * 0.4, 0, r * 1.2); ctx.fill();
      cor(p.cor); ctx.beginPath(); ctx.ellipse(0, -r * 0.1, r * 0.38, r * 0.95, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#E8A317";
      for (var l = 0; l < 6; l++) for (var c = -1; c <= 1; c++) { ctx.beginPath(); ctx.arc(c * r * 0.2, -r * 0.8 + l * r * 0.27, r * 0.06, 0, 6.29); ctx.fill(); }
      ctx.fillStyle = "#4E9A36"; ctx.beginPath(); ctx.moveTo(0, r * 1.2); ctx.quadraticCurveTo(-r * 0.5, r * 0.6, -r * 0.2, r * 0.3); ctx.quadraticCurveTo(0, r * 0.8, 0, r * 1.2); ctx.fill();
    } },
    // Festa junina: chapéu de palha com remendos,
    ovochoc: { r: [5.5, 8], a: [0.65, 0.85], cai: [12, 20], tam: function (p) { return p.r * 1.6; }, d: function (p, t) {
      var r = p.r; ovoPath(r); cor(p.cor); ctx.fill();
      ctx.save(); ovoPath(r); ctx.clip();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.28; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.25, r * 0.22, r * 0.55, -0.3, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 0.18; ctx.fillStyle = "#000000"; ctx.beginPath(); ctx.ellipse(r * 0.5, r * 0.35, r * 0.5, r * 0.7, 0, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = "#FFD45C"; ctx.fillRect(-r * 0.12, -r, r * 0.24, r * 2);
      ctx.restore();
      laco(0, -r * 0.95, r * 0.5, "#FFD45C");
    } },
    // Páscoa: tulipa,
    pirulito: { r: [5, 7], a: [0.65, 0.85], cai: [10, 16], tam: function (p) { return p.r * 1.8; }, d: function (p, t) {
      var r = p.r, cs = p.cores || C.carnaval;
      ctx.strokeStyle = "#F4EEE6"; ctx.lineWidth = r * 0.15; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, r * 0.6); ctx.lineTo(0, r * 1.7); ctx.stroke();
      ctx.fillStyle = cs[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.75, 0, 6.29); ctx.fill();
      ctx.strokeStyle = cs[1 % cs.length]; ctx.lineWidth = r * 0.16; ctx.beginPath();
      for (var a = 0; a < 13; a += 0.2) { var rr = r * 0.055 * a; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.35, r * 0.12, r * 0.22, 0.6, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
    } },
    // Finados: vela acesa,
    rosa: { r: [5, 7], a: [0.6, 0.8], cai: [10, 16], tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      var r = p.r;
      ctx.fillStyle = "#2EB872"; ctx.beginPath(); ctx.ellipse(-r * 0.7, r * 0.55, r * 0.45, r * 0.2, -0.6, 0, 6.29); ctx.ellipse(r * 0.7, r * 0.55, r * 0.45, r * 0.2, 0.6, 0, 6.29); ctx.fill();
      cor(p.cor); ctx.beginPath(); ctx.arc(0, 0, r * 0.75, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.22)"; ctx.lineWidth = r * 0.09; ctx.lineCap = "round"; ctx.beginPath();
      for (var a = 0; a < 12; a += 0.25) { var rr = r * 0.06 * a; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      ctx.stroke();
    } },
    // Dia das Crianças: cata-vento girando no palito,
    tulipa: { r: [5, 7], a: [0.6, 0.8], cai: [10, 16], tam: function (p) { return p.r * 1.8; }, d: function (p, t) {
      var r = p.r;
      ctx.strokeStyle = "#2EB872"; ctx.lineWidth = r * 0.14; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, -r * 0.1); ctx.quadraticCurveTo(r * 0.1, r * 0.7, 0, r * 1.4); ctx.stroke();
      ctx.fillStyle = "#2EB872"; ctx.beginPath(); ctx.moveTo(0, r * 1.2); ctx.quadraticCurveTo(-r * 0.9, r * 0.8, -r * 0.6, r * 0.2); ctx.quadraticCurveTo(-r * 0.2, r * 0.8, 0, r * 1.2); ctx.fill();
      cor(p.cor); ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.9); ctx.lineTo(-r * 0.3, -r * 0.45); ctx.lineTo(0, -r * 1.0); ctx.lineTo(r * 0.3, -r * 0.45); ctx.lineTo(r * 0.6, -r * 0.9);
      ctx.quadraticCurveTo(r * 0.7, 0, 0, r * 0.05); ctx.quadraticCurveTo(-r * 0.7, 0, -r * 0.6, -r * 0.9); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.ellipse(-r * 0.25, -r * 0.4, r * 0.1, r * 0.3, 0.2, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
    } },
    // Páscoa: borboleta batendo as asas,
    // Natal: árvore toda decorada, com pisca-pisca acendendo em sequência e a estrela brilhando
    arvore: { r: [13, 16], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      var r = p.r, cs = C.natal;
      ctx.fillStyle = "#7A4E2A"; ctx.fillRect(-r * 0.12, r * 0.85, r * 0.24, r * 0.3);
      var camadas = [[-0.75, 0.15, 0.5], [-0.35, 0.55, 0.7], [0.05, 0.95, 0.9]];   // topo, base, meia largura
      camadas.forEach(function (c) {
        ctx.fillStyle = "#1E7A46"; ctx.beginPath(); ctx.moveTo(0, r * c[0]); ctx.lineTo(r * c[2], r * c[1]); ctx.quadraticCurveTo(0, r * (c[1] + 0.12), -r * c[2], r * c[1]); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2EA35A"; ctx.beginPath(); ctx.moveTo(0, r * c[0]); ctx.lineTo(-r * c[2] * 0.85, r * (c[1] - 0.02)); ctx.quadraticCurveTo(-r * c[2] * 0.3, r * (c[1] + 0.04), 0, r * (c[1] + 0.03)); ctx.closePath(); ctx.fill();
      });
      // festão dourado e as luzinhas em cima dele
      var fios = [[-0.38, -0.05, 0.36], [-0.62, 0.38, 0.55], [-0.8, 0.78, 0.75]], n = 0;
      fios.forEach(function (f, j) {
        ctx.strokeStyle = "#E8C873"; ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.moveTo(-r * f[2], r * (f[1] - 0.1)); ctx.quadraticCurveTo(0, r * (f[1] + 0.12), r * f[2], r * (f[1] - 0.2)); ctx.stroke();
        for (var k = 0; k <= 4; k++) {
          var u = k / 4, x = -r * f[2] + u * r * f[2] * 2, y = (1 - u) * (1 - u) * r * (f[1] - 0.1) + 2 * u * (1 - u) * r * (f[1] + 0.12) + u * u * r * (f[1] - 0.2);
          var aceso = (Math.floor(t * 2.2) + n) % 3 !== 0, c = cs[n % cs.length]; n++;
          if (aceso) { ctx.fillStyle = c; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(x, y, r * 0.13, 0, 6.29); ctx.fill(); }
          ctx.globalAlpha = aceso ? 1 : 0.4; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r * 0.055, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
        }
      });
      // bolas penduradas
      [[-0.2, 0.15, "#FF4D5E"], [0.32, 0.5, "#FFD45C"], [-0.42, 0.62, "#38B6FF"], [0.15, 0.85, "#FF8AC0"]].forEach(function (b) {
        ctx.fillStyle = b[2]; ctx.beginPath(); ctx.arc(r * b[0], r * b[1], r * 0.08, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(r * b[0] - r * 0.025, r * b[1] - r * 0.025, r * 0.025, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      });
      // estrela no topo, com brilho pulsando
      var br = 0.5 + 0.5 * Math.sin(t * 3 + p.fase);
      ctx.fillStyle = "#FFD45C"; ctx.globalAlpha = 0.2 + br * 0.25; ctx.beginPath(); ctx.arc(0, -r * 0.8, r * 0.3, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      estrela(0, -r * 0.8, r * 0.17);
    } },
    // Carnaval: máscaras de baile, balançando de leve (colombina com plumas e veneziana de losangos)
    mascara: { r: [10.5, 12.5], a: [0.85, 0.95], anda: [0, 0], gira: false, tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var r = p.r, f = p.forma % 2, bal = Math.sin(t * 1.6 + p.fase);
      ctx.translate(0, bal * r * 0.08); ctx.rotate(bal * 0.1 + (f ? 0.12 : -0.12));
      function contorno() {
        ctx.beginPath(); ctx.moveTo(-r, -r * 0.35);
        ctx.bezierCurveTo(-r * 0.6, -r * 0.6, -r * 0.2, -r * 0.48, 0, -r * 0.3);
        ctx.bezierCurveTo(r * 0.2, -r * 0.48, r * 0.6, -r * 0.6, r, -r * 0.35);
        ctx.bezierCurveTo(r * 1.08, r * 0.12, r * 0.72, r * 0.52, r * 0.36, r * 0.44);
        ctx.bezierCurveTo(r * 0.16, r * 0.4, r * 0.08, r * 0.16, 0, r * 0.16);
        ctx.bezierCurveTo(-r * 0.08, r * 0.16, -r * 0.16, r * 0.4, -r * 0.36, r * 0.44);
        ctx.bezierCurveTo(-r * 0.72, r * 0.52, -r * 1.08, r * 0.12, -r, -r * 0.35);
        ctx.closePath();
      }
      if (f === 0) {   // plumas saindo do canto, cada uma no seu balanço
        [["#FF2E92", -0.55], ["#A66BFF", -0.18], ["#00E5FF", 0.2]].forEach(function (pl, i) {
          ctx.save(); ctx.translate(r * 0.78, -r * 0.4); ctx.rotate(pl[1] + Math.sin(t * 2.4 + p.fase + i * 1.3) * 0.14);
          ctx.fillStyle = pl[0]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-r * 0.32, -r * 0.6, 0, -r * 1.25); ctx.quadraticCurveTo(r * 0.32, -r * 0.6, 0, 0); ctx.fill();
          ctx.strokeStyle = "#FFFFFF"; ctx.globalAlpha = 0.55; ctx.lineWidth = r * 0.03; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * 1.15); ctx.stroke(); ctx.globalAlpha = 1;
          ctx.restore();
        });
      } else {   // vareta dourada com uma fita ao vento
        ctx.strokeStyle = "#E8C873"; ctx.lineWidth = r * 0.09; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-r * 0.9, r * 0.1); ctx.lineTo(-r * 1.2, r * 1.3); ctx.stroke();
        ctx.strokeStyle = "#FF2E92"; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.moveTo(-r * 1.0, r * 0.45);
        ctx.quadraticCurveTo(-r * 0.6 + Math.sin(t * 3 + p.fase) * r * 0.18, r * 0.75, -r * 0.8 + Math.sin(t * 3 + p.fase + 1) * r * 0.12, r * 1.15); ctx.stroke();
      }
      ctx.save(); contorno(); ctx.clip();
      if (f === 0) {
        var g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, "#FFD45C"); g.addColorStop(0.5, "#FF8A3D"); g.addColorStop(1, "#FF2E92");
        ctx.fillStyle = g; ctx.fillRect(-r * 1.2, -r, r * 2.4, r * 2);
      } else {   // arlequim: losangos em duas cores
        ctx.save(); ctx.rotate(Math.PI / 4); var s = r * 0.3;
        for (var i = -6; i <= 6; i++) for (var j = -6; j <= 6; j++) { ctx.fillStyle = (i + j) & 1 ? "#2B1E5C" : "#00B8D4"; ctx.fillRect(i * s, j * s, s + 0.3, s + 0.3); }
        ctx.restore();
      }
      // reflexo passando de um lado para o outro
      var sx = -r * 1.8 + ((t * 0.4 + p.fase) % 2.2) * r * 1.8;
      ctx.save(); ctx.rotate(0.45); ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.3; ctx.fillRect(sx, -r * 1.6, r * 0.22, r * 3.2); ctx.restore();
      ctx.restore();
      // furos dos olhos
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath(); ctx.ellipse(-r * 0.44, -r * 0.05, r * 0.22, r * 0.12, 0.25, 0, 6.29); ctx.ellipse(r * 0.44, -r * 0.05, r * 0.22, r * 0.12, -0.25, 0, 6.29); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      // acabamento dourado
      ctx.strokeStyle = "#FFE7A3"; ctx.lineWidth = r * 0.06; contorno(); ctx.stroke();
      ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.ellipse(-r * 0.44, -r * 0.05, r * 0.24, r * 0.14, 0.25, 0, 6.29); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(r * 0.44, -r * 0.05, r * 0.24, r * 0.14, -0.25, 0, 6.29); ctx.stroke();
      // pedra no meio e purpurina piscando
      ctx.fillStyle = f ? "#FF2E92" : "#00E5FF"; ctx.beginPath(); ctx.arc(0, -r * 0.18, r * 0.09, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      [[-0.78, -0.28], [-0.18, 0.24], [0.2, -0.24], [0.72, 0.12], [-0.55, 0.3], [0.86, -0.3]].forEach(function (e, k) {
        var tw = Math.max(0, Math.sin(t * 4 + k * 1.7 + p.fase)); if (tw > 0.2) { ctx.globalAlpha = tw; cintila(r * e[0], r * e[1], r * 0.13 * tw); }
      });
      ctx.globalAlpha = 1;
    } },
    // Páscoa: cesta de vime com ovos pintados no capim
    cesta: { r: [10.5, 12.5], a: [0.85, 0.95], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.45; }, d: function (p, t) {
      var r = p.r;
      ctx.strokeStyle = "#C08A4E"; ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.ellipse(0, r * 0.18, r * 0.78, r * 1.05, 0, Math.PI, 0); ctx.stroke();
      ctx.strokeStyle = "#E0AE70"; ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.ellipse(0, r * 0.18, r * 0.78, r * 1.05, 0, Math.PI * 1.15, Math.PI * 1.45); ctx.stroke();
      [[-0.5, 0.02, "#FF8AC0", "#FFFFFF"], [0.5, 0.0, "#7FB3FF", "#FFD45C"], [-0.1, -0.12, "#FFD45C", "#FF4D5E"], [0.22, 0.04, "#8FE3B5", "#A66BFF"]].forEach(function (e, k) {
        ctx.save(); ctx.translate(r * e[0], r * e[1]); ctx.rotate(e[0] * 0.5 + Math.sin(t * 2.2 + k * 1.4 + p.fase) * 0.1);
        var ro = r * 0.34; ovoPath(ro); ctx.fillStyle = e[2]; ctx.fill();
        ctx.save(); ovoPath(ro); ctx.clip(); ctx.strokeStyle = e[3]; ctx.lineWidth = ro * 0.2; ctx.beginPath();
        for (var z = 0; z <= 6; z++) ctx.lineTo(-ro + z * ro / 3, (z % 2 ? -1 : 1) * ro * 0.16); ctx.stroke(); ctx.restore();
        ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.ellipse(-ro * 0.3, -ro * 0.45, ro * 0.14, ro * 0.28, -0.4, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
        ctx.restore();
      });
      ctx.fillStyle = "#4CC06A";
      for (var i = -6; i <= 6; i++) { var bx = i * r * 0.14, bal = Math.sin(t * 1.8 + i) * r * 0.05; ctx.beginPath(); ctx.moveTo(bx - r * 0.07, r * 0.3); ctx.lineTo(bx + bal, r * 0.06 + (i & 1) * r * 0.06); ctx.lineTo(bx + r * 0.07, r * 0.3); ctx.fill(); }
      ctx.save(); ctx.beginPath(); ctx.moveTo(-r * 0.95, r * 0.24); ctx.lineTo(r * 0.95, r * 0.24); ctx.lineTo(r * 0.72, r * 1.0); ctx.lineTo(-r * 0.72, r * 1.0); ctx.closePath();
      ctx.fillStyle = "#B07A45"; ctx.fill(); ctx.clip();
      ctx.fillStyle = "#8A5A30";
      for (var l = 0; l < 4; l++) for (var c = -6; c <= 6; c++) { ctx.beginPath(); ctx.ellipse(c * r * 0.2 + (l & 1) * r * 0.1, r * (0.36 + l * 0.19), r * 0.08, r * 0.05, 0, 0, 6.29); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = "#D9A066"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-r, r * 0.16, r * 2, r * 0.18, r * 0.08); else ctx.rect(-r, r * 0.16, r * 2, r * 0.18); ctx.fill();
      laco(r * 0.55, r * 0.58, r * 0.3, "#FF4D5E");
    } },
    // Dia do Trabalho: duas engrenagens encaixadas girando
    engrenagens: { r: [11, 13], a: [0.85, 0.95], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.3; }, d: function (p, t) {
      var r = p.r, w = t * 1.1 + p.fase;
      function roda(cx, cy, R, n, ang, c1, c2) {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
        var g = ctx.createRadialGradient(-R * 0.35, -R * 0.35, R * 0.1, 0, 0, R); g.addColorStop(0, c1); g.addColorStop(1, c2);
        ctx.fillStyle = g; ctx.beginPath();
        for (var i = 0; i < n; i++) {
          var a0 = i * 2 * Math.PI / n, d = Math.PI / n;
          ctx.lineTo(Math.cos(a0 - d * 0.55) * R * 0.8, Math.sin(a0 - d * 0.55) * R * 0.8);
          ctx.lineTo(Math.cos(a0 - d * 0.32) * R, Math.sin(a0 - d * 0.32) * R);
          ctx.lineTo(Math.cos(a0 + d * 0.32) * R, Math.sin(a0 + d * 0.32) * R);
          ctx.lineTo(Math.cos(a0 + d * 0.55) * R * 0.8, Math.sin(a0 + d * 0.55) * R * 0.8);
        }
        ctx.closePath();
        for (var k = 0; k < 5; k++) { var ha = k * 2 * Math.PI / 5, hx = Math.cos(ha) * R * 0.47, hy = Math.sin(ha) * R * 0.47; ctx.moveTo(hx + R * 0.13, hy); ctx.arc(hx, hy, R * 0.13, 0, 6.29); }
        ctx.moveTo(R * 0.14, 0); ctx.arc(0, 0, R * 0.14, 0, 6.29);
        ctx.fill("evenodd");
        ctx.strokeStyle = "#FFFFFF"; ctx.globalAlpha = 0.35; ctx.lineWidth = R * 0.05; ctx.beginPath(); ctx.arc(0, 0, R * 0.7, 0, 6.29); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.restore();
      }
      roda(-r * 0.3, r * 0.22, r * 0.7, 12, w, "#FFE08A", "#D9821A");
      roda(r * 0.56, -r * 0.52, r * 0.45, 8, -w * 1.5 + Math.PI / 8, "#EEF2F5", "#7E8C98");
    } },
    // Dia do Trabalho: martelo batendo na bigorna, soltando faíscas
    bigorna: { r: [11, 13], a: [0.85, 0.95], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      var r = p.r, c = ((t + p.fase) % 1.4) / 1.4;
      var g = ctx.createLinearGradient(0, 0, 0, r * 0.9); g.addColorStop(0, "#A7B3BE"); g.addColorStop(1, "#3E4852");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-1.05 * r, 0.1 * r); ctx.quadraticCurveTo(-0.6 * r, 0.04 * r, -0.45 * r, 0.02 * r);
      ctx.lineTo(0.78 * r, 0.02 * r); ctx.lineTo(0.78 * r, 0.3 * r); ctx.lineTo(0.35 * r, 0.36 * r); ctx.lineTo(0.28 * r, 0.62 * r); ctx.lineTo(0.6 * r, 0.88 * r);
      ctx.lineTo(-0.5 * r, 0.88 * r); ctx.lineTo(-0.2 * r, 0.62 * r); ctx.lineTo(-0.25 * r, 0.36 * r); ctx.quadraticCurveTo(-0.6 * r, 0.3 * r, -1.05 * r, 0.1 * r); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.4; ctx.fillRect(-0.45 * r, 0.02 * r, 1.23 * r, 0.05 * r); ctx.globalAlpha = 1;
      // o martelo sobe devagar e desce de uma vez
      var ang = c < 0.72 ? 1.1 * Math.sin(c / 0.72 * Math.PI / 2) : 1.1 * (1 - Math.pow((c - 0.72) / 0.28, 2));
      ctx.save(); ctx.translate(1.02 * r, -0.12 * r); ctx.rotate(ang);
      ctx.fillStyle = "#B07A45"; ctx.fillRect(-0.85 * r, -0.06 * r, 0.9 * r, 0.12 * r);
      var gm = ctx.createLinearGradient(0, -0.22 * r, 0, 0.12 * r); gm.addColorStop(0, "#DDE4EA"); gm.addColorStop(1, "#6E7C88");
      ctx.fillStyle = gm; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-1.02 * r, -0.22 * r, 0.32 * r, 0.34 * r, r * 0.04); else ctx.rect(-1.02 * r, -0.22 * r, 0.32 * r, 0.34 * r); ctx.fill();
      ctx.restore();
      // batida: clarão e faíscas para cima e para os lados
      if (c < 0.3) {
        var u = c / 0.3, ox = 0.14 * r, oy = 0.02 * r;
        ctx.fillStyle = "#FFD45C"; ctx.globalAlpha = (1 - u) * 0.5; ctx.beginPath(); ctx.arc(ox, oy, r * 0.4 * (0.5 + u), 0, 6.29); ctx.fill();
        ctx.lineCap = "round"; ctx.lineWidth = r * 0.06;
        for (var k = 0; k < 11; k++) {
          var h = (Math.sin(k * 12.9898 + Math.floor((t + p.fase) / 1.4) * 4.1) * 43758.5453) % 1; h = Math.abs(h);
          var a = -Math.PI / 2 + (h - 0.5) * 2.6, d = r * (0.45 + h * 0.6) * u, cai = u * u * r * 0.35;
          ctx.strokeStyle = ["#FFFFFF", "#FFD45C", "#FF8A3D"][k % 3]; ctx.globalAlpha = 1 - u;
          ctx.beginPath(); ctx.moveTo(ox + Math.cos(a) * d * 0.6, oy + Math.sin(a) * d * 0.6 + cai * 0.5); ctx.lineTo(ox + Math.cos(a) * d, oy + Math.sin(a) * d + cai); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    } },
    // Festa junina: fogueira com chamas dançando, lenha cruzada e brasas subindo
    fogueira: { r: [11, 13], a: [0.85, 0.95], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.7; }, d: function (p, t) {
      var r = p.r, pul = 0.5 + 0.5 * Math.sin(t * 7 + p.fase) * Math.sin(t * 3.1);
      var g = ctx.createRadialGradient(0, r * 0.35, 0, 0, r * 0.35, r * 1.5); g.addColorStop(0, "rgba(255,150,40," + (0.38 + 0.12 * pul) + ")"); g.addColorStop(1, "rgba(255,150,40,0)");
      ctx.fillStyle = g; ctx.fillRect(-r * 1.6, -r * 1.2, r * 3.2, r * 2.8);
      function lingua(x, h, w, c, fs) {
        var sw = Math.sin(t * 6 + fs) * 0.18 * w + Math.sin(t * 11 + fs * 2) * 0.07 * w, b = r * 0.55;
        ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w, b); ctx.quadraticCurveTo(x - w * 1.15, b - h * 0.45, x + sw, b - h); ctx.quadraticCurveTo(x + w * 1.15, b - h * 0.45, x + w, b); ctx.closePath(); ctx.fill();
      }
      var f0 = p.fase;
      lingua(-r * 0.38, r * 0.95, r * 0.3, "#FF4D2E", f0 + 1); lingua(r * 0.4, r * 1.05, r * 0.3, "#FF4D2E", f0 + 2);
      lingua(0, r * 1.45 * (0.9 + 0.1 * pul), r * 0.6, "#FF5A26", f0);
      lingua(0, r * 1.1, r * 0.45, "#FF9A1F", f0 + 0.6); lingua(r * 0.05, r * 0.72, r * 0.28, "#FFD45C", f0 + 1.3); lingua(0, r * 0.38, r * 0.14, "#FFF3C4", f0 + 2.1);
      ctx.lineCap = "round"; ctx.lineWidth = r * 0.22;
      [["#7A4E2A", -0.85, 0.88, 0.7, 0.45], ["#8A5A30", 0.85, 0.88, -0.7, 0.45], ["#6A4222", -0.25, 0.95, 0.3, 0.55]].forEach(function (l) {
        ctx.strokeStyle = l[0]; ctx.beginPath(); ctx.moveTo(l[1] * r, l[2] * r); ctx.lineTo(l[3] * r, l[4] * r); ctx.stroke();
        ctx.fillStyle = "#C9965A"; ctx.beginPath(); ctx.arc(l[1] * r, l[2] * r, r * 0.09, 0, 6.29); ctx.fill();
      });
      for (var k = 0; k < 7; k++) {
        var u = (t * 0.55 + k / 7 + p.fase) % 1, x = Math.sin(k * 2.3 + u * 5) * r * 0.4, y = r * 0.1 - u * r * 1.55;
        ctx.globalAlpha = (1 - u) * (0.6 + 0.4 * Math.sin(t * 15 + k)); ctx.fillStyle = k & 1 ? "#FFD45C" : "#FF8A3D"; ctx.beginPath(); ctx.arc(x, y, r * 0.05, 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } },
    // mês sem feriado: folhinha de mesa virando a página, um dia comum atrás do outro
    bloco: { r: [10, 12], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.35; }, d: function (p, t) {
      var r = p.r, T = 3.2, tt = t + p.fase * 3, u = (tt % T) / T, dia = Math.floor(tt / T) % 30 + 1;
      var w = r * 1.7, h = r * 1.55, x0 = -w / 2, y0 = -h / 2 + r * 0.05;
      function pagina(n, verso) {   // n vazio: folha virando, sem o número (não embola com o de baixo)
        ctx.fillStyle = verso ? "#AEB9C4" : "#D6DEE6"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, y0, w, h, r * 0.12); else ctx.rect(x0, y0, w, h); ctx.fill();
        if (verso) return;
        ctx.save(); ctx.clip(); ctx.fillStyle = "#5F7FA0"; ctx.fillRect(x0, y0, w, h * 0.26); ctx.restore();
        if (!n) return;
        ctx.fillStyle = "#2B3A4C"; ctx.font = "700 " + (h * 0.5).toFixed(1) + "px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
        ctx.fillText(String(n), 0, y0 + h * 0.8);
      }
      ctx.fillStyle = "#7E8C98"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0 + r * 0.05, y0 + r * 0.12, w, h, r * 0.12); else ctx.rect(x0 + r * 0.05, y0 + r * 0.12, w, h); ctx.fill();
      pagina(dia % 30 + 1, false);
      if (u < 0.72) pagina(dia, false);
      else {   // a folha de cima vira para trás, presa na argola
        var k = (u - 0.72) / 0.28, esc = Math.cos(k * Math.PI);
        ctx.save(); ctx.translate(0, y0); ctx.scale(1, esc); ctx.translate(0, -y0);
        ctx.globalAlpha = 1 - k * 0.6; pagina(0, esc < 0); ctx.restore(); ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = "#C9CED3"; ctx.lineWidth = r * 0.08; ctx.lineCap = "round";
      [-0.45, 0.45].forEach(function (e) { ctx.beginPath(); ctx.arc(w * e * 0.6, y0, r * 0.13, Math.PI * 1.05, Math.PI * 2.1); ctx.stroke(); });
    } },
    // mês sem feriado: ampulheta deixando a areia cair e virando sozinha
    ampulheta: { r: [10, 12], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.4; }, d: function (p, t) {
      var r = p.r, T = 7, c = ((t + p.fase * 2) % T) / T, vira = c > 0.86 ? (c - 0.86) / 0.14 : 0, q = Math.min(1, c / 0.84);
      ctx.rotate((1 - Math.cos(vira * Math.PI)) / 2 * Math.PI);
      function vidro() {
        ctx.beginPath(); ctx.moveTo(-0.46 * r, -0.84 * r); ctx.bezierCurveTo(-0.46 * r, -0.3 * r, -0.06 * r, -0.14 * r, -0.06 * r, 0);
        ctx.bezierCurveTo(-0.06 * r, 0.14 * r, -0.46 * r, 0.3 * r, -0.46 * r, 0.84 * r); ctx.lineTo(0.46 * r, 0.84 * r);
        ctx.bezierCurveTo(0.46 * r, 0.3 * r, 0.06 * r, 0.14 * r, 0.06 * r, 0); ctx.bezierCurveTo(0.06 * r, -0.14 * r, 0.46 * r, -0.3 * r, 0.46 * r, -0.84 * r); ctx.closePath();
      }
      vidro(); ctx.fillStyle = "rgba(156,200,255,0.16)"; ctx.fill();
      ctx.save(); vidro(); ctx.clip(); ctx.fillStyle = "#FFC95C";
      var ytop = -0.1 * r - (1 - q) * 0.66 * r; if (q < 1) ctx.fillRect(-r, ytop, 2 * r, -0.02 * r - ytop);
      var ybot = 0.84 * r - q * 0.62 * r;
      ctx.beginPath(); ctx.moveTo(-r, 0.9 * r); ctx.lineTo(-r, ybot + 0.14 * r); ctx.quadraticCurveTo(0, ybot - 0.12 * r, r, ybot + 0.14 * r); ctx.lineTo(r, 0.9 * r); ctx.fill();
      if (q < 1 && !vira) {
        ctx.fillRect(-0.025 * r, 0, 0.05 * r, ybot);
        for (var k = 0; k < 3; k++) { var yy = ((t * 2.5 + k / 3) % 1) * ybot; ctx.beginPath(); ctx.arc(Math.sin(k * 7 + t * 9) * 0.03 * r, yy, 0.035 * r, 0, 6.29); ctx.fill(); }
      }
      ctx.restore();
      vidro(); ctx.strokeStyle = "rgba(210,230,255,0.7)"; ctx.lineWidth = r * 0.045; ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.ellipse(-0.27 * r, -0.5 * r, 0.06 * r, 0.2 * r, 0.2, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = "#B07A45";
      [-1, 1].forEach(function (s) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-0.68 * r, s > 0 ? 0.82 * r : -0.98 * r, 1.36 * r, 0.16 * r, 0.05 * r); else ctx.rect(-0.68 * r, s > 0 ? 0.82 * r : -0.98 * r, 1.36 * r, 0.16 * r); ctx.fill(); });
      ctx.fillStyle = "#8A5A30"; ctx.fillRect(-0.62 * r, -0.84 * r, 0.08 * r, 1.68 * r); ctx.fillRect(0.54 * r, -0.84 * r, 0.08 * r, 1.68 * r);
    } },
    // Páscoa: borboleta batendo as asas
    borboleta: { r: [4.5, 6.5], a: [0.65, 0.85], anda: [10, 18], gira: false, tam: function (p) { return p.r * 2.2; }, d: function (p, t) {
      var r = p.r, bate = 0.25 + 0.75 * Math.abs(Math.sin(t * 9 + p.fase));
      ctx.translate(0, Math.sin(t * 2.3 + p.fase) * r * 0.5); ctx.rotate(0.25 + Math.sin(t * 2.3 + p.fase + 1.2) * 0.2);
      ctx.save(); ctx.scale(bate, 1);
      cor(p.cor); ctx.strokeStyle = "#3A2E2A"; ctx.lineWidth = 0.5;
      for (var lado = -1; lado <= 1; lado += 2) {
        ctx.beginPath(); ctx.moveTo(0, -r * 0.1); ctx.bezierCurveTo(lado * r * 0.5, -r * 1.3, lado * r * 1.45, -r * 0.9, lado * r * 1.05, -r * 0.05); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(lado * r * 0.9, r * 0.05, lado * r * 0.95, r * 0.85, lado * r * 0.3, r * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.arc(-r * 0.75, -r * 0.55, r * 0.13, 0, 6.29); ctx.arc(r * 0.75, -r * 0.55, r * 0.13, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      cor(p.cor);
      ctx.restore();
      ctx.fillStyle = "#3A2E2A"; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.1, r * 0.6, 0, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#3A2E2A"; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(-r * 0.25, -r * 0.95); ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.25, -r * 0.95); ctx.stroke();
    } },
    // Festa junina: balão de papel subindo, com a chama acesa embaixo
    balaojunino: { r: [7, 9], a: [0.6, 0.8], sobe: [8, 13], gira: false, tam: function (p) { return p.r * 1.8; }, d: function (p, t) {
      var r = p.r, cs = p.cores || C.junina;
      ctx.rotate(Math.sin(t * 1.2 + p.fase) * 0.08);
      ctx.save(); ctx.beginPath(); ctx.moveTo(0, -r * 1.2); ctx.lineTo(r * 0.75, -r * 0.2); ctx.lineTo(r * 0.45, r * 0.8); ctx.lineTo(-r * 0.45, r * 0.8); ctx.lineTo(-r * 0.75, -r * 0.2); ctx.closePath(); ctx.clip();
      for (var i = 0; i < 6; i++) { ctx.fillStyle = cs[(i + ((p.fase * 3) | 0)) % cs.length]; ctx.fillRect(-r, -r * 1.2 + i * r * 0.34, r * 2, r * 0.36); }
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.18; ctx.fillRect(-r, -r * 1.2, r * 0.8, r * 2.2); ctx.globalAlpha = 1;
      ctx.restore();
      ctx.strokeStyle = "#5A3A1A"; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(-r * 0.45, r * 0.8); ctx.lineTo(0, r * 1.15); ctx.lineTo(r * 0.45, r * 0.8); ctx.stroke();
      chama(0, r * 1.25, r * 0.18, t, p.fase);
    } },
    // 9 de Julho: bandeira de São Paulo tremulando
    bandeirasp: { r: [10.5, 12.5], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      panoOndulado(p.r * 1.7, p.r * 1.15, t, p.fase, panoSP);
    } },
    // Independência: bandeira do Brasil tremulando
    bandeirabr: { r: [10.5, 12.5], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      panoOndulado(p.r * 1.7, p.r * 1.2, t, p.fase, panoBR);
    } },
    // Aparecida: a imagem com o manto azul, a coroa e um halo dourado
    aparecida: { r: [10.5, 12.5], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.7; }, d: function (p, t) {
      var r = p.r, br = 0.5 + 0.5 * Math.sin(t * 2 + p.fase);
      ctx.save(); ctx.translate(0, -r * 0.2); ctx.rotate(t * 0.3); ctx.fillStyle = "#FFD45C";
      for (var ri = 0; ri < 16; ri++) { ctx.rotate(Math.PI / 8); ctx.globalAlpha = (ri & 1 ? 0.18 : 0.32) * (0.7 + 0.3 * br); ctx.beginPath(); ctx.moveTo(-r * 0.06, 0); ctx.lineTo(0, -r * (ri & 1 ? 1.25 : 1.6)); ctx.lineTo(r * 0.06, 0); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = "#FFD45C"; ctx.globalAlpha = 0.18 + br * 0.15; ctx.beginPath(); ctx.arc(0, -r * 0.2, r * 1.15, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = "#1F3A93"; ctx.beginPath(); ctx.moveTo(0, -r * 0.75); ctx.quadraticCurveTo(r * 0.55, -r * 0.7, r * 0.6, r * 0.2); ctx.lineTo(r * 0.75, r * 1.0); ctx.lineTo(-r * 0.75, r * 1.0); ctx.lineTo(-r * 0.6, r * 0.2); ctx.quadraticCurveTo(-r * 0.55, -r * 0.7, 0, -r * 0.75); ctx.fill();
      ctx.strokeStyle = "#E8C873"; ctx.lineWidth = r * 0.07; ctx.stroke();
      ctx.fillStyle = "#6B4226"; ctx.beginPath(); ctx.ellipse(0, -r * 0.35, r * 0.17, r * 0.22, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#4A6FD0"; ctx.beginPath(); ctx.moveTo(-r * 0.12, r * 0.0); ctx.lineTo(r * 0.12, r * 0.0); ctx.lineTo(r * 0.2, r * 0.6); ctx.lineTo(-r * 0.2, r * 0.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFD45C"; ctx.beginPath(); ctx.moveTo(-r * 0.28, -r * 0.72); ctx.lineTo(-r * 0.32, -r * 1.05); ctx.lineTo(-r * 0.14, -r * 0.88); ctx.lineTo(0, -r * 1.12); ctx.lineTo(r * 0.14, -r * 0.88); ctx.lineTo(r * 0.32, -r * 1.05); ctx.lineTo(r * 0.28, -r * 0.72); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; [[-0.35, 0.4], [0.3, 0.55], [-0.2, 0.8], [0.4, 0.15]].forEach(function (e) { ctx.beginPath(); ctx.arc(r * e[0], r * e[1], r * 0.04, 0, 6.29); ctx.fill(); });
    } },
    // Dia das Crianças: cata-vento girando no palito
    catavento: { r: [8, 9.5], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.9; }, d: function (p, t) {
      var r = p.r, cs = p.cores || C.carnaval;
      ctx.strokeStyle = "#E8C27A"; ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r * 1.7); ctx.stroke();
      ctx.save(); ctx.rotate(t * 3 + p.fase);
      for (var i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2); ctx.fillStyle = cs[i % cs.length];
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r, 0); ctx.quadraticCurveTo(r * 0.8, -r * 0.6, 0, -r * 0.95); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(0, 0, r * 0.12, 0, 6.29); ctx.fill();
    } },
    // Finados: vela acesa
    vela: { r: [8, 9.5], a: [0.8, 0.9], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.8; }, d: function (p, t) {
      var r = p.r;
      cor(p.cor); ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-r * 0.3, -r * 0.4, r * 0.6, r * 1.5, r * 0.08); else ctx.rect(-r * 0.3, -r * 0.4, r * 0.6, r * 1.5); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-r * 0.05, -r * 0.4, r * 0.12, r * 0.3, 0, 0, 6.29); ctx.fill();   // escorrido de cera
      ctx.fillStyle = "#000000"; ctx.globalAlpha = 0.12; ctx.fillRect(r * 0.1, -r * 0.4, r * 0.2, r * 1.5); ctx.globalAlpha = 1;
      ctx.strokeStyle = "#3A2E2A"; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(0, -r * 0.4); ctx.lineTo(0, -r * 0.6); ctx.stroke();
      chama(0, -r * 0.85, r * 0.28, t, p.fase);
    } },
    // Consciência Negra: punho erguido num anel vermelho, amarelo e verde
    punho: { r: [9.5, 11], a: [0.75, 0.85], anda: [0, 0], gira: false, tam: function (p) { return p.r * 1.3; }, d: function (p, t) {
      var r = p.r, cs = ["#E0283C", "#FFD45C", "#00B347"];
      ctx.lineWidth = r * 0.14;
      for (var i = 0; i < 3; i++) { ctx.strokeStyle = cs[i]; ctx.beginPath(); ctx.arc(0, 0, r, t * 0.6 + i * 2.094, t * 0.6 + (i + 1) * 2.094); ctx.stroke(); }
      cor(p.cor);
      ctx.fillRect(-r * 0.22, r * 0.05, r * 0.44, r * 0.75);
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-r * 0.4, -r * 0.65, r * 0.8, r * 0.78, r * 0.16); else ctx.rect(-r * 0.4, -r * 0.65, r * 0.8, r * 0.78); ctx.fill();
      ctx.strokeStyle = "#2E1C10"; ctx.lineWidth = r * 0.05; ctx.lineCap = "round"; ctx.beginPath();
      for (var k = -1; k <= 1; k++) { ctx.moveTo(k * r * 0.2, -r * 0.6); ctx.lineTo(k * r * 0.2, -r * 0.3); }
      ctx.moveTo(-r * 0.35, -r * 0.18); ctx.lineTo(r * 0.12, -r * 0.18); ctx.stroke();
    } }
  };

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
      ctx.beginPath(); ctx.ellipse(0, -r * 0.55, r * 0.17, r * 0.6, 0, 0, 6.29); ctx.fill();
      var c0 = ctx.fillStyle; ctx.fillStyle = "#FFB3C7"; ctx.beginPath(); ctx.ellipse(0, -r * 0.55, r * 0.08, r * 0.45, 0, 0, 6.29); ctx.fill(); ctx.fillStyle = c0; ctx.restore();
    });
    ctx.beginPath(); ctx.ellipse(r * 0.45, r * 0.55, r * 0.45, r * 0.18, 0, 0, 6.29); ctx.fill();   // pata
    var a = ctx.globalAlpha;
    ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = a * 0.55; ctx.beginPath(); ctx.ellipse(r * 0.25, r * 0.2, r * 0.5, r * 0.35, 0, 0, 6.29); ctx.fill(); ctx.globalAlpha = a;   // barriga
    ctx.fillStyle = "#FF9BB8"; ctx.globalAlpha = a * 0.5; ctx.beginPath(); ctx.arc(r * 1.12, -r * 0.4, r * 0.12, 0, 6.29); ctx.fill(); ctx.globalAlpha = a;   // bochecha
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-r * 0.95, -r * 0.1, r * 0.3, 0, 6.29); ctx.fill();   // rabinho
    ctx.fillStyle = "#FF9BB8"; ctx.beginPath(); ctx.arc(r * 1.3, -r * 0.5, r * 0.09, 0, 6.29); ctx.fill();    // focinho
    ctx.fillStyle = "#2A2F36"; ctx.globalAlpha = a * 0.9; ctx.beginPath(); ctx.arc(r * 1.0, -r * 0.65, r * 0.08, 0, 6.29); ctx.fill();   // olho
    ctx.globalAlpha = a;
  }

  // folhinha de calendário em branco (mês sem feriado)
  function folhinha(r, cor, t, fase, forma) {
    var w = r * 1.55, h = r * 1.6, rx = r * 0.18;
    ctx.fillStyle = cor; ctx.strokeStyle = "#5F6E7A"; ctx.lineWidth = Math.max(0.6, r * 0.09);
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, rx); else ctx.rect(-w / 2, -h / 2, w, h);
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + h * 0.24); ctx.lineTo(w / 2, -h / 2 + h * 0.24); ctx.stroke();
    ctx.strokeStyle = "#9AA8B4"; ctx.lineCap = "round"; ctx.beginPath();
    ctx.moveTo(-w * 0.22, -h / 2 - r * 0.2); ctx.lineTo(-w * 0.22, -h / 2 + r * 0.12); ctx.moveTo(w * 0.22, -h / 2 - r * 0.2); ctx.lineTo(w * 0.22, -h / 2 + r * 0.12); ctx.stroke();
    // dias vazios, como no ícone de "Nenhum Feriado": um deles acende de leve, um por vez
    if (forma === 1) {   // linhas da semana em branco, uma delas acende
      var lin = Math.floor(t / 1.4 + fase) % 3;
      ctx.lineWidth = r * 0.12;
      for (var l = 0; l < 3; l++) { ctx.strokeStyle = l === lin ? "#9CC8FF" : "#5F6E7A"; ctx.beginPath(); ctx.moveTo(-w * 0.3, -h / 2 + h * (0.44 + l * 0.17)); ctx.lineTo(w * 0.3, -h / 2 + h * (0.44 + l * 0.17)); ctx.stroke(); }
    } else if (forma === 2) {   // só um traço no meio: nenhum feriado
      ctx.strokeStyle = "#9CC8FF"; ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 1.6 + fase); ctx.lineWidth = r * 0.16;
      ctx.beginPath(); ctx.moveTo(-w * 0.18, -h / 2 + h * 0.62); ctx.lineTo(w * 0.18, -h / 2 + h * 0.62); ctx.stroke(); ctx.globalAlpha = 1;
    } else {   // dias vazios, como no ícone de "Nenhum Feriado": um deles acende de leve, um por vez
      var aceso = Math.floor(t / 1.2 + fase) % 6;
      for (var k = 0; k < 6; k++) {
        var x = (k % 3 - 1) * w * 0.27, y = -h / 2 + h * (k < 3 ? 0.48 : 0.76);
        ctx.fillStyle = k === aceso ? "#9CC8FF" : "#5F6E7A"; ctx.beginPath(); ctx.arc(x, y, r * 0.11, 0, 6.29); ctx.fill();
      }
    }
  }

  function desenharPart(p, dt, t) {
    if (dt) {
      if (!p.fixa) { p.y += p.vy * dt; p.x += (p.vx + Math.sin(t * 0.8 + p.fase) * 6) * dt; p.rot += (p.vr || 0) * dt; }   // as figuras paradas não saem do lugar
      if (CICLO[p.tipo]) { p.vida += p.vel * dt; if (p.vida > 1) { Object.assign(p, nova(p.tipo, p.cores, false), { cores: p.cores }); } }
      var sobe = p.tipo === "balao" || p.tipo === "faisca" || (FIG[p.tipo] && FIG[p.tipo].sobe);
      if (p.tipo === "faisca" && p.y < H * 0.35) p.a -= 0.5 * dt;
      if (p.y > H + 30 || (sobe && (p.y < -40 || p.a <= 0)) || p.x < -60 || p.x > W + 60) Object.assign(p, nova(p.tipo, p.cores, false), { cores: p.cores });
    }
    ctx.fillStyle = p.cor; ctx.strokeStyle = p.cor;
    var fg = FIG[p.tipo];
    if (fg) { isolado(p.x, p.y, fg.tam(p), p.a, function () { ctx.rotate(p.rot); fg.d(p, t); }); return; }
    if (p.tipo === "neve") { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a; floco(p.r, p.forma); ctx.restore(); }
    else if (p.tipo === "brilho") {
      ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, p.vida)) * 0.9;
      if (p.forma) cintila(p.x, p.y, p.r * 2.6); else estrela(p.x, p.y, p.r * 1.9);
    }
    else if (p.tipo === "solda") {   // faíscas de solda: estouram para cima e caem com rastro
      var vs = p.vida;
      if (vs > 0) {
        if (vs < 0.15) { ctx.globalAlpha = (0.15 - vs) / 0.15 * 0.6; ctx.fillStyle = "#FFF3C4"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.3, 0, 6.29); ctx.fill(); }
        ctx.lineCap = "round"; ctx.lineWidth = 1.1;
        for (var ks = 0; ks < p.raios; ks++) {
          var hs = Math.abs(Math.sin(ks * 12.9898 + p.fase * 78.233) * 43758.5453) % 1, as = -Math.PI / 2 + (hs - 0.5) * 2.6, sp = p.r * (1.3 + hs);
          var t1 = vs, t0 = Math.max(0, vs - 0.09);
          ctx.strokeStyle = ["#FFFFFF", "#FFD45C", "#FF8A3D"][ks % 3]; ctx.globalAlpha = Math.pow(1 - vs, 1.2) * 0.9;
          ctx.beginPath(); ctx.moveTo(p.x + Math.cos(as) * sp * t0, p.y + Math.sin(as) * sp * t0 + 2.4 * p.r * t0 * t0); ctx.lineTo(p.x + Math.cos(as) * sp * t1, p.y + Math.sin(as) * sp * t1 + 2.4 * p.r * t1 * t1); ctx.stroke();
        }
      }
    }
    else if (p.tipo === "cadente") {   // estrela cadente: risca o céu com cauda e some
      if (p.x0 == null) { p.x0 = p.x; p.y0 = p.y; }
      var vc = p.vida;
      if (vc > 0) {
        var dx = Math.cos(p.ang) * p.dir, dy = Math.sin(p.ang), hx = p.x0 + dx * p.dist * vc, hy = p.y0 + dy * p.dist * vc, cl = p.cauda * Math.min(1, vc * 3);
        p.x = hx; p.y = hy;
        var gc = ctx.createLinearGradient(hx, hy, hx - dx * cl, hy - dy * cl); gc.addColorStop(0, "rgba(255,255,255,0.9)"); gc.addColorStop(1, "rgba(156,200,255,0)");
        ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, vc)); ctx.strokeStyle = gc; ctx.lineWidth = 1.4; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - dx * cl, hy - dy * cl); ctx.stroke();
        ctx.fillStyle = "#FFFFFF"; cintila(hx, hy, 3.2);
      }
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
      isolado(p.x, p.y - salto * p.r * (p.fixa ? 0.9 : 1.6), p.r * 2.6, p.a, function () {
        ctx.rotate(Math.cos(fs) * (Math.sin(fs) > 0 ? -1 : 1) * 0.18);
        ctx.fillStyle = p.cor; coelho(p.r, t, p.fase);
      });
    }
    else if (p.tipo === "folhinha") {
      isolado(p.x, p.y, p.r * 1.8, p.a, function () {
        ctx.rotate(p.rot + Math.sin(t * 0.8 + p.fase) * 0.08); folhinha(p.r, p.cor, t, p.fase, p.forma);
      });
    }
    else if (p.tipo === "balao") {
      var gb = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.35, p.r * 0.1, p.x, p.y, p.r * 1.05); gb.addColorStop(0, p.cor); gb.addColorStop(1, "rgba(0,0,0,0.35)");
      ctx.globalAlpha = p.a; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 0.85, p.r, 0, 0, 6.29); ctx.fill(); ctx.fillStyle = gb; ctx.fill(); ctx.fillStyle = p.cor;
      ctx.beginPath(); ctx.moveTo(p.x - 1.2, p.y + p.r + 1.6); ctx.lineTo(p.x, p.y + p.r - 0.4); ctx.lineTo(p.x + 1.2, p.y + p.r + 1.6); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = p.a * 0.45; ctx.beginPath(); ctx.ellipse(p.x - p.r * 0.32, p.y - p.r * 0.38, p.r * 0.16, p.r * 0.3, 0.5, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#C9CED3";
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
      else if (p.tipo === "pagina") {   // folha de calendário solta, virando no ar
        var rp = p.r; ctx.scale(Math.cos(t * 1.8 + p.fase), 1);
        ctx.fillRect(-rp * 0.75, -rp, rp * 1.5, rp * 2);
        ctx.fillStyle = "#5F7FA0"; ctx.fillRect(-rp * 0.75, -rp, rp * 1.5, rp * 0.45);
        ctx.strokeStyle = "#8796A5"; ctx.lineWidth = 0.5; ctx.beginPath();
        for (var lp = 0; lp < 3; lp++) { ctx.moveTo(-rp * 0.45, -rp * 0.1 + lp * rp * 0.4); ctx.lineTo(rp * 0.45, -rp * 0.1 + lp * rp * 0.4); }
        ctx.stroke();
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


  // fundo do topo do calendário do mês: os mesmos efeitos leves do tema do mês
  // (neve, confete, fogos, bandeirinhas...) numa faixa pequena atrás do título.
  // Para sozinho quando o quadro fecha ou troca de mês.
  // varal de ponta a ponta no alto do topo do calendário: bandeirinhas (junho) ou pisca-pisca (dezembro)
  function desenharVaral(tipo, t) {
    var vaos = Math.max(2, Math.round(W / 150)), lw = W / vaos, y0 = 2, sag = 7, cs = tipo === "pisca" ? C.natal : C.junina;
    ctx.globalAlpha = 0.9; ctx.lineWidth = 0.9; ctx.strokeStyle = tipo === "pisca" ? "#3D6B4A" : "#C9B79C";
    ctx.beginPath();
    for (var v = 0; v < vaos; v++) { ctx.moveTo(v * lw, y0); ctx.quadraticCurveTo(v * lw + lw / 2, y0 + sag * 2, (v + 1) * lw, y0); }
    ctx.stroke();
    var n = Math.max(5, Math.round(lw / 17));
    for (var v2 = 0; v2 < vaos; v2++) for (var k = 1; k < n; k++) {
      var u = k / n, x = v2 * lw + lw * u, y = y0 + 4 * sag * u * (1 - u), i = v2 * n + k, c = cs[i % cs.length];
      ctx.save(); ctx.translate(x, y);
      if (tipo === "pisca") {
        var aceso = (Math.floor(t * 1.6) + i) % 3 !== 0;
        ctx.globalAlpha = 0.9; ctx.fillStyle = "#3D6B4A"; ctx.fillRect(-1, 0, 2, 2);
        if (aceso) { ctx.globalAlpha = 0.3; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 4.5, 5, 0, 6.29); ctx.fill(); }
        ctx.globalAlpha = aceso ? 0.95 : 0.35; ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 4.4, 1.9, 2.8, 0, 0, 6.29); ctx.fill();
        if (aceso) { ctx.globalAlpha = 0.7; ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-0.6, 3.6, 0.6, 0, 6.29); ctx.fill(); }
      } else {
        ctx.rotate(Math.sin(t * 1.5 + i * 0.7) * 0.12);
        ctx.globalAlpha = 0.85; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-3.2, 0); ctx.lineTo(3.2, 0); ctx.lineTo(3.2, 8); ctx.lineTo(0, 5.6); ctx.lineTo(-3.2, 8); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 0.45; ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-1.3, 2.2, 0.55, 0, 6.29); ctx.arc(1.3, 4, 0.55, 0, 6.29); ctx.fill();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function fundoAnimado(alvo, mi, ano) {
    var t = (ano != null && !temFeriado(ano, mi)) ? SEM_FERIADO : MESES[mi];
    if (!alvo || !t || !alvo.getContext) return;
    var m = { ctx: alvo.getContext("2d"), W: 0, H: 0, parts: [], ultimo: 0, livres: [], fora: [], lado: 0, quadros: 0 };
    var calmo = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // texto do título e do resumo: as figuras não podem ficar em cima dele
    function caixasTexto() {
      var base = alvo.getBoundingClientRect(), cab = alvo.parentElement, cx = [];
      if (!cab) return cx;
      [cab.querySelector(".calf-topo h3"), cab.querySelector(".calf-resumo")].forEach(function (el) {
        if (!el || !el.firstChild) return;
        var rg = document.createRange(); rg.selectNodeContents(el);
        var r = rg.getBoundingClientRect();
        if (r.width) cx.push({ x1: r.left - base.left, x2: r.right - base.left, y1: r.top - base.top, y2: r.bottom - base.top });
      });
      m.bot = [cab.querySelector("#calfAnt"), cab.querySelector("#calfProx")].map(function (el) {
        if (!el) return null; var r = el.getBoundingClientRect(); return { x1: r.left - base.left, x2: r.right - base.left };
      });
      return cx;
    }
    // figuras nascem nas laterais do título, alternando os lados, e ficam na sua coluna
    function posicao(p, espalhar) {
      if (MIUDAS[p.tipo]) {   // partícula miúda: sorteia de novo se nascer em cima do texto
        for (var tent = 0; tent < 8 && emCima(p, 0); tent++) { p.x = rnd(0, m.W); if (espalhar || CICLO[p.tipo]) p.y = rnd(0, m.H); }
        return;
      }
      var tit = m.fora[0], esq = tit ? Math.max(0, tit.x1) : m.W * 0.3, dir = tit ? Math.min(m.W, tit.x2) : m.W * 0.7;
      m.lado = 1 - m.lado;
      var bE = m.bot && m.bot[0], bD = m.bot && m.bot[1];
      var a = m.lado ? (bE ? bE.x2 + 2 : 4) : dir + 6, b = m.lado ? esq - 6 : (bD ? bD.x1 - 2 : m.W - 4);
      if (b - a < 12) { a = m.lado ? 2 : m.W - 22; b = a + 20; }
      // figura grande num vão estreito (celular): diminui até caber entre o botão e o título
      if (p.r0) p.r = p.r0;   // tamanho original: diminui de novo a partir dele, nunca em cima do já diminuído
      var meia = tamanho(p) * 0.58, vao = (b - a) / 2;
      if (meia > vao && vao > 4) { p.r *= Math.max(0.55, vao / meia); meia = tamanho(p) * 0.58; }
      p.x = b - a > meia * 2 ? rnd(a + meia, b - meia) : (a + b) / 2; p.vx = 0;
      // cada lado tem três faixas de altura: uma figura por faixa, para não se encostarem
      var fg = FIG[p.tipo], parada = (fg && fg.anda) || p.tipo === "coelho" || p.tipo === "cavaleiro";
      if (espalhar || parada) { var k = m.cont[m.lado]++ % 3; p.y = m.H * (0.12 + k * 0.3 + rnd(0, 0.16)); }
      if (parada) p.y = Math.max(p.y, tamanho(p) * (p.tipo === "coelho" ? 2.05 : 0.5) + 2);   // inteira dentro do topo (o coelho pula)
      if (parada && t.varal) p.y = Math.max(p.y, 20 + tamanho(p) * 0.55);   // abaixo das bandeirinhas
      if (parada) { p.vx = 0; p.vy = 0; p.fixa = true; }
    }
    // o texto mudou de lugar (o quadro termina de abrir): as figuras paradas escolhem o lugar de novo
    function remedir() {
      var antes = JSON.stringify(m.fora); m.fora = caixasTexto();
      if (JSON.stringify(m.fora) !== antes) arrumar();
    }
    function arrumar() {
      m.lado = 0; m.cont = [0, 0];
      com(function () { m.parts.forEach(function (p) { if (!MIUDAS[p.tipo] && p.vx === 0 && p.vy === 0) posicao(p, false); }); });
    }
    function com(fn) { var s0 = ctx, s1 = W, s2 = H, s3 = posFig; ctx = m.ctx; W = m.W; H = m.H; posFig = posicao; try { fn(); } finally { ctx = s0; W = s1; H = s2; posFig = s3; } }
    function tamanho(p) { var fg = FIG[p.tipo]; return fg ? fg.tam(p) : p.r * (p.tipo === "cavaleiro" ? 2.2 : 1.6); }
    function emCima(p, ate) {
      // folga em volta do texto: maior para as partículas miúdas, que podem nascer em qualquer lugar
      var t2 = tamanho(p) * (MIUDAS[p.tipo] ? 0.7 : 0.55), fx = MIUDAS[p.tipo] ? 10 : 5, fy = MIUDAS[p.tipo] ? 10 : 4;
      for (var i = 0; i < m.fora.length; i++) { var c = m.fora[i]; if (p.x + t2 > c.x1 - fx && p.x - t2 < c.x2 + fx && p.y + t2 > c.y1 - fy && p.y - t2 < c.y2 + fy) return true; }
      // nem em cima de outra figura já desenhada (as paradas vêm primeiro e têm a vez)
      if (MIUDAS[p.tipo]) return false;
      for (var j = 0; j < ate; j++) {
        var o = m.parts[j];
        if (MIUDAS[o.tipo] || !(o.vis > 0.3)) continue;
        var lim = (t2 + tamanho(o) * 0.7) * 0.8;
        if (Math.abs(o.x - p.x) < lim && Math.abs(o.y - p.y) < lim) return true;
      }
      return false;
    }
    function medir() {
      var r = alvo.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      m.W = Math.max(1, r.width); m.H = Math.max(1, r.height);
      alvo.width = Math.round(m.W * d); alvo.height = Math.round(m.H * d);
      m.ctx.setTransform(d, 0, 0, d, 0, 0);
      var base = Math.min(36, Math.max(10, (m.W * m.H) / 2600));
      m.parts = []; m.fora = caixasTexto(); m.lado = 0; m.cont = [0, 0];
      com(function () {
        t.part.forEach(function (def) {
          var n = quantas(def[0], Math.max(1, Math.round(base * def[2])));
          for (var i = 0; i < n; i++) {
            var p = nova(def[0], def[1], true); p.cores = def[1]; if (p.tipo === "fogo") p.r *= 0.7; else p.r *= 1.2;
            if (!MIUDAS[def[0]]) { p.forma = i; p.vis = 1; p.r0 = p.r; }
            if (def[0] === "balao" || def[0] === "borboleta") p.cor = def[1][i % def[1].length];
            m.parts.push(p);
          }
          m.parts.sort(function (x, y) { return (y.vy === 0 && !MIUDAS[y.tipo] ? 1 : 0) - (x.vy === 0 && !MIUDAS[x.tipo] ? 1 : 0); });
        });
      });
      arrumar();   // com o tamanho final, cada figura parada acha o seu lugar
    }
    function pinta(seg, dt) {
      com(function () {
        ctx.clearRect(0, 0, W, H);
        if (t.varal) desenharVaral(t.varal, seg);
        // primeiro as miúdas, depois as figuras: a neve passa por trás da árvore, não por cima
        for (var k = 0; k < m.parts.length * 2; k++) {
          var i = k % m.parts.length, p = m.parts[i];
          if (!MIUDAS[p.tipo] !== (k >= m.parts.length)) continue;
          // nada fica por trás do título nem do resumo: o que passa por eles some de leve e volta depois
          p.vis = Math.max(0, Math.min(1, (p.vis == null ? 1 : p.vis) + (emCima(p, i) ? -8 : 2.5) * (dt || 1)));
          var id = p.id, a0 = p.a, forma = p.forma; p.a = a0 * p.vis;
          desenharPart(p, dt, seg);
          if (p.id === id) p.a = a0; else { p.vis = 0; p.forma = forma; }
        }
        ctx.globalAlpha = 1;
      });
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
      else if (++m.quadros % 15 === 0) remedir();   // o quadro abre com animação: confere o texto de novo
      pinta(ms / 1000, dt);
    }
    requestAnimationFrame(passo);
  }

  // ---------- efeitos dentro das caixinhas da linha dos meses (painel) ----------
  // cada caixinha tem os efeitos miúdos do seu mês (neve em dezembro, fogos em janeiro, confete
  // em fevereiro...) caindo de leve por trás do texto, numa só tela por cima da linha toda.
  // Só o mês atual tem esses efeitos; os outros meses ficam sem animação. Para quando a linha é redesenhada.
  function caixasMeses(lista, ano) {
    if (!lista) return;
    var velha = lista.querySelector(".festa-caixas"); if (velha) velha.remove();
    var tela = document.createElement("canvas");
    tela.className = "festa-caixas"; tela.setAttribute("aria-hidden", "true");
    lista.insertBefore(tela, lista.firstChild);
    var g = tela.getContext("2d"), c = { bx: [], W: -1, d: 1, ultimo: 0 };
    var calmo = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    function naCaixa(b, fn) { var s0 = ctx, s1 = W, s2 = H; ctx = g; W = b.vw; H = b.vh; try { fn(); } finally { ctx = s0; W = s1; H = s2; } }
    function medirC() {
      var base = lista.getBoundingClientRect(), d = c.d = Math.min(2, window.devicePixelRatio || 1);
      c.W = base.width;
      tela.width = Math.max(1, Math.round(base.width * d)); tela.height = Math.max(1, Math.round(base.height * d));
      c.bx = Array.prototype.map.call(lista.querySelectorAll(".la-mes"), function (bt, i) {
        var r = bt.getBoundingClientRect(), k = r.width < 70 ? 0.55 : 0.72;   // escala: efeitos miudinhos
        var t = (ano != null && !temFeriado(ano, i)) ? SEM_FERIADO : MESES[i], atual = bt.classList.contains("atual");
        var b = { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height, k: k, vw: r.width / k, vh: r.height / k, parts: [], alfa: atual ? 1 : 0.6 };
        // onde está o texto (nome do mês e valor): ali as partículas quase somem
        b.txt = [];
        [bt.querySelector(".la-rot"), bt.querySelector(".la-val")].forEach(function (el) {
          if (!el) return;
          var rg = document.createRange(); rg.selectNodeContents(el);   // só onde há letras, não a faixa toda
          Array.prototype.forEach.call(rg.getClientRects(), function (q) { if (q.width > 0 && q.height > 0) b.txt.push({ x: q.left - base.left, y: q.top - base.top, w: q.width, h: q.height }); });
        });
        if (!atual) return b;   // só o mês atual tem animação; os outros ficam sem
        naCaixa(b, function () {
          t.part.forEach(function (def) {
            if (!MIUDAS[def[0]] || def[0] === "serpentina") return;
            var n = Math.max(1, Math.round(def[2] * (atual ? 18 : 10)));
            for (var j = 0; j < n; j++) { var p = nova(def[0], def[1], true); p.cores = def[1]; if (p.tipo === "fogo") p.r *= 0.55; else if (p.tipo === "neve") p.r = Math.max(p.r, 3.2) * 1.2; b.parts.push(p); }
          });
        });
        return b;
      });
    }
    function pintaC(seg, dt) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, tela.width, tela.height);
      var d = c.d;
      c.bx.forEach(function (b) {
        g.save();
        g.setTransform(d, 0, 0, d, 0, 0); g.beginPath(); g.rect(b.x, b.y, b.w, b.h); g.clip();
        g.setTransform(d * b.k, 0, 0, d * b.k, b.x * d, b.y * d);
        naCaixa(b, function () { for (var i = 0; i < b.parts.length; i++) desenharPart(b.parts[i], dt, seg); });
        // suave: a caixinha inteira fica transparente, e quase some por trás do texto
        g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1;
        g.globalCompositeOperation = "destination-in"; g.fillStyle = "rgba(0,0,0," + b.alfa + ")"; g.fillRect(b.x, b.y, b.w, b.h);
        g.globalCompositeOperation = "destination-out"; g.fillStyle = "rgba(0,0,0,0.6)";
        b.txt.forEach(function (q) { g.fillRect(q.x - 1, q.y, q.w + 2, q.h); });
        g.restore();
      });
    }
    medirC();
    if (calmo) { pintaC(0, 0); return; }
    function passoC(ms) {
      if (!tela.isConnected) return;   // a linha dos meses foi redesenhada: esta tela para
      requestAnimationFrame(passoC);
      if (document.hidden || ms - c.ultimo < 33) return;
      var dt = c.ultimo ? Math.min(0.1, (ms - c.ultimo) / 1000) : 0;
      c.ultimo = ms;
      var w = lista.getBoundingClientRect().width;
      if (!w) return;   // fora do painel
      if (Math.abs(w - c.W) > 1) medirC();
      pintaC(ms / 1000, dt);
    }
    requestAnimationFrame(passoC);
  }

  window.Festa = { caixasMeses: caixasMeses, enfeiteHtml: enfeiteHtml, fundoAnimado: fundoAnimado, iconeFeriado: iconeFeriado, meses: MESES.map(function (m) { return m.titulo; }), temas: Object.keys(TEMAS) };
})();