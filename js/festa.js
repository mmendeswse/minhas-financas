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
    { tema: "anonovo", titulo: "Ano Novo", part: [["fogo", ["#FF4D5E", "#FFD45C", "#2EE59D", "#38B6FF", "#A66BFF", "#FF8AC0", "#FF8A3D", "#FFFFFF"], 0.5], ["brilho", C.ouro, 0.35]], enf: "fogos", enfCores: C.ouro },
    { tema: "carnaval", titulo: "Carnaval", part: [["mascara", ["#FFD45C"], 0.05], ["confete", C.carnaval, 1], ["serpentina", C.carnaval, 0.2]], enf: "confete", enfCores: C.carnaval },
    { tema: "outono", titulo: "Outono", part: [["folha", C.outono, 0.6]], enf: "folhas", enfCores: C.outono },
    { tema: "pascoa", titulo: "Páscoa", part: [["ovopascoa", ["#A66BFF"], 0.05], ["coelhoovos", ["#F4EEE6"], 0.05], ["cestapascoa", ["#C08A4E"], 0.05], ["borboleta", ["#FFB3C7", "#9CC8FF", "#FFE59A", "#B8F2D0"], 0.2], ["petala", C.pastel, 0.4], ["estrelap", ["#FFE59A", "#FFB3C7", "#B9D8FF", "#FFFFFF"], 0.3], ["ovo", C.pastel, 0.18]], enf: "ovos", enfCores: C.pastel },
    { tema: "trabalho", titulo: "Dia do Trabalho", part: [["trabalhadores", ["#FFC233"], 0.05], ["carteira", ["#1F4FA8"], 0.05], ["brilho", ["#FFD45C", "#FFFFFF"], 0.35]], enf: "engrenagens", enfCores: C.trabalho },
    { tema: "junina", titulo: "Festa Junina", part: [["fogueira", ["#FF8A3D"], 0.05], ["barraca", ["#E0283C"], 0.05], ["paudesebo", ["#C9965F"], 0.05], ["faisca", C.fogueira, 0.4], ["brilho", C.ouro, 0.3]], enf: "bandeirinhas", enfCores: C.junina },
    { tema: "novejulho", titulo: "9 de Julho", part: [["bandeirasp", ["#FFFFFF"], 0.05], ["capacete32", ["#6E7A5C"], 0.05], ["anel", ["#FFD45C", "#F2C14E", "#FFE7A3"], 0.3], ["fogo", ["#FFFFFF", "#E0283C", "#C9CED3"], 0.18], ["brilho", ["#FFFFFF", "#FFD45C"], 0.35]], enf: "sp", enfCores: C.sp },
    { tema: "agosto", titulo: "Ventos de agosto", part: [["pipa", C.pipa, 0.22]], enf: "pipas", enfCores: C.pipa },
    { tema: "independencia", titulo: "Independência do Brasil", part: [["dompedro", ["#C9C2B8"], 0.05], ["guarda", ["#24406E"], 0.05], ["fogo", ["#00B347", "#FFDF00", "#2F6BFF"], 0.2], ["confete", C.brasil, 0.25], ["brilho", ["#FFFFFF", "#FFDF00"], 0.3]], enf: "brasil", enfCores: C.brasil },
    { tema: "aparecida", titulo: "Nossa Senhora Aparecida", part: [["aparecida", ["#1F3A93"], 0.05], ["canoa", ["#7A4E2A"], 0.05], ["carimbo", ["#C0392B"], 0.05], ["petala", ["#FF5C7A", "#FFB3C7", "#FFFFFF"], 0.35], ["brilho", C.ouro, 0.35]], enf: "aparecida", enfCores: C.ouro },
    { tema: "republica", titulo: "Proclamação da República", part: [["deodoro", ["#8B5A2B"], 0.05], ["bandeirabr", ["#FFFFFF"], 0.05], ["cadente", ["#FFFFFF"], 0.2], ["brilho", ["#FFFFFF", "#FFE7A3", "#9CC8FF"], 0.5], ["fogo", ["#00B347", "#FFDF00", "#FFFFFF"], 0.12]], enf: "estrelas", enfCores: C.ceu },
    { tema: "natal", titulo: "Natal", part: [["arvore", ["#1E7A46"], 0.03], ["papainoel", ["#E0283C"], 0.03], ["neve", ["#FFFFFF"], 1]], enf: "luzes", enfCores: C.natal }
  ];
  // mês sem feriado: mês de trabalho do começo ao fim — a folhinha com os dias úteis passando um a um
  // (nenhum em vermelho, e a lupa não acha feriado) e a xícara de café fumegando da rotina de trabalho
  var SEM_FERIADO = { tema: "semferiado", titulo: "Sem feriado", part: [["folhinha", ["#F4F6F8"], 0.05], ["cafe", ["#E0A848"], 0.05]] };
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
  // junho (bandeirinhas) e dezembro (pisca-pisca) repetem um varal pela largura toda, menos o canto do número do mês;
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
      // ovo de Páscoa pintado: cor de base, faixa em zigue-zague, bolinhas e reflexo; balança de leve
      function ovoPintado(x, y, e, c1, c2, ini) {
        var z = "";
        for (var k = 0; k <= 6; k++) z += (k ? "L" : "M") + f(-1.45 + k * 0.483) + " " + (k % 2 ? -0.8 : -0.1);
        return gira('<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')">' +
          '<path d="M0 -2.7 C2.05 -2.7 2.1 2.3 0 2.3 C-2.1 2.3 -2.05 -2.7 0 -2.7Z" fill="' + c1 + '"/>' +
          '<path d="' + z + '" stroke="' + c2 + '" stroke-width=".55" fill="none" stroke-linejoin="round"/>' +
          '<rect x="-1.5" y=".45" width="3" height=".5" rx=".2" fill="' + c2 + '" opacity=".85"/>' +
          '<circle cx="-.75" cy="1.55" r=".26" fill="#fff"/><circle cx=".2" cy="1.65" r=".26" fill="#fff"/><circle cx="1.05" cy="1.5" r=".22" fill="#fff"/>' +
          '<ellipse cx="-.75" cy="-1.55" rx=".32" ry=".6" fill="#fff" opacity=".55" transform="rotate(-20 -.75 -1.55)"/></g>', x, y + 2.2 * e, 8, 1.8, ini);
      }
      // gramado em duas camadas, com florzinhas
      var g1 = "", g2 = "";
      for (var x = 0; x <= 26; x += 0.9) { g1 += (x ? "L" : "M") + f(x) + " " + ((x / 0.9) % 2 < 1 ? 9 : 7.9); g2 += (x ? "L" : "M") + f(x + 0.45) + " " + ((x / 0.9) % 2 < 1 ? 9 : 8.3); }
      var flor = function (x, y, c) { return '<g>' + [0, 1, 2, 3, 4].map(function (i) { var an = i * 1.2566; return '<circle cx="' + f(x + Math.cos(an) * 0.42) + '" cy="' + f(y + Math.sin(an) * 0.42) + '" r=".3" fill="' + c + '"/>'; }).join("") + '<circle cx="' + x + '" cy="' + y + '" r=".22" fill="#FFB020"/></g>'; };
      // borboleta batendo as asas (asas encolhem e abrem)
      var asa = function (cx, cy, rx, ry, c, lado) {
        return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '">' +
          (VIVO ? '<animate attributeName="rx" values="' + rx + ';' + f(rx * 0.25) + ';' + rx + '" dur=".5s" repeatCount="indefinite"/><animate attributeName="cx" values="' + cx + ';' + f(cx - lado * rx * 0.75) + ';' + cx + '" dur=".5s" repeatCount="indefinite"/>' : "") + '</ellipse>';
      };
      var borboleta = flutua('<g>' + asa(20.1, 1.6, 0.85, 0.7, "#FFB3C7", -1) + asa(21.9, 1.6, 0.85, 0.7, "#FFB3C7", 1) + asa(20.3, 2.5, 0.6, 0.5, "#FFD6E2", -1) + asa(21.7, 2.5, 0.6, 0.5, "#FFD6E2", 1) +
        '<rect x="20.85" y="1" width=".3" height="2.1" rx=".15" fill="#5A3A4A"/></g>', 0.8, 2.2, 0);
      // o coelhinho sentado segurando um ovinho; pisca, mexe as orelhas (uma de cada vez) e dá pulinhos
      var pelo = "#FBF8F3", rosa = "#FFB3C7";
      var orelha = function (cx, ang, ini) {
        return gira('<g transform="rotate(' + ang + ' ' + cx + ' 4)"><ellipse cx="' + cx + '" cy="2.3" rx=".78" ry="1.85" fill="' + pelo + '"/><ellipse cx="' + cx + '" cy="2.5" rx=".36" ry="1.25" fill="' + rosa + '"/></g>', cx, 4, 7, 2.6, ini);
      };
      var olho = function (x) {
        return '<ellipse cx="' + x + '" cy="5.2" rx=".33" ry=".42" fill="#3A2A33">' + (VIVO ? '<animate attributeName="ry" values=".42;.42;.06;.42" keyTimes="0;.9;.95;1" dur="3.4s" repeatCount="indefinite"/>' : "") + '</ellipse>' +
          '<circle cx="' + f(x + 0.11) + '" cy="5.05" r=".12" fill="#fff"/>';
      };
      var coelho = flutua(
        orelha(12.1, -12, 0) + orelha(13.9, 12, 1.3) +
        '<ellipse cx="13" cy="7.75" rx="2.35" ry="1.3" fill="' + pelo + '"/>' +
        '<ellipse cx="11.85" cy="8.75" rx=".8" ry=".36" fill="' + pelo + '"/><ellipse cx="14.15" cy="8.75" rx=".8" ry=".36" fill="' + pelo + '"/>' +
        '<circle cx="13" cy="5.4" r="2.1" fill="' + pelo + '"/>' +
        '<circle cx="11.7" cy="6.05" r=".42" fill="' + rosa + '" opacity=".75"/><circle cx="14.3" cy="6.05" r=".42" fill="' + rosa + '" opacity=".75"/>' +
        olho(12.25) + olho(13.75) +
        '<ellipse cx="13" cy="5.85" rx=".28" ry=".2" fill="#FF8AC0"/><path d="M12.6 6.2 q.2 .32 .4 0 q.2 .32 .4 0" stroke="#B07A86" stroke-width=".16" fill="none" stroke-linecap="round"/>' +
        // o ovinho amarelo nas patinhas
        '<g transform="translate(13 7.55) scale(.42)"><path d="M0 -2.7 C2.05 -2.7 2.1 2.3 0 2.3 C-2.1 2.3 -2.05 -2.7 0 -2.7Z" fill="#FFD45C"/><rect x="-1.55" y="-.45" width="3.1" height=".7" rx=".3" fill="#FF8AC0"/></g>' +
        '<circle cx="12.15" cy="7.5" r=".42" fill="' + pelo + '"/><circle cx="13.85" cy="7.5" r=".42" fill="' + pelo + '"/>',
        0.55, 1.6, 0);
      return '<path d="' + g1 + '" stroke="#4FAF63" stroke-width=".55" fill="none" opacity=".85"/>' +
        '<path d="' + g2 + '" stroke="#7BD88F" stroke-width=".45" fill="none" opacity=".7"/>' +
        flor(1.4, 8, "#FFFFFF") + flor(10, 8.4, "#FFE59A") + flor(16.6, 8.3, "#FFFFFF") + flor(25, 8.1, "#D9C2FF") +
        borboleta +
        pisca(estrelaSvg(2.6, 2.2, 0.7, "#FFE59A"), 1.6, 0, 0.1) + pisca(estrelaSvg(24.4, 3.2, 0.6, "#FFFFFF"), 1.6, 0.8, 0.1) +
        ovoPintado(4.9, 6.2, 0.95, "#FF8AC0", "#FFFFFF", 0) + ovoPintado(8.1, 7.1, 0.68, "#9CC8FF", "#FFE59A", 0.5) +
        ovoPintado(17.9, 7.1, 0.7, "#FFD45C", "#FF8AC0", 0.9) + ovoPintado(21.2, 6.3, 0.92, "#8FE3B5", "#A66BFF", 1.3) + ovoPintado(24.2, 7.3, 0.6, "#D9C2FF", "#FFFFFF", 0.3) +
        coelho;
    },
    trabalho: function () { return roda(10.5, 4.6, 3.7, 6, "#FFA726", 1, 8) + roda(16.1, 3.2, 2.3, 5, "#9AA8B4", -1, 5) + roda(4.6, 6.2, 1.7, 4, "#FFD45C", -1, 4) + flutua('<path d="M19.6 7.4 Q19.6 3 22.6 3 Q25.6 3 25.6 7.4Z" fill="#FFC233"/><rect x="18.8" y="7.1" width="7.6" height="1.1" rx=".4" fill="#FFC233"/><rect x="22.2" y="2.6" width=".8" height="4.6" rx=".3" fill="#FFE08A"/>', 0.5, 2, 0); },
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
  // recesso forense: o tribunal de portas fechadas, descansando, com "z z z" subindo
  function recessoSvg() {
    var zs = "";
    [[11.2, 3.4, 2.2, 0], [12.4, 1.6, 2.7, 0.7], [13.6, -0.4, 3.2, 1.4]].forEach(function (z) {
      var mov = VIVO ? '<animateTransform attributeName="transform" type="translate" values="0 .6;.4 -.5"' + rep(2.1, z[3]) + '/>' : "";
      var luz = PISCA ? '<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.7;1"' + rep(2.1, z[3]) + '/>' : "";
      zs += '<g>' + mov + '<text x="' + z[0] + '" y="' + z[1] + '" font-size="' + z[2] + '" font-weight="800" font-family="sans-serif" fill="#9CC8FF">z' + luz + '</text></g>';
    });
    // o tribunal: frontão, colunas e degraus, com a porta fechada
    return '<path d="M.6 3.2 L5.6 .6 L10.6 3.2 Z" fill="#E8DCC0"/><circle cx="5.6" cy="2.2" r=".55" fill="#C9A227"/>' +
      '<rect x=".9" y="3.2" width="9.4" height=".8" fill="#D4C7A6"/>' +
      '<rect x="1.5" y="4" width="1" height="4" fill="#F1EADB"/><rect x="3.5" y="4" width="1" height="4" fill="#F1EADB"/><rect x="6.7" y="4" width="1" height="4" fill="#F1EADB"/><rect x="8.7" y="4" width="1" height="4" fill="#F1EADB"/>' +
      '<rect x="4.7" y="4.9" width="1.8" height="3.1" rx=".3" fill="#6B4A2E"/><path d="M5.6 4.9 V8" stroke="#3F2A1A" stroke-width=".2"/>' +
      '<rect x=".9" y="8" width="9.4" height=".7" fill="#C9BFA8"/><rect x=".3" y="8.7" width="10.6" height=".8" fill="#B5AA90"/>' + zs;
  }

  // svg pequeno e animado do feriado (vazio se o nome não for conhecido);
  // com "reduzir movimento" ligado só pisca, sem se mexer
  function iconeFeriado(nome, tipo) {
    if (tipo === "recesso") { PISCA = true; VIVO = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); return '<svg class="fer-icone" width="26" height="20" viewBox="0 -2.6 16 12.4" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + recessoSvg() + '</svg>'; }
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
    var n = cores.length, passo = 10, v = "", fio = "", VIVAS = ["#FF2E4D", "#FFE14D", "#2BFF9A", "#3DC8FF", "#FF5CC8"];
    for (var k = 0; k < 30; k++) {
      var x = k * passo + passo / 2, c = cores[k % n], cv = VIVAS[k % VIVAS.length];
      v += t.enf === "luzes"   // pisca-pisca vivo: cor forte, brilho em volta e reflexo
        ? '<rect x="' + (x - 0.9) + '" y="1.6" width="1.8" height="1.4" fill="#9AA8B4"/>' + pisca('<circle cx="' + x + '" cy="5.2" r="3.6" fill="' + cv + '" opacity=".3"/><ellipse cx="' + x + '" cy="5.2" rx="2" ry="2.6" fill="' + cv + '"/><ellipse cx="' + (x - 0.6) + '" cy="4.3" rx=".5" ry=".8" fill="#fff" opacity=".7"/>', 1.6, (k % 3) * 0.5, 0.3)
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
  // uma vez só, para não repetir o mesmo desenho
  var MIUDAS = { estrelap: 1, ovo: 1, neve: 1, confete: 1, serpentina: 1, petala: 1, brilho: 1, bandeira: 1, junina: 1, fogo: 1, faisca: 1, folha: 1, borboleta: 1, solda: 1, cadente: 1, nuvem: 1, passaro: 1, anel: 1 };
  // figuras que vêm em desenhos (ou cores) diferentes: duas máscaras, três balões
  var VARIAS = { mascara: 2, balao: 3, barraca: 2 };
  var CICLO = { estrelap: 1, brilho: 1, fogo: 1, solda: 1, cadente: 1 };   // nascem, fazem o efeito e somem
  function quantas(tipo, n) { return MIUDAS[tipo] ? n : (VARIAS[tipo] || 1); }
  var posFig = null, seqPart = 0;   // posFig: onde nasce cada figura (no topo do calendário, fora do título)
  function nova(tipo, cores, espalhar) {
    var p = { id: ++seqPart, tipo: tipo, cor: pega(cores), x: rnd(0, W), y: espalhar ? rnd(-20, H) : rnd(-40, -10), fase: rnd(0, 6.28), rot: rnd(0, 6.28) };
    if (tipo === "neve") { p.r = Math.random() < 0.3 ? rnd(1.8, 2.8) : rnd(3, 6.2); p.vy = rnd(10, 16) + p.r * 1.6; p.vx = rnd(-4, 4); p.vr = rnd(-0.7, 0.7); p.a = rnd(0.45, 0.85); p.forma = (Math.random() * 3) | 0; }
    else if (tipo === "confete") { p.r = rnd(2.8, 4.8); p.vy = rnd(22, 42); p.vx = rnd(-8, 8); p.vr = rnd(-2, 2); p.a = rnd(0.5, 0.8); p.forma = (Math.random() * 3) | 0; }
    else if (tipo === "serpentina") { p.r = rnd(12, 20); p.vy = rnd(18, 28); p.vx = rnd(-5, 5); p.vr = rnd(-1, 1); p.a = 0.7; }
    else if (tipo === "petala") { p.r = rnd(3, 5); p.vy = rnd(16, 28); p.vx = rnd(-10, 10); p.vr = rnd(-1.2, 1.2); p.a = rnd(0.45, 0.75); }
    else if (tipo === "estrelap") { p.r = rnd(2.6, 4.4); p.vy = rnd(2, 6); p.vx = rnd(-2, 2); p.a = 0; p.vida = rnd(0, 1); p.vel = rnd(0.12, 0.25); p.giro = rnd(-1, 1); if (!espalhar) p.y = rnd(0, H); }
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
    else if (tipo === "nuvem") { p.r = rnd(8, 14); p.vx = rnd(4, 9); p.vy = 0; p.a = rnd(0.5, 0.75); p.x = espalhar ? rnd(0, W) : -30; p.y = rnd(H * 0.05, H * 0.75); }
    else if (tipo === "passaro") { p.r = rnd(4.5, 6.5); p.vx = rnd(16, 26); p.vy = rnd(-2, 2); p.a = rnd(0.5, 0.8); p.x = espalhar ? rnd(0, W) : -20; p.y = rnd(H * 0.1, H * 0.7); }
    else if (tipo === "anel") { p.r = rnd(2.6, 3.8); p.vy = rnd(12, 22); p.vx = rnd(-4, 4); p.vr = rnd(-0.8, 0.8); p.a = rnd(0.6, 0.9); }
    else if (tipo === "faisca") { p.r = rnd(1, 2); p.vy = -rnd(16, 30); p.vx = rnd(-4, 4); p.a = rnd(0.4, 0.8); p.y = espalhar ? rnd(H * 0.4, H + 20) : H + rnd(5, 30); }
    else if (tipo === "coelho") { p.r = rnd(7.5, 9); p.vx = rnd(20, 30); p.vy = 0; p.a = rnd(0.55, 0.75); p.x = espalhar ? rnd(0, W) : -30; p.y = rnd(H * 0.55, H * 0.92); }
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
    ctx.fillStyle = "#C9CED3"; ctx.fillRect(-w / 2 - 1.4, -h / 2 - 1, 1.2, h * 1.3);   // mastro (curto: não encosta embaixo do quadro)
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
    // Natal: árvore toda decorada, com pisca-pisca acendendo em sequência e a estrela brilhando
    arvore: { r: [21, 23], a: [0.85, 0.95], anda: [0, 0], gira: false, u: [-33, -38, 33, 42], tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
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
      // neve no pé da árvore e os presentes embrulhados
      ctx.fillStyle = "#EEF4FA"; ctx.beginPath(); ctx.ellipse(0, r * 1.15, r * 0.95, r * 0.09, 0, 0, 6.29); ctx.fill();
      [[-0.55, "#FF4D5E", "#FFD45C", 0.3], [0.5, "#38B6FF", "#FFFFFF", 0.26], [-0.08, "#2EE59D", "#FF4D5E", 0.2]].forEach(function (pr) {
        var w = r * pr[3], x = r * pr[0], y = r * 1.15 - w;
        ctx.fillStyle = pr[1]; ctx.fillRect(x - w / 2, y, w, w);
        ctx.fillStyle = pr[2]; ctx.fillRect(x - w * 0.08, y, w * 0.16, w); ctx.fillRect(x - w / 2, y + w * 0.38, w, w * 0.16);
        ctx.beginPath(); ctx.ellipse(x - w * 0.16, y, w * 0.16, w * 0.09, 0.5, 0, 6.29); ctx.ellipse(x + w * 0.16, y, w * 0.16, w * 0.09, -0.5, 0, 6.29); ctx.fill();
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
    // Festa junina: fogueira com chamas dançando, lenha cruzada e brasas subindo
    fogueira: { r: [17, 19], a: [0.85, 0.95], anda: [0, 0], gira: false, u: [-29, -37, 29, 32], tam: function (p) { return p.r * 1.7; }, d: function (p, t) {
      var r = p.r, pul = 0.5 + 0.5 * Math.sin(t * 7 + p.fase) * Math.sin(t * 3.1);
      var g = ctx.createRadialGradient(0, r * 0.35, 0, 0, r * 0.35, r * 1.05); g.addColorStop(0, "rgba(255,150,40," + (0.38 + 0.12 * pul) + ")"); g.addColorStop(1, "rgba(255,150,40,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, r * 0.35, r * 1.05, 0, 6.29); ctx.fill();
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
    // Páscoa: borboleta batendo as asas — asas de cima e de baixo em degradê, borda escura,
    // pintinhas e "olhos" nas asas, corpo em gomos e antenas com bolinha na ponta
    borboleta: { r: [4.5, 6.5], a: [0.75, 0.9], anda: [10, 18], gira: false, tam: function (p) { return p.r * 2.4; }, d: function (p, t) {
      var r = p.r, bate = 0.22 + 0.78 * Math.abs(Math.sin(t * 8 + p.fase));
      ctx.translate(0, Math.sin(t * 2.3 + p.fase) * r * 0.5); ctx.rotate(0.25 + Math.sin(t * 2.3 + p.fase + 1.2) * 0.2);
      ctx.save(); ctx.scale(bate, 1);
      for (var lado = -1; lado <= 1; lado += 2) {
        // asa de cima, maior
        var g1 = ctx.createRadialGradient(lado * r * 0.35, -r * 0.35, r * 0.1, lado * r * 0.6, -r * 0.55, r * 1.15);
        g1.addColorStop(0, "#FFFFFF"); g1.addColorStop(0.35, p.cor); g1.addColorStop(1, p.cor);
        ctx.beginPath(); ctx.moveTo(0, -r * 0.1); ctx.bezierCurveTo(lado * r * 0.35, -r * 1.45, lado * r * 1.6, -r * 1.2, lado * r * 1.2, -r * 0.1); ctx.quadraticCurveTo(lado * r * 0.6, r * 0.05, 0, -r * 0.1); ctx.closePath();
        ctx.fillStyle = g1; ctx.fill(); ctx.strokeStyle = "rgba(58,46,42,0.85)"; ctx.lineWidth = r * 0.12; ctx.stroke();
        // asa de baixo, menor e arredondada
        var g2 = ctx.createRadialGradient(lado * r * 0.3, r * 0.3, r * 0.05, lado * r * 0.45, r * 0.45, r * 0.8);
        g2.addColorStop(0, "#FFFFFF"); g2.addColorStop(0.4, p.cor); g2.addColorStop(1, p.cor);
        ctx.beginPath(); ctx.moveTo(0, r * 0.02); ctx.bezierCurveTo(lado * r * 1.05, r * 0.05, lado * r * 1.0, r * 1.0, lado * r * 0.3, r * 0.85); ctx.quadraticCurveTo(lado * r * 0.05, r * 0.6, 0, r * 0.02); ctx.closePath();
        ctx.fillStyle = g2; ctx.fill(); ctx.stroke();
        // olho na asa de cima e pintinhas brancas na borda
        ctx.fillStyle = "rgba(58,46,42,0.75)"; ctx.beginPath(); ctx.arc(lado * r * 0.75, -r * 0.6, r * 0.2, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(lado * r * 0.75, -r * 0.6, r * 0.09, 0, 6.29); ctx.fill();
        [[1.05, -0.95], [1.3, -0.55], [0.75, 0.62]].forEach(function (d) { ctx.beginPath(); ctx.arc(lado * r * d[0], r * d[1], r * 0.07, 0, 6.29); ctx.fill(); });
      }
      ctx.restore();
      // corpo em gomos e cabecinha
      ctx.fillStyle = "#3A2E2A";
      for (var g = 0; g < 4; g++) { ctx.beginPath(); ctx.ellipse(0, -r * 0.15 + g * r * 0.24, r * 0.13, r * 0.15, 0, 0, 6.29); ctx.fill(); }
      ctx.beginPath(); ctx.arc(0, -r * 0.42, r * 0.16, 0, 6.29); ctx.fill();
      // antenas curvas com bolinha
      ctx.strokeStyle = "#3A2E2A"; ctx.lineWidth = r * 0.07; ctx.lineCap = "round";
      [-1, 1].forEach(function (l) {
        ctx.beginPath(); ctx.moveTo(0, -r * 0.5); ctx.quadraticCurveTo(l * r * 0.1, -r * 0.95, l * r * 0.38, -r * 1.05); ctx.stroke();
        ctx.fillStyle = "#3A2E2A"; ctx.beginPath(); ctx.arc(l * r * 0.4, -r * 1.06, r * 0.09, 0, 6.29); ctx.fill();
      });
    } },
    // 9 de Julho: bandeira de São Paulo tremulando
    bandeirasp: { r: [17, 19], a: [0.8, 0.9], anda: [0, 0], gira: false, u: [-31, -23, 29, 31], tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      panoOndulado(p.r * 1.7, p.r * 1.15, t, p.fase, panoSP);
    } },
    // Independência: bandeira do Brasil tremulando
    bandeirabr: { r: [17, 19], a: [0.8, 0.9], anda: [0, 0], gira: false, u: [-31, -24, 29, 33], tam: function (p) { return p.r * 1.5; }, d: function (p, t) {
      panoOndulado(p.r * 1.7, p.r * 1.2, t, p.fase, panoBR);
    } },
    // Aparecida: a imagem com o manto azul, a coroa e um halo dourado
    aparecida: { r: [18, 20], a: [0.85, 0.95], anda: [0, 0], gira: false, u: [-29, -35, 29, 32], tam: function (p) { return p.r * 1.7; }, d: function (p, t) {
      var r = p.r, br = 0.5 + 0.5 * Math.sin(t * 2 + p.fase);
      ctx.save(); ctx.translate(0, -r * 0.2); ctx.rotate(t * 0.3); ctx.fillStyle = "#FFD45C";
      for (var ri = 0; ri < 16; ri++) { ctx.rotate(Math.PI / 8); ctx.globalAlpha = (ri & 1 ? 0.18 : 0.32) * (0.7 + 0.3 * br); ctx.beginPath(); ctx.moveTo(-r * 0.06, 0); ctx.lineTo(0, -r * (ri & 1 ? 0.8 : 1.0)); ctx.lineTo(r * 0.06, 0); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = "#FFD45C"; ctx.globalAlpha = 0.18 + br * 0.15; ctx.beginPath(); ctx.arc(0, -r * 0.2, r * 0.95, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = "#1F3A93"; ctx.beginPath(); ctx.moveTo(0, -r * 0.75); ctx.quadraticCurveTo(r * 0.55, -r * 0.7, r * 0.6, r * 0.2); ctx.lineTo(r * 0.75, r * 1.0); ctx.lineTo(-r * 0.75, r * 1.0); ctx.lineTo(-r * 0.6, r * 0.2); ctx.quadraticCurveTo(-r * 0.55, -r * 0.7, 0, -r * 0.75); ctx.fill();
      ctx.strokeStyle = "#E8C873"; ctx.lineWidth = r * 0.07; ctx.stroke();
      ctx.fillStyle = "#6B4226"; ctx.beginPath(); ctx.ellipse(0, -r * 0.35, r * 0.17, r * 0.22, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#4A6FD0"; ctx.beginPath(); ctx.moveTo(-r * 0.12, r * 0.0); ctx.lineTo(r * 0.12, r * 0.0); ctx.lineTo(r * 0.2, r * 0.6); ctx.lineTo(-r * 0.2, r * 0.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFD45C"; ctx.beginPath(); ctx.moveTo(-r * 0.28, -r * 0.72); ctx.lineTo(-r * 0.32, -r * 1.05); ctx.lineTo(-r * 0.14, -r * 0.88); ctx.lineTo(0, -r * 1.12); ctx.lineTo(r * 0.14, -r * 0.88); ctx.lineTo(r * 0.32, -r * 1.05); ctx.lineTo(r * 0.28, -r * 0.72); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; [[-0.35, 0.4], [0.3, 0.55], [-0.2, 0.8], [0.4, 0.15]].forEach(function (e) { ctx.beginPath(); ctx.arc(r * e[0], r * e[1], r * 0.04, 0, 6.29); ctx.fill(); });
    } },
    // Dia das Crianças: cata-vento girando no palito
    catavento: { r: [12, 14], a: [0.8, 0.9], anda: [0, 0], gira: false, u: [-27, -27, 27, 47], tam: function (p) { return p.r * 1.9; }, d: function (p, t) {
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
    // Proclamação da República (15/11/1889): Deodoro a cavalo no gramado do Campo de Santana, acenando com o quepe
    deodoro: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-31, -34, 37, 34], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      ctx.fillStyle = "#3E6E3A"; ctx.beginPath(); ctx.ellipse(3, 28, 33, 5, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#4F8A45"; ctx.beginPath(); ctx.ellipse(3, 26.5, 31, 3.6, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#62A35A"; for (var k = 0; k < 14; k++) { var bx = -24 + k * 4, ba = Math.sin(t * 1.8 + k) * 0.6; ctx.beginPath(); ctx.moveTo(bx - 1, 27); ctx.lineTo(bx + ba, 23.5 + (k % 3) * 0.6); ctx.lineTo(bx + 1, 27); ctx.fill(); }
      cavaleiro(2, 26, 0.62, t, p.fase, "deodoro");
    } },
    // Independência (7/9/1822): D. Pedro a cavalo na colina, de espada erguida, com as serras ao fundo
    // e o riacho do Ipiranga correndo na frente
    dompedro: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-50, -38, 50, 36], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      paisagemIpiranga(t, p.fase, 0);
      cavaleiro(4, 16, 0.56, t, p.fase, "pedro");
    } },
    // Aparecida (1717): no rio Paraíba do Sul, os três pescadores jogam a rede e tiram primeiro o
    // corpo da imagem, depois a cabeça; com a santa inteira na canoa, vem a pesca farta
    canoa: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-50, -26, 50, 33], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var c = ((t * 0.08 + p.fase) % 1);
      // a mata na margem de lá
      ctx.fillStyle = "#24472E"; ctx.beginPath(); ctx.moveTo(-50, 10); ctx.lineTo(-50, 2);
      for (var m = 0; m <= 10; m++) ctx.quadraticCurveTo(-50 + m * 10 - 5, -5 - (m % 3) * 2, -50 + m * 10, 1 + (m % 2) * 2);
      ctx.lineTo(50, 10); ctx.fill();
      ctx.fillStyle = "#2F5E3A"; [[-40, 0, 4], [-18, -1, 5], [8, 0, 4.5], [34, -1, 5]].forEach(function (a) { ctx.beginPath(); ctx.arc(a[0], a[1], a[2], 0, 6.29); ctx.fill(); });
      // o rio
      var g = ctx.createLinearGradient(0, 6, 0, 32); g.addColorStop(0, "#3F8FC8"); g.addColorStop(1, "#1C4F7A");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-50, 32);
      for (var i = 0; i <= 20; i++) ctx.lineTo(-50 + i * 5, 7 + Math.sin(t * 2 + i * 0.9) * 0.5);
      ctx.lineTo(50, 32); ctx.fill();
      ctx.strokeStyle = "rgba(230,244,255,0.45)"; ctx.lineWidth = 0.6; ctx.setLineDash([3, 5]); ctx.lineDashOffset = -t * 4;
      for (var o = 0; o < 4; o++) { ctx.beginPath(); ctx.moveTo(-48, 13 + o * 5); ctx.quadraticCurveTo(0, 12 + o * 5 + Math.sin(t + o), 48, 13 + o * 5); ctx.stroke(); }
      ctx.setLineDash([]);
      // a rede: fica na água, sobe (com o corpo, depois com a cabeça) e volta
      var sobe = 0, achado = c < 0.3 ? 0 : c < 0.55 ? 1 : 2;
      if (c >= 0.12 && c < 0.3) sobe = Math.sin((c - 0.12) / 0.18 * Math.PI);
      else if (c >= 0.37 && c < 0.55) sobe = Math.sin((c - 0.37) / 0.18 * Math.PI);
      else if (c >= 0.7) sobe = 0.55 + 0.1 * Math.sin(t * 2);
      var pega = c >= 0.12 && c < 0.3 ? "corpo" : c >= 0.37 && c < 0.55 ? "cabeca" : c >= 0.7 ? "peixes" : "";
      var nx = 31, ny = 17 - sobe * 18, ab = 7 - sobe * 3;
      ctx.strokeStyle = "rgba(240,235,220,0.8)"; ctx.lineWidth = 0.45;
      for (var k = 0; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(14, -6); ctx.lineTo(nx - ab + k * ab / 2, ny); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(nx - ab, ny); ctx.quadraticCurveTo(nx, ny + 6, nx + ab, ny); ctx.stroke();
      if (sobe > 0.15 && pega === "corpo") imagemAparecida(nx, ny + 1, 0.55, false);
      if (sobe > 0.15 && pega === "cabeca") { ctx.fillStyle = "#3B2A20"; ctx.beginPath(); ctx.arc(nx, ny + 2, 1.6, 0, 6.29); ctx.fill(); }
      if (pega === "peixes") for (var f = 0; f < 5; f++) { ctx.save(); ctx.translate(nx - 4 + f * 2, ny + 2 + (f % 2)); ctx.rotate(f - 2); ctx.fillStyle = f & 1 ? "#FF9A3D" : "#C9D3DD"; ctx.beginPath(); ctx.ellipse(0, 0, 2, 0.9, 0, 0, 6.29); ctx.fill(); ctx.restore(); }
      // a canoa de madeira com os três pescadores
      ctx.fillStyle = "#6B4426"; ctx.beginPath(); ctx.moveTo(-34, 10); ctx.quadraticCurveTo(-8, 22, 22, 10); ctx.lineTo(19, 8); ctx.lineTo(-31, 8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#B07A45"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-31, 9.5); ctx.quadraticCurveTo(-8, 17, 19, 9.5); ctx.stroke();
      function pescador(x, alt, camisa, chapeu) {
        ctx.fillStyle = camisa; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - 2.4, 8 - alt, 4.8, alt, 1.4); else ctx.rect(x - 2.4, 8 - alt, 4.8, alt); ctx.fill();
        ctx.fillStyle = "#C98A5A"; ctx.beginPath(); ctx.arc(x, 5.5 - alt, 2.4, 0, 6.29); ctx.fill();
        ctx.fillStyle = chapeu; ctx.beginPath(); ctx.ellipse(x, 4 - alt, 4.6, 1.1, 0, 0, 6.29); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, 3.6 - alt, 2.3, 1.8, 0, Math.PI, 0); ctx.fill();
      }
      // o que rema, sentado atrás
      var rm = Math.sin(t * 1.6 + p.fase) * 0.3;
      ctx.strokeStyle = "#B07A45"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-26 - Math.cos(1.1 + rm) * 16, Math.sin(1.1 + rm) * 16); ctx.stroke();
      pescador(-26, 8, "#38B6FF", "#E8C27A");
      // o do meio segura a santa quando ela já está na canoa
      pescador(-8, 12, "#FFFFFF", "#D9B26A");
      // o da frente, em pé, puxa a rede
      pescador(10, 14, "#E8D9B5", "#E8C27A");
      ctx.strokeStyle = "#C98A5A"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(11, -2); ctx.lineTo(14, -6 + sobe * 1.5); ctx.stroke();
      // a imagem achada: o corpo e depois inteira, com a luz em volta
      if (achado) {
        var br = 0.5 + 0.5 * Math.sin(t * 2.4);
        if (achado === 2) { ctx.fillStyle = "rgba(255,212,92," + (0.18 + 0.2 * br) + ")"; ctx.beginPath(); ctx.arc(-8, -14, 8, 0, 6.29); ctx.fill(); }
        imagemAparecida(-8, -9, 0.7, achado === 2);
      }
      // com a santa inteira na canoa, os peixes pulam em volta (a pesca farta)
      if (c >= 0.62) for (var q = 0; q < 4; q++) {
        var u = ((t * 0.7 + q * 0.27) % 1), fx = -44 + q * 26 + u * 10, fy = 14 - Math.sin(u * Math.PI) * 12;
        if (u > 0.85) continue;
        ctx.save(); ctx.translate(fx, fy); ctx.rotate((u - 0.5) * 2.4);
        ctx.fillStyle = q & 1 ? "#FF9A3D" : "#C9D3DD"; ctx.beginPath(); ctx.ellipse(0, 0, 2.6, 1.1, 0, 0, 6.29); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-2.2, 0); ctx.lineTo(-4, -1.2); ctx.lineTo(-4, 1.2); ctx.fill();
        ctx.restore();
      }
      // a margem de cá, com capim
      ctx.fillStyle = "#2F5E3A"; ctx.fillRect(-50, 29, 100, 3);
      ctx.fillStyle = "#3E7B45"; for (var b = 0; b < 25; b++) { var bx = -49 + b * 4.1; ctx.beginPath(); ctx.moveTo(bx - 1, 30); ctx.lineTo(bx + Math.sin(t * 1.6 + b) * 0.6, 25.5 + (b % 3)); ctx.lineTo(bx + 1, 30); ctx.fill(); }
      bordasSuaves();
    } },
    // ---------- figuras desenhadas em unidades: a figura inteira vai de -50 a 50 (u: a parte
    // que conta para alinhar com o título e caber no topo: x0, y0, x1, y1) ----------

    // Páscoa: o ovo de Páscoa embrulhado num ninho de palha — casca lilás em degradê, faixa ondulada,
    // bolinhas e florzinhas pintadas, fita dourada com laço no alto e dois ovinhos do lado;
    // de tempos em tempos ele dá uma balançadinha e os brilhos piscam em volta
    ovopascoa: { r: [19, 20], a: [0.9, 1], anda: [0, 0], gira: false, u: [-27, -29, 27, 34], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var c = (t * 0.3 + p.fase) % 1, bal = c < 0.3 ? Math.sin(c / 0.3 * Math.PI * 3) * (1 - c / 0.3) * 0.12 : 0;
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 31, 25, 2.5, 0, 0, 6.29); ctx.fill();
      // o ninho: tigela de palha com fios trançados
      function palha(y0, larg, alt, corP) {
        ctx.strokeStyle = corP; ctx.lineWidth = 1.1; ctx.lineCap = "round";
        for (var k = 0; k < 9; k++) { var yy = y0 + k * alt / 9; ctx.beginPath(); ctx.moveTo(-larg + k * 0.6, yy); ctx.quadraticCurveTo(0, yy + 3 + (k % 2) * 1.5, larg - k * 0.6, yy); ctx.stroke(); }
      }
      // a tigela do ninho, redonda, com fiapos de palha espetados na borda
      var gn = ctx.createLinearGradient(0, 18, 0, 31); gn.addColorStop(0, "#C28A45"); gn.addColorStop(1, "#7A4E22");
      ctx.fillStyle = gn; ctx.beginPath(); ctx.ellipse(0, 22, 21, 9, 0, 0, Math.PI); ctx.lineTo(-21, 22); ctx.ellipse(0, 22, 21, 4, 0, Math.PI, 2 * Math.PI); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, 22, 21, 9, 0, 0, Math.PI); ctx.closePath(); ctx.clip(); palha(21, 22, 10, "#E0AE62"); ctx.restore();
      ctx.strokeStyle = "#E8B96E"; ctx.lineWidth = 0.9;
      for (var fp = 0; fp < 16; fp++) { var ax = -20 + fp * 2.7, ay = 21 + Math.sin(fp * 1.7) * 1.2; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + Math.cos(fp * 2.3) * 3.5, ay - 1.5 - Math.abs(Math.sin(fp * 1.3)) * 2.5); ctx.stroke(); }
      // os dois ovinhos do lado, atrás do grande
      [[-15, 17, -0.45, "#8FE3B5", "#FFFFFF"], [15.5, 17.5, 0.4, "#9CC8FF", "#FFD45C"]].forEach(function (o) {
        ctx.save(); ctx.translate(o[0], o[1]); ctx.rotate(o[2]);
        ovoPath(6.5); var gz = ctx.createRadialGradient(-2, -2.5, 0.5, 0, 0, 7); gz.addColorStop(0, "#FFFFFF"); gz.addColorStop(0.35, o[3]); gz.addColorStop(1, o[3]);
        ctx.fillStyle = gz; ctx.fill(); ctx.strokeStyle = "rgba(60,40,70,0.35)"; ctx.lineWidth = 0.6; ctx.stroke();
        ctx.save(); ovoPath(6.5); ctx.clip(); ctx.strokeStyle = o[4]; ctx.lineWidth = 1.1; ctx.beginPath();
        for (var z = 0; z <= 6; z++) ctx[z ? "lineTo" : "moveTo"](-6 + z * 2, z % 2 ? -0.5 : 1.2); ctx.stroke(); ctx.restore();
        ctx.restore();
      });
      // o ovo grande, balançando sobre o ninho
      ctx.save(); ctx.translate(0, 22); ctx.rotate(bal); ctx.translate(0, -22);
      function forma() { ctx.beginPath(); ctx.ellipse(0, 2, 15.5, 22, 0, Math.PI, 2 * Math.PI); ctx.ellipse(0, 2, 15.5, 18, 0, 0, Math.PI); ctx.closePath(); }
      var g = ctx.createRadialGradient(-6, -9, 2, 0, 2, 24); g.addColorStop(0, "#E9DDFF"); g.addColorStop(0.5, "#B48CF2"); g.addColorStop(1, "#7E55C9");
      forma(); ctx.fillStyle = g; ctx.fill();
      ctx.save(); forma(); ctx.clip();
      // faixa rosa ondulada com contorno branco
      ctx.fillStyle = "#FF9EC7"; ctx.beginPath(); ctx.moveTo(-17, -3);
      for (var x = -17; x <= 17; x += 1) ctx.lineTo(x, -3 + Math.sin(x * 0.55) * 2);
      for (x = 17; x >= -17; x -= 1) ctx.lineTo(x, 4 + Math.sin(x * 0.55) * 2);
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 0.9; ctx.stroke();
      // fileira de bolinhas amarelas na faixa e pontinhos brancos embaixo
      ctx.fillStyle = "#FFE07A"; for (var b = -12; b <= 12; b += 4) { ctx.beginPath(); ctx.arc(b, 0.5 + Math.sin(b * 0.55) * 2, 1.15, 0, 6.29); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,0.85)"; for (b = -10; b <= 10; b += 5) { ctx.beginPath(); ctx.arc(b, 11, 0.9, 0, 6.29); ctx.fill(); ctx.beginPath(); ctx.arc(b + 2.5, 14.5, 0.7, 0, 6.29); ctx.fill(); }
      // florzinhas no alto da casca
      [[-6.5, -11, "#FFFFFF"], [5.5, -13, "#FFE07A"], [0, -6.5, "#8FE3B5"]].forEach(function (f) {
        ctx.fillStyle = f[2]; for (var pt = 0; pt < 5; pt++) { var an = pt / 5 * 6.283; ctx.beginPath(); ctx.ellipse(f[0] + Math.cos(an) * 1.7, f[1] + Math.sin(an) * 1.7, 1.25, 0.9, an, 0, 6.29); ctx.fill(); }
        ctx.fillStyle = "#FF8A3D"; ctx.beginPath(); ctx.arc(f[0], f[1], 0.8, 0, 6.29); ctx.fill();
      });
      // fita dourada descendo pelo meio
      var gf = ctx.createLinearGradient(-2, 0, 2, 0); gf.addColorStop(0, "#C9962E"); gf.addColorStop(0.5, "#FFE7A3"); gf.addColorStop(1, "#C9962E");
      ctx.fillStyle = gf; ctx.fillRect(-1.6, -22, 3.2, 44);
      ctx.restore();
      // contorno suave e reflexo de brilho
      forma(); ctx.strokeStyle = "rgba(70,40,110,0.45)"; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.ellipse(-8, -9, 2.2, 5.5, -0.35, 0, 6.29); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.arc(-9.5, -1.5, 1.1, 0, 6.29); ctx.fill();
      // o laço dourado no alto
      ctx.save(); ctx.translate(0, -20);
      ctx.fillStyle = "#E8B43A"; ctx.strokeStyle = "#A87A1E"; ctx.lineWidth = 0.6;
      [-1, 1].forEach(function (l) {
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(l * 4, -6.5, l * 9, -4, l * 7, 0.5); ctx.bezierCurveTo(l * 5, 2, l * 2, 1.5, 0, 0); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(l * 0.5, 0.5); ctx.lineTo(l * 4, 6.5); ctx.lineTo(l * 2, 6); ctx.lineTo(l * 0.2, 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = "#FFE7A3"; ctx.beginPath(); ctx.arc(0, 0, 1.9, 0, 6.29); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.restore();
      // a borda da frente do ninho por cima da base dos ovos, com fiapos caindo
      ctx.strokeStyle = "#D9A45B"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0, 22, 21, 4, 0, 0.15, Math.PI - 0.15); ctx.stroke();
      ctx.strokeStyle = "#F0C67E"; ctx.lineWidth = 0.8;
      for (fp = 0; fp < 10; fp++) { ax = -17 + fp * 3.8; ay = 25 + Math.sin(fp) * 0.8; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 1.5, ay + 1.5, ax + 2.8 * Math.cos(fp * 2), ay + 3); ctx.stroke(); }
      // brilhinhos em volta
      for (var bb = 0; bb < 3; bb++) { var cb = (t * 0.6 + bb / 3 + p.fase) % 1; ctx.globalAlpha = Math.sin(cb * Math.PI); ctx.fillStyle = "#FFF3C4"; cintila([-22, 22, 19][bb], [-16, -19, 2][bb], 2.4); }
      ctx.globalAlpha = 1;
    } },

    // Páscoa: o coelhinho sentado de frente, com contorno suave de desenho, orelhas curtas (uma dobrada),
    // olhões brilhantes, focinho fofo, gravatinha-borboleta e um ovo pintado nas patinhas; mexe o
    // nariz, pisca, mexe a orelha e de vez em quando dá um pulinho no lugar (tudo cabe no quadro)
    coelhoovos: { r: [19, 20], a: [0.9, 1], anda: [0, 0], gira: false, u: [-22, -34, 22, 34], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var c = (t * 0.28 + p.fase) % 1;
      var pulo = c < 0.08 ? -Math.sin(c / 0.08 * Math.PI) * 0.6 : c < 0.22 ? Math.sin((c - 0.08) / 0.14 * Math.PI) * 3.5 : c < 0.28 ? -Math.sin((c - 0.22) / 0.06 * Math.PI) * 0.8 : 0;
      var am = pulo < 0 ? -pulo * 0.12 : 0, sy = 1 - am + (pulo > 0 ? 0.02 : 0), sx = 1 + am;
      ctx.fillStyle = "rgba(0,0,0," + (0.25 - Math.max(0, pulo) * 0.02) + ")"; ctx.beginPath(); ctx.ellipse(0, 31, 17 - Math.max(0, pulo), 2.4, 0, 0, 6.29); ctx.fill();
      ctx.save(); ctx.translate(0, 30 - Math.max(0, pulo)); ctx.scale(sx, sy); ctx.translate(0, -30);
      var pelo = "#FBF7F2", sombra = "#E3D8CC", linha = "rgba(140,112,98,0.75)", rosa = "#F9AFC8";
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      function contorno(w) { ctx.strokeStyle = linha; ctx.lineWidth = w || 0.9; ctx.stroke(); }
      // orelhas: a esquerda em pé (mexe de vez em quando) e a direita dobrada na ponta
      var mexe = Math.max(0, Math.sin(t * 1.1 + p.fase * 3)) > 0.9 ? Math.sin(t * 20) * 0.1 : 0;
      ctx.save(); ctx.translate(-5, -13); ctx.rotate(-0.18 + mexe);
      ctx.beginPath(); ctx.ellipse(0, -7, 3.8, 8, 0, 0, 6.29); ctx.fillStyle = pelo; ctx.fill(); contorno();
      ctx.beginPath(); ctx.ellipse(0, -6.5, 1.9, 6, 0, 0, 6.29); ctx.fillStyle = rosa; ctx.fill();
      ctx.restore();
      ctx.save(); ctx.translate(5, -13); ctx.rotate(0.22);
      ctx.beginPath(); ctx.moveTo(-3.6, 0); ctx.bezierCurveTo(-3.8, -6, -2.6, -10, 0, -10.5); ctx.bezierCurveTo(2.6, -10, 3.8, -6, 3.6, 0); ctx.closePath(); ctx.fillStyle = pelo; ctx.fill(); contorno();
      ctx.beginPath(); ctx.ellipse(0, -4.8, 1.8, 4.6, 0, 0, 6.29); ctx.fillStyle = rosa; ctx.fill();
      // a ponta dobrada caindo para o lado
      ctx.save(); ctx.translate(0, -10); ctx.rotate(1.9 + Math.sin(t * 2 + p.fase) * 0.06);
      ctx.beginPath(); ctx.ellipse(0, -3.4, 3.2, 4, 0, 0, 6.29); ctx.fillStyle = sombra; ctx.fill(); contorno();
      ctx.restore();
      ctx.restore();
      // corpo em pera, com barriguinha clara
      var gc = ctx.createRadialGradient(-4, 12, 2, 0, 17, 15); gc.addColorStop(0, "#FFFFFF"); gc.addColorStop(1, sombra);
      ctx.beginPath(); ctx.ellipse(0, 17.5, 12.5, 12, 0, 0, 6.29); ctx.fillStyle = gc; ctx.fill(); contorno();
      // pés grandes com almofadinhas
      [-7.5, 7.5].forEach(function (fx) {
        ctx.beginPath(); ctx.ellipse(fx, 28.6, 5.6, 2.9, 0, 0, 6.29); ctx.fillStyle = pelo; ctx.fill(); contorno(0.8);
        ctx.fillStyle = rosa; ctx.beginPath(); ctx.ellipse(fx, 29.2, 1.8, 1.1, 0, 0, 6.29); ctx.fill();
        [-1.8, 0, 1.8].forEach(function (d) { ctx.beginPath(); ctx.arc(fx + d, 27.4, 0.55, 0, 6.29); ctx.fill(); });
      });
      // o ovo pintado nas patinhas
      ctx.save(); ctx.translate(0, 18.5); ctx.rotate(Math.sin(t * 1.4 + p.fase) * 0.06);
      ovoPath(7.4); var go = ctx.createRadialGradient(-2.5, -3, 0.5, 0, 0, 8); go.addColorStop(0, "#FFF6D6"); go.addColorStop(0.4, "#FFD45C"); go.addColorStop(1, "#F2A93B");
      ctx.fillStyle = go; ctx.fill(); contorno(0.7);
      ctx.save(); ovoPath(7.4); ctx.clip();
      ctx.fillStyle = "#FF8AC0"; ctx.beginPath(); ctx.moveTo(-8, -1.5); for (var z = 0; z <= 8; z++) ctx.lineTo(-8 + z * 2, z % 2 ? -3 : -0.5); ctx.lineTo(8, 1.5); for (z = 8; z >= 0; z--) ctx.lineTo(-8 + z * 2, z % 2 ? 0.8 : 3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#7FB3FF"; for (var b = -4.5; b <= 4.5; b += 3) { ctx.beginPath(); ctx.arc(b, 4.6, 0.9, 0, 6.29); ctx.fill(); }
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(0, -5, 1, 0, 6.29); ctx.fill();
      ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,0.65)"; ctx.beginPath(); ctx.ellipse(-3, -2.5, 1, 2.2, -0.3, 0, 6.29); ctx.fill();
      ctx.restore();
      [-1, 1].forEach(function (l) { ctx.beginPath(); ctx.ellipse(l * 7.2, 18.5, 3, 3.6, l * 0.3, 0, 6.29); ctx.fillStyle = pelo; ctx.fill(); contorno(0.8); });
      // cabeça redonda e fofa
      var gh = ctx.createRadialGradient(-4, -9, 2, 0, -4, 14); gh.addColorStop(0, "#FFFFFF"); gh.addColorStop(1, pelo);
      ctx.beginPath(); ctx.ellipse(0, -4.5, 12.5, 11, 0, 0, 6.29); ctx.fillStyle = gh; ctx.fill(); contorno();
      // tufinho de pelo no alto
      ctx.beginPath(); ctx.moveTo(-2, -15); ctx.quadraticCurveTo(-0.5, -18, 0.5, -15.2); ctx.quadraticCurveTo(1.5, -17.5, 2.6, -14.8); ctx.fillStyle = pelo; ctx.fill(); contorno(0.7);
      // bochechas rosadas
      ctx.fillStyle = "rgba(247,140,180,0.45)"; ctx.beginPath(); ctx.ellipse(-7.2, 0, 2.6, 1.6, 0, 0, 6.29); ctx.ellipse(7.2, 0, 2.6, 1.6, 0, 0, 6.29); ctx.fill();
      // olhões com dois brilhos (piscam de vez em quando)
      var pisca = Math.sin(t * 1.6 + p.fase) > 0.95;
      [-4.6, 4.6].forEach(function (ex) {
        if (pisca) { ctx.strokeStyle = "#2B1E28"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ex - 2, -5); ctx.quadraticCurveTo(ex, -3.6, ex + 2, -5); ctx.stroke(); return; }
        var ge = ctx.createRadialGradient(ex, -4.4, 0.3, ex, -5, 2.8); ge.addColorStop(0, "#5B3B52"); ge.addColorStop(1, "#1E1520");
        ctx.fillStyle = ge; ctx.beginPath(); ctx.ellipse(ex, -5, 2.2, 2.7, 0, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex + 0.7, -6, 0.85, 0, 6.29); ctx.fill();
        ctx.beginPath(); ctx.arc(ex - 0.7, -3.9, 0.4, 0, 6.29); ctx.fill();
      });
      // focinho: duas bochechinhas brancas, nariz em coração mexendo, boquinha e bigodes
      var fun = Math.sin(t * 9 + p.fase) * 0.25;
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(-1.8, 1.2, 2.2, 1.7, 0, 0, 6.29); ctx.ellipse(1.8, 1.2, 2.2, 1.7, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#F07AA0"; ctx.beginPath(); ctx.moveTo(0, 0.4 + fun); ctx.bezierCurveTo(-2.2, -0.6 + fun, -1.2, -2 + fun, 0, -1 + fun); ctx.bezierCurveTo(1.2, -2 + fun, 2.2, -0.6 + fun, 0, 0.4 + fun); ctx.fill();
      ctx.strokeStyle = "#8A6A6A"; ctx.lineWidth = 0.55;
      ctx.beginPath(); ctx.moveTo(-1.6, 2.6); ctx.quadraticCurveTo(-0.8, 3.4, 0, 2.6); ctx.quadraticCurveTo(0.8, 3.4, 1.6, 2.6); ctx.stroke();
      ctx.strokeStyle = "rgba(138,106,106,0.55)"; ctx.lineWidth = 0.4;
      ctx.beginPath(); [-1, 1].forEach(function (l) { ctx.moveTo(l * 3.6, 0.6); ctx.lineTo(l * 10.5, -0.4 + fun); ctx.moveTo(l * 3.6, 1.6); ctx.lineTo(l * 10.5, 2.2 + fun); }); ctx.stroke();
      // gravatinha-borboleta azul com bolinhas
      ctx.save(); ctx.translate(0, 7);
      ctx.fillStyle = "#7FB3FF"; ctx.strokeStyle = "#4F7FC9"; ctx.lineWidth = 0.5;
      [-1, 1].forEach(function (l) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(l * 4.2, -2.4); ctx.quadraticCurveTo(l * 5, 0, l * 4.2, 2.4); ctx.closePath(); ctx.fill(); ctx.stroke(); });
      ctx.fillStyle = "#FFFFFF"; [-2.6, 2.6].forEach(function (d) { ctx.beginPath(); ctx.arc(d, 0, 0.45, 0, 6.29); ctx.fill(); });
      ctx.fillStyle = "#4F7FC9"; ctx.beginPath(); ctx.arc(0, 0, 1.1, 0, 6.29); ctx.fill();
      ctx.restore();
      ctx.restore();
    } },
    // Páscoa: a cesta de vime trançado com alça e laço rosa, cheia de grama, ovinhos pintados e
    // uma tulipa; os ovinhos dão uma tremidinha um de cada vez
    cestapascoa: { r: [18, 19], a: [0.9, 1], anda: [0, 0], gira: false, u: [-26, -28, 26, 34], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 31, 22, 2.5, 0, 0, 6.29); ctx.fill();
      // alça
      ctx.strokeStyle = "#8A5A30"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.ellipse(0, 6, 17, 22, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      ctx.strokeStyle = "#C08A4E"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 6, 17, 22, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      // tulipa atrás dos ovos
      ctx.strokeStyle = "#3E8E4A"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(10, 6); ctx.quadraticCurveTo(11, -2, 9.5, -8); ctx.stroke();
      ctx.fillStyle = "#62A35A"; ctx.beginPath(); ctx.ellipse(12.5, 0, 1.6, 4.5, 0.5, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FF6B8A"; ctx.beginPath(); ctx.moveTo(6.5, -9); ctx.lineTo(7.5, -15); ctx.lineTo(9.5, -12); ctx.lineTo(11.5, -15.5); ctx.lineTo(12.5, -9.5); ctx.quadraticCurveTo(9.5, -5, 6.5, -9); ctx.fill();
      // grama e ovinhos saindo da cesta
      ctx.fillStyle = "#62A35A";
      for (var k = 0; k < 12; k++) { var gx = -16 + k * 2.9; ctx.beginPath(); ctx.moveTo(gx - 1.6, 9); ctx.quadraticCurveTo(gx, 9 - 6 - (k % 3), gx + 0.6, 2 - (k % 3)); ctx.lineTo(gx + 1.6, 9); ctx.fill(); }
      [[-10, 4, -0.35, "#FF8AC0", "#FFFFFF"], [-2.5, 1.5, 0.1, "#9CC8FF", "#FFD45C"], [5, 4, 0.35, "#FFD45C", "#FF8AC0"], [-6, 6.5, -0.1, "#8FE3B5", "#A66BFF"]].forEach(function (o, i) {
        var tr = ((t * 0.5 + p.fase) % 1) * 4 | 0, tre = tr === i ? Math.sin(t * 30) * 0.12 : 0;
        ctx.save(); ctx.translate(o[0], o[1]); ctx.rotate(o[2] + tre);
        ovoPath(5.2); var go = ctx.createRadialGradient(-1.6, -2, 0.4, 0, 0, 6); go.addColorStop(0, "#FFFFFF"); go.addColorStop(0.4, o[3]); go.addColorStop(1, o[3]);
        ctx.fillStyle = go; ctx.fill(); ctx.strokeStyle = "rgba(60,40,70,0.35)"; ctx.lineWidth = 0.5; ctx.stroke();
        ctx.save(); ovoPath(5.2); ctx.clip(); ctx.strokeStyle = o[4]; ctx.lineWidth = 0.9; ctx.beginPath();
        for (var z = 0; z <= 6; z++) ctx[z ? "lineTo" : "moveTo"](-5 + z * 1.7, z % 2 ? -0.4 : 1); ctx.stroke();
        ctx.fillStyle = o[4]; [-2, 0, 2].forEach(function (d) { ctx.beginPath(); ctx.arc(d, 2.8, 0.45, 0, 6.29); ctx.fill(); }); ctx.restore();
        ctx.restore();
      });
      // a cesta de vime: corpo em degradê com o trançado
      ctx.beginPath(); ctx.moveTo(-19, 9); ctx.lineTo(19, 9); ctx.quadraticCurveTo(17, 29, 13, 30); ctx.lineTo(-13, 30); ctx.quadraticCurveTo(-17, 29, -19, 9); ctx.closePath();
      var gc = ctx.createLinearGradient(0, 9, 0, 30); gc.addColorStop(0, "#D9A45B"); gc.addColorStop(1, "#9C6B33"); ctx.fillStyle = gc; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = "rgba(110,70,30,0.6)"; ctx.lineWidth = 0.8;
      for (var y = 12; y < 30; y += 3.4) { ctx.beginPath(); for (var x = -20; x <= 20; x += 4) { ctx.moveTo(x, y + ((x / 4) % 2 ? 0 : 1.7)); ctx.quadraticCurveTo(x + 2, y + 0.85, x + 4, y + ((x / 4) % 2 ? 1.7 : 0)); } ctx.stroke(); }
      for (x = -18; x <= 18; x += 4) { ctx.beginPath(); ctx.moveTo(x, 9); ctx.lineTo(x * 0.75, 30); ctx.stroke(); }
      ctx.restore();
      ctx.strokeStyle = "rgba(110,70,30,0.8)"; ctx.lineWidth = 0.8; ctx.stroke();
      // borda trançada
      ctx.fillStyle = "#B07A45"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-20, 7.5, 40, 3.4, 1.7); else ctx.rect(-20, 7.5, 40, 3.4); ctx.fill();
      ctx.strokeStyle = "#E3B878"; ctx.lineWidth = 0.7; ctx.beginPath(); for (x = -19; x < 19; x += 2.4) { ctx.moveTo(x, 10.4); ctx.lineTo(x + 1.6, 8); } ctx.stroke();
      // laço rosa na alça
      ctx.save(); ctx.translate(-14.5, -6); ctx.rotate(-0.4 + Math.sin(t * 2 + p.fase) * 0.05);
      ctx.fillStyle = "#FF8AC0"; ctx.strokeStyle = "#D9558F"; ctx.lineWidth = 0.5;
      [-1, 1].forEach(function (l) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(l * 3, -4.5, l * 6.5, -2.5, l * 5, 0.5); ctx.bezierCurveTo(l * 3.5, 1.5, l * 1.5, 1, 0, 0); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(l * 0.4, 0.5); ctx.lineTo(l * 2.8, 5.5); ctx.lineTo(l * 1.3, 5); ctx.closePath(); ctx.fill(); });
      ctx.fillStyle = "#D9558F"; ctx.beginPath(); ctx.arc(0, 0, 1.2, 0, 6.29); ctx.fill();
      ctx.restore();
    } },

    // 1º de Maio: trabalhadores lado a lado (obra, campo e saúde), acenando um de cada vez
    trabalhadores: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-41, -36, 43, 36], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.beginPath(); ctx.ellipse(0, 32, 40, 3, 0, 0, 6.29); ctx.fill();
      var vez = Math.floor((t * 0.5 + p.fase) % 3);
      // pessoa: x, cor da roupa, cor da pele, o que tem na cabeça, detalhe da roupa
      function pessoa(x, roupa, pele, chapeu, det, i) {
        var acena = vez === i ? Math.sin(t * 7) : null, resp = Math.sin(t * 1.6 + i) * 0.3;
        ctx.save(); ctx.translate(x, resp);
        ctx.fillStyle = "#2E3946"; ctx.fillRect(-4.2, 14, 3.4, 17); ctx.fillRect(0.8, 14, 3.4, 17);   // calça
        ctx.fillStyle = "#1E1A17"; ctx.fillRect(-4.8, 29.5, 4.4, 2.5); ctx.fillRect(0.4, 29.5, 4.4, 2.5);
        ctx.fillStyle = roupa; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-6.5, -4, 13, 19, 3); else ctx.rect(-6.5, -4, 13, 19); ctx.fill();
        det();
        // braço parado e braço que acena
        ctx.strokeStyle = roupa; ctx.lineWidth = 3.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-6, -1); ctx.lineTo(-8, 12); ctx.stroke();
        ctx.fillStyle = pele; ctx.beginPath(); ctx.arc(-8, 13.5, 1.7, 0, 6.29); ctx.fill();
        if (acena != null) { ctx.beginPath(); ctx.moveTo(6, -1); ctx.lineTo(11 + acena * 2, -10); ctx.stroke(); ctx.beginPath(); ctx.arc(11.5 + acena * 2.4, -12, 1.8, 0, 6.29); ctx.fill(); }
        else { ctx.beginPath(); ctx.moveTo(6, -1); ctx.lineTo(8, 12); ctx.stroke(); ctx.beginPath(); ctx.arc(8, 13.5, 1.7, 0, 6.29); ctx.fill(); }
        ctx.fillStyle = pele; ctx.fillRect(-1.5, -7, 3, 3.5); ctx.beginPath(); ctx.arc(0, -11, 5, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#2A1E17"; ctx.beginPath(); ctx.arc(-1.8, -11, 0.6, 0, 6.29); ctx.arc(1.8, -11, 0.6, 0, 6.29); ctx.fill();
        ctx.strokeStyle = "#2A1E17"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.arc(0, -9.6, 1.8, 0.3, 2.8); ctx.stroke();
        chapeu();
        ctx.restore();
      }
      // na obra: capacete amarelo e colete laranja com faixa refletiva
      pessoa(-26, "#FF8A3D", "#C98A5A", function () {
        ctx.fillStyle = "#FFC233"; ctx.beginPath(); ctx.arc(0, -13, 5.8, Math.PI, 0); ctx.fill(); ctx.fillRect(-7.2, -13.4, 14.4, 1.8);
        ctx.fillStyle = "#FFE08A"; ctx.fillRect(-0.8, -18.6, 1.6, 5.2);
      }, function () { ctx.fillStyle = "#E8EEF2"; ctx.fillRect(-6.5, 5, 13, 2); ctx.fillRect(-1, -4, 2, 19); }, 0);
      // no campo: chapéu de palha e camisa xadrez
      pessoa(0, "#3E7B45", "#8B5A3C", function () {
        ctx.fillStyle = "#E8C27A"; ctx.beginPath(); ctx.ellipse(0, -14.5, 9, 2.2, 0, 0, 6.29); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -16, 4.8, 3.6, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#B07A45"; ctx.fillRect(-4.8, -16.4, 9.6, 1.2);
      }, function () { ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 0.7; ctx.beginPath(); for (var q = -4; q <= 4; q += 3) { ctx.moveTo(q, -4); ctx.lineTo(q, 15); ctx.moveTo(-6.5, q + 5); ctx.lineTo(6.5, q + 5); } ctx.stroke(); }, 1);
      // na saúde: jaleco branco, touca e estetoscópio
      pessoa(26, "#F4F6F8", "#E0B48A", function () {
        ctx.fillStyle = "#38B6FF"; ctx.beginPath(); ctx.ellipse(0, -14.5, 5.6, 3.4, 0, Math.PI, 0); ctx.fill();
      }, function () {
        ctx.strokeStyle = "#2E3946"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-3, -4); ctx.quadraticCurveTo(-4, 6, 0, 7); ctx.quadraticCurveTo(4, 6, 3, -4); ctx.stroke();
        ctx.fillStyle = "#9AA8B4"; ctx.beginPath(); ctx.arc(0, 7.5, 1.4, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#E0283C"; ctx.fillRect(2.5, 0, 3, 0.8); ctx.fillRect(3.6, -1.1, 0.8, 3);
      }, 2);
    } },

    // 1º de Maio: a carteira de trabalho azul, que abre e recebe a assinatura (direito garantido)
    carteira: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-35, -26, 35, 32], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var c = ((t * 0.14 + p.fase) % 1), abre = c < 0.15 ? c / 0.15 : c < 0.85 ? 1 : 1 - (c - 0.85) / 0.15, assina = Math.max(0, Math.min(1, (c - 0.25) / 0.45));
      abre = abre * abre * (3 - 2 * abre);
      ctx.translate(-16 * (1 - abre), 0);   // fechada fica no meio; aberta, as duas páginas ficam no meio
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(16 - 16 * abre * 2 + 16 * abre, 28, 18 + 16 * abre, 3, 0, 0, 6.29); ctx.fill();
      // páginas de dentro (à direita), com linhas e o lugar da assinatura
      ctx.fillStyle = "#F4F1EA"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(0, -24, 32, 48, 2); else ctx.rect(0, -24, 32, 48); ctx.fill();
      ctx.fillStyle = "#E3DCCB"; ctx.fillRect(0, -24, 2, 48);
      ctx.strokeStyle = "#B9C3CC"; ctx.lineWidth = 0.7; ctx.beginPath(); for (var l = 0; l < 6; l++) { ctx.moveTo(5, -16 + l * 5); ctx.lineTo(28, -16 + l * 5); } ctx.stroke();
      ctx.fillStyle = "#7E8C98"; ctx.font = "700 4px system-ui, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillText("CONTRATO", 5, -18.5);
      ctx.strokeStyle = "#7E8C98"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(5, 18); ctx.lineTo(28, 18); ctx.stroke();
      // assinatura sendo escrita à caneta
      if (assina > 0 && abre > 0.9) {
        ctx.strokeStyle = "#1F3A93"; ctx.lineWidth = 0.9; ctx.lineCap = "round"; ctx.beginPath();
        var n = Math.floor(assina * 40), px = 6, py = 16;
        for (var k = 0; k <= n; k++) { px = 6 + k * 0.52; py = 16 - Math.abs(Math.sin(k * 0.55)) * 3.2 + (k > 30 ? (k - 30) * 0.12 : 0); if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
        ctx.stroke();
        if (assina < 1) {   // a caneta
          ctx.save(); ctx.translate(px, py); ctx.rotate(-0.7);
          ctx.fillStyle = "#2B3A4C"; ctx.fillRect(-0.9, -14, 1.8, 12); ctx.fillStyle = "#FFD45C"; ctx.fillRect(-0.9, -14, 1.8, 2);
          ctx.fillStyle = "#C9CED3"; ctx.beginPath(); ctx.moveTo(-0.9, -2); ctx.lineTo(0.9, -2); ctx.lineTo(0, 0.5); ctx.fill();
          ctx.restore();
        }
      }
      // a capa azul girando na lombada (abre para a esquerda)
      ctx.save(); ctx.scale(1 - 2 * abre, 1);
      var gc = ctx.createLinearGradient(0, -24, 32, 24); gc.addColorStop(0, "#2F5FC4"); gc.addColorStop(1, "#163A7E");
      ctx.fillStyle = abre > 0.5 ? "#E9E3D3" : gc; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(0, -24, 32, 48, 2.5); else ctx.rect(0, -24, 32, 48); ctx.fill();
      if (abre <= 0.5) {
        ctx.strokeStyle = "rgba(255,212,92,0.8)"; ctx.lineWidth = 0.6; ctx.strokeRect(3, -21, 26, 42);
        // brasão da República, em dourado
        ctx.fillStyle = "#FFD45C"; estrela(16, -6, 7);
        ctx.fillStyle = "#163A7E"; ctx.beginPath(); ctx.arc(16, -6, 3.2, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#FFD45C"; ctx.beginPath(); ctx.arc(16, -6, 1.2, 0, 6.29); ctx.fill();
        ctx.fillStyle = "#FFD45C"; ctx.font = "700 3.6px system-ui, sans-serif"; ctx.textAlign = "center";
        ctx.fillText("CARTEIRA DE", 16, 9); ctx.fillText("TRABALHO", 16, 13.5);
      } else {
        ctx.fillStyle = "#C9BFA8"; ctx.fillRect(28, -24, 4, 48);
        ctx.strokeStyle = "#B9C3CC"; ctx.lineWidth = 0.7; ctx.beginPath(); for (var l2 = 0; l2 < 5; l2++) { ctx.moveTo(5, -12 + l2 * 6); ctx.lineTo(25, -12 + l2 * 6); } ctx.stroke();
        ctx.fillStyle = "#C9CED3"; ctx.fillRect(6, -20, 8, 10);   // o lugar da foto
      }
      ctx.restore();
    } },

    // Festa junina: barraquinha (bingo ou pescaria), de telhado de chita e lâmpadas acendendo
    barraca: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-35, -34, 41, 36], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var bingo = p.forma % 2 === 0, cs = C.junina;
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 33, 34, 2.5, 0, 0, 6.29); ctx.fill();
      // estacas, balcão e o fundo da barraca
      ctx.fillStyle = "#8A5A30"; ctx.fillRect(-30, -18, 3, 51); ctx.fillRect(27, -18, 3, 51);
      ctx.fillStyle = "#3A2A20"; ctx.fillRect(-27, -14, 54, 32);
      // telhado de chita com bico
      ctx.save(); ctx.beginPath(); ctx.moveTo(-34, -16); ctx.lineTo(0, -32); ctx.lineTo(34, -16); ctx.closePath(); ctx.clip();
      ctx.fillStyle = bingo ? "#E0283C" : "#1F5FB0"; ctx.fillRect(-34, -32, 68, 17);
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.6;
      for (var i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(-32 + (i % 9) * 8 + (i > 8 ? 4 : 0), -18 - (i > 8 ? 6 : 0), 1.1, 0, 6.29); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.restore();
      // babado de bandeirinhas na beira do telhado
      for (var b = 0; b < 9; b++) { var bx = -32 + b * 8, bal = Math.sin(t * 2 + b) * 0.6; ctx.fillStyle = cs[b % cs.length]; ctx.beginPath(); ctx.moveTo(bx, -16); ctx.lineTo(bx + 7, -16); ctx.lineTo(bx + 7 + bal, -11); ctx.lineTo(bx + 3.5 + bal, -12.5); ctx.lineTo(bx + bal, -11); ctx.fill(); }
      // placa com o nome
      ctx.fillStyle = "#F4E3B5"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-17, -31, 34, 9, 1.8); else ctx.rect(-17, -31, 34, 9); ctx.fill();
      ctx.strokeStyle = "#8A5A30"; ctx.lineWidth = 0.6; ctx.stroke();
      var nomeB = bingo ? "BINGO" : "PESCARIA", fsB = 6;
      ctx.font = "800 " + fsB + "px system-ui, sans-serif"; var lw = ctx.measureText(nomeB).width;
      if (lw > 29) { fsB = fsB * 29 / lw; ctx.font = "800 " + fsB.toFixed(2) + "px system-ui, sans-serif"; }   // o nome cabe sempre dentro da placa
      ctx.fillStyle = bingo ? "#C0392B" : "#1F4FA8"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(nomeB, 0, -26.4);
      // lâmpadas acendendo em sequência
      for (var l = 0; l < 7; l++) { var ac = (Math.floor(t * 3) + l) % 3 !== 0; ctx.fillStyle = ac ? "#FFE7A3" : "#7A6A50"; ctx.beginPath(); ctx.arc(-24 + l * 8, -9, 1.2, 0, 6.29); ctx.fill(); if (ac) { ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.arc(-24 + l * 8, -9, 3, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1; } }
      if (bingo) {
        // cartela na parede, com os números marcados um a um
        ctx.fillStyle = "#F4F1EA"; ctx.fillRect(-24, -5, 22, 19);
        var marca = Math.floor(t * 0.8 + p.fase) % 10;
        for (var q = 0; q < 9; q++) {
          var qx = -21 + (q % 3) * 7, qy = -1.5 + Math.floor(q / 3) * 6;
          ctx.fillStyle = "#2B3A4C"; ctx.font = "700 3.6px system-ui, sans-serif"; ctx.fillText(String([7, 23, 41, 12, 35, 58, 4, 66, 19][q]), qx + 1.6, qy + 0.4);
          if (q < marca) { ctx.fillStyle = "rgba(224,40,60,0.55)"; ctx.beginPath(); ctx.arc(qx + 1.6, qy + 0.4, 2.6, 0, 6.29); ctx.fill(); }
        }
        // globo girando com as bolinhas lá dentro
        ctx.save(); ctx.translate(13, 4);
        ctx.strokeStyle = "#C9A227"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(0, 3); ctx.lineTo(6, 10); ctx.stroke();
        ctx.fillStyle = "rgba(220,240,255,0.25)"; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 6.29); ctx.fill();
        ctx.strokeStyle = "#E8C873"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 6.29); ctx.stroke();
        var gi = t * 2.4;
        ctx.beginPath(); ctx.ellipse(0, 0, Math.abs(Math.cos(gi)) * 8, 8, 0, 0, 6.29); ctx.stroke();
        for (var k = 0; k < 6; k++) { var a = gi + k * 1.05; ctx.fillStyle = cs[k]; ctx.beginPath(); ctx.arc(Math.cos(a) * 4.5, 2 + Math.sin(a * 1.3) * 3, 1.5, 0, 6.29); ctx.fill(); }
        ctx.restore();
      } else {
        // laguinho com os peixinhos nadando em roda: cada um vira para onde nada, mexendo o rabo
        var ga = ctx.createLinearGradient(0, 2, 0, 14); ga.addColorStop(0, "#4FA8E0"); ga.addColorStop(1, "#1E5F96");
        ctx.fillStyle = ga; ctx.beginPath(); ctx.ellipse(0, 8, 20, 6, 0, 0, 6.29); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.ellipse(0, 8, 19, 5.3, 0, 0, 6.29); ctx.clip();
        ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 0.4;
        for (var o = 0; o < 2; o++) { var co = (t * 0.5 + o * 0.5) % 1; ctx.globalAlpha = 1 - co; ctx.beginPath(); ctx.ellipse(-6 + o * 12, 8 + o, 2 + co * 6, 0.7 + co * 1.8, 0, 0, 6.29); ctx.stroke(); }
        ctx.globalAlpha = 1;
        var peixes = [];
        for (var f = 0; f < 5; f++) { var af = t * 0.7 + f * 1.257; peixes.push({ f: f, a: af, x: Math.cos(af) * 13, y: 8 + Math.sin(af) * 3 }); }
        peixes.sort(function (m1, m2) { return m1.y - m2.y; });   // os de trás primeiro
        peixes.forEach(function (q) {
          var vx = -Math.sin(q.a) * 13, vy = Math.cos(q.a) * 3, ang = Math.atan2(vy, vx), rab = Math.sin(t * 9 + q.f * 2) * 0.45, perto = 0.85 + 0.15 * Math.sin(q.a);
          ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(ang); ctx.scale(perto, perto);
          ctx.fillStyle = cs[q.f % cs.length];
          ctx.save(); ctx.translate(-2.6, 0); ctx.rotate(rab); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-2.6, -1.6); ctx.lineTo(-2.2, 0); ctx.lineTo(-2.6, 1.6); ctx.closePath(); ctx.fill(); ctx.restore();   // rabo
          ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 1.6, 0, 0, 6.29); ctx.fill();   // corpo
          ctx.globalAlpha = 0.35; ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(0.4, -0.6, 2, 0.5, 0, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(1.8, -0.35, 0.55, 0, 6.29); ctx.fill();
          ctx.fillStyle = "#14110F"; ctx.beginPath(); ctx.arc(1.95, -0.35, 0.28, 0, 6.29); ctx.fill();   // olho
          ctx.restore();
        });
        ctx.restore();
        ctx.strokeStyle = "#8A5A30"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 8, 20, 6, 0, 0, 6.29); ctx.stroke();
        // a varinha de pescar: desce, fisga e sobe com o peixe
        var c = ((t * 0.3 + p.fase) % 1), sobe = c < 0.5 ? 0 : Math.sin((c - 0.5) / 0.5 * Math.PI);
        ctx.strokeStyle = "#C08A4E"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(24, -6); ctx.lineTo(8, -10 - sobe * 3); ctx.stroke();
        ctx.strokeStyle = "#E8EEF2"; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(8, -10 - sobe * 3); ctx.lineTo(8, 7 - sobe * 12); ctx.stroke();
        if (sobe > 0.1) {
          ctx.fillStyle = "#FF8A3D"; ctx.save(); ctx.translate(8, 10 - sobe * 12); ctx.rotate(-1.57 + Math.sin(t * 14) * 0.25);
          ctx.beginPath(); ctx.ellipse(0, 0, 3, 1.5, 0, 0, 6.29); ctx.fill();
          ctx.save(); ctx.translate(-2.4, 0); ctx.rotate(Math.sin(t * 16) * 0.5); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-2.4, -1.5); ctx.lineTo(-2.4, 1.5); ctx.closePath(); ctx.fill(); ctx.restore();
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(1.7, -0.35, 0.5, 0, 6.29); ctx.fill(); ctx.fillStyle = "#14110F"; ctx.beginPath(); ctx.arc(1.85, -0.35, 0.25, 0, 6.29); ctx.fill();
          ctx.restore();
        }
      }
      // balcão de madeira na frente
      ctx.fillStyle = "#B07A45"; ctx.fillRect(-29, 16, 58, 5); ctx.fillStyle = "#8A5A30"; ctx.fillRect(-27, 21, 54, 12);
      ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 0.6; ctx.beginPath(); for (var tb = -20; tb <= 20; tb += 10) { ctx.moveTo(tb, 21); ctx.lineTo(tb, 33); } ctx.stroke();
    } },

    // Festa junina: o pau de sebo, com o prêmio lá em cima e a criança subindo e escorregando
    paudesebo: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-27, -48, 27, 37], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 33, 22, 2.5, 0, 0, 6.29); ctx.fill();
      // o mastro lustroso de sebo, com a base de terra
      var g = ctx.createLinearGradient(-2.5, 0, 2.5, 0); g.addColorStop(0, "#6B4A2E"); g.addColorStop(0.4, "#C9965F"); g.addColorStop(1, "#5A3A1E");
      ctx.fillStyle = g; ctx.fillRect(-2.2, -38, 4.4, 71);
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 3); ctx.fillRect(-1, -36, 0.8, 67); ctx.globalAlpha = 1;
      ctx.fillStyle = "#7A5A3A"; ctx.beginPath(); ctx.ellipse(0, 33, 9, 2.4, 0, 0, 6.29); ctx.fill();
      // o prêmio no alto: saquinho de dinheiro e fitas coloridas balançando
      for (var f = 0; f < 5; f++) { ctx.strokeStyle = C.junina[f]; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(-8 + f * 4 + Math.sin(t * 2 + f) * 2, -32, -10 + f * 5 + Math.sin(t * 2.4 + f) * 3, -26); ctx.stroke(); }
      ctx.fillStyle = "#E8C27A"; ctx.beginPath(); ctx.moveTo(-5, -39); ctx.quadraticCurveTo(-7, -46, 0, -46); ctx.quadraticCurveTo(7, -46, 5, -39); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#C9965F"; ctx.fillRect(-2.6, -47.5, 5.2, 2);
      ctx.fillStyle = "#3E7B45"; ctx.font = "800 4.6px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$", 0, -41.8);
      // a criança: sobe devagar, quase chega, e escorrega de volta
      var c = ((t * 0.16 + p.fase) % 1), alt = c < 0.75 ? (c / 0.75) * 0.85 : 0.85 * (1 - (c - 0.75) / 0.25), y = 26 - alt * 52, pux = c < 0.75 ? Math.sin(t * 6) : 0;
      ctx.save(); ctx.translate(0, y);
      ctx.strokeStyle = "#1F5FB0"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-1, 2); ctx.lineTo(-5, 6 + pux); ctx.lineTo(-2.5, 9); ctx.moveTo(1, 2); ctx.lineTo(5, 5 - pux); ctx.lineTo(2.5, 8); ctx.stroke();
      ctx.fillStyle = "#FF4D5E"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-3.6, -8, 7.2, 10.5, 2); else ctx.rect(-3.6, -8, 7.2, 10.5); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(-1.5, -5, 0.7, 0, 6.29); ctx.arc(1.4, -2, 0.7, 0, 6.29); ctx.arc(-1, 1, 0.7, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = "#C98A5A"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-3, -6); ctx.lineTo(-2.3, -14 - pux); ctx.moveTo(3, -6); ctx.lineTo(2.3, -12 + pux); ctx.stroke();
      ctx.fillStyle = "#C98A5A"; ctx.beginPath(); ctx.arc(0, -11.5, 3.6, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#E8C27A"; ctx.beginPath(); ctx.ellipse(0, -14, 6.4, 1.6, 0, 0, 6.29); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -15, 3.3, 2.4, 0, Math.PI, 0); ctx.fill();
      ctx.restore();
      // a torcida: chão de terra batida com bandeirinhas fincadas
      ctx.fillStyle = "#5A4630"; ctx.fillRect(-26, 31, 52, 3);
      [[-18, "#FFD45C"], [18, "#2EE59D"]].forEach(function (b, i) {
        ctx.strokeStyle = "#C9B79C"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(b[0], 32); ctx.lineTo(b[0], 14); ctx.stroke();
        ctx.fillStyle = b[1]; ctx.beginPath(); ctx.moveTo(b[0], 14); ctx.lineTo(b[0] + 7 + Math.sin(t * 3 + i) * 0.8, 15.5); ctx.lineTo(b[0], 19); ctx.fill();
      });
    } },

    // Independência (7/9/1822): a Guarda de Honra de D. Pedro saudando de espada erguida, na
    // margem do Ipiranga, com as serras ao fundo (como no quadro de Pedro Américo)
    guarda: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-50, -36, 50, 37], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      paisagemIpiranga(t, p.fase, 1);
      cavaleiro(-24, 18, 0.36, t, p.fase + 1.1, "guarda1");
      cavaleiro(6, 17, 0.36, t, p.fase + 2.3, "guarda2");
      cavaleiro(-10, 25, 0.42, t, p.fase, "guarda0");
      cavaleiro(26, 26, 0.42, t, p.fase + 0.6, "guarda1");
    } },

    // Natal: Papai Noel acenando, com o saco de presentes nas costas, na neve
    papainoel: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-31, -36, 31, 38], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var resp = Math.sin(t * 1.6 + p.fase) * 0.4, ac = Math.sin(t * 6 + p.fase);
      // neve no chão
      ctx.fillStyle = "#EEF4FA"; ctx.beginPath(); ctx.ellipse(0, 33, 30, 4, 0, 0, 6.29); ctx.fill();
      // saco de presentes atrás
      ctx.fillStyle = "#8A5A30"; ctx.beginPath(); ctx.ellipse(-12, 4, 11, 13, -0.3, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#A8743F"; ctx.beginPath(); ctx.ellipse(-14, 1, 5, 7, -0.3, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FF4D5E"; ctx.fillRect(-17, -12, 6, 6); ctx.fillStyle = "#FFD45C"; ctx.fillRect(-14.6, -12, 1.2, 6);
      ctx.fillStyle = "#2EE59D"; ctx.fillRect(-9, -10, 5, 5);
      ctx.save(); ctx.translate(0, resp);
      // botas e calça
      ctx.fillStyle = "#14110F"; ctx.beginPath(); if (ctx.roundRect) { ctx.roundRect(-7, 26, 6, 6, 1.5); ctx.roundRect(1, 26, 6, 6, 1.5); } else { ctx.rect(-7, 26, 6, 6); ctx.rect(1, 26, 6, 6); } ctx.fill();
      ctx.fillStyle = "#C8102E"; ctx.fillRect(-6, 16, 4.5, 11); ctx.fillRect(1.5, 16, 4.5, 11);
      // casaco vermelho com barra branca e o cinto
      ctx.fillStyle = "#E0283C"; ctx.beginPath(); ctx.moveTo(-10, 20); ctx.quadraticCurveTo(-11, -2, 0, -6); ctx.quadraticCurveTo(11, -2, 10, 20); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-10.5, 17.5, 21, 3.5); ctx.fillRect(-1.2, -4, 2.4, 22);
      ctx.fillStyle = "#14110F"; ctx.fillRect(-10.5, 9, 21, 3); ctx.fillStyle = "#FFD45C"; ctx.fillRect(-2.2, 8.5, 4.4, 4); ctx.fillStyle = "#14110F"; ctx.fillRect(-1, 9.6, 2, 1.8);
      // braço segurando o saco e braço acenando
      ctx.strokeStyle = "#E0283C"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-8, -1); ctx.lineTo(-13, -8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, -1); ctx.lineTo(13 + ac * 1.5, -11); ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-13.5, -9, 2.2, 0, 6.29); ctx.arc(13.6 + ac * 1.6, -13, 2.4, 0, 6.29); ctx.fill();
      // rosto, barba branca, nariz vermelho e óculos
      ctx.fillStyle = "#F0C8A0"; ctx.beginPath(); ctx.arc(0, -13, 6, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.moveTo(-6.5, -13); ctx.quadraticCurveTo(-7, -1, 0, 2); ctx.quadraticCurveTo(7, -1, 6.5, -13); ctx.quadraticCurveTo(0, -9, -6.5, -13); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-2.4, -10.5, 2.6, 1.2, 0.3, 0, 6.29); ctx.ellipse(2.4, -10.5, 2.6, 1.2, -0.3, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#E86A6A"; ctx.beginPath(); ctx.arc(0, -12, 1.2, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#2A1E17"; ctx.beginPath(); ctx.arc(-2.2, -14.4, 0.6, 0, 6.29); ctx.arc(2.2, -14.4, 0.6, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#C9A227"; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.arc(-2.2, -14.4, 1.5, 0, 6.29); ctx.moveTo(3.7, -14.4); ctx.arc(2.2, -14.4, 1.5, 0, 6.29); ctx.stroke();
      // gorro com o pompom balançando
      var bal = Math.sin(t * 2.2 + p.fase) * 1.5;
      ctx.fillStyle = "#E0283C"; ctx.beginPath(); ctx.moveTo(-6.5, -17); ctx.quadraticCurveTo(-2, -28, 8 + bal, -24); ctx.quadraticCurveTo(3, -24, 6.5, -17); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-7.5, -19, 15, 3.6, 1.8); else ctx.rect(-7.5, -19, 15, 3.6); ctx.fill();
      ctx.beginPath(); ctx.arc(8.6 + bal, -23.6, 2.4, 0, 6.29); ctx.fill();
      ctx.restore();
    } },

    // 9 de Julho (Revolução Constitucionalista de 1932): o capacete do soldado paulista dentro da
    // coroa de louros, com a fita preta, branca e vermelha e o ano; um brilho passa pelo aço
    capacete32: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-30, -32, 30, 32], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      // coroa de louros: dois ramos subindo pelos lados
      [-1, 1].forEach(function (ld) {
        ctx.strokeStyle = "#6E8B3D"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, 2, 25, ld < 0 ? 2.2 : 0.94, ld < 0 ? 3.9 : -0.76, ld > 0); ctx.stroke();
        for (var k = 0; k < 8; k++) {
          var a = ld < 0 ? 2.3 + k * 0.2 : 0.84 - k * 0.2, x = Math.cos(a) * 25, y = 2 + Math.sin(a) * 25, mx = Math.sin(t * 1.6 + k + ld) * 0.12;
          ctx.save(); ctx.translate(x, y); ctx.rotate(a + (ld < 0 ? -0.6 : 0.6 + Math.PI) + mx);
          ctx.fillStyle = k % 2 ? "#7FA34A" : "#5E8236"; ctx.beginPath(); ctx.ellipse(0, -3.4, 1.7, 3.8, 0, 0, 6.29); ctx.fill();
          ctx.restore();
        }
      });
      // o capacete de aço
      var g = ctx.createLinearGradient(-16, -20, 16, 10); g.addColorStop(0, "#9AA58A"); g.addColorStop(0.5, "#6E7A5C"); g.addColorStop(1, "#4A5340");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-17, 6); ctx.quadraticCurveTo(-17, -20, 0, -20); ctx.quadraticCurveTo(17, -20, 17, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#4A5340"; ctx.beginPath(); ctx.ellipse(0, 6, 22, 4, 0, 0, 6.29); ctx.fill();   // aba
      ctx.fillStyle = "#5C6650"; ctx.beginPath(); ctx.ellipse(0, 5, 20, 2.6, 0, 0, 6.29); ctx.fill();
      // brasão de São Paulo na frente
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.moveTo(-4.5, -11); ctx.lineTo(4.5, -11); ctx.lineTo(4.5, -4); ctx.quadraticCurveTo(0, 0, -4.5, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#E0283C"; ctx.fillRect(-4.5, -11, 9, 2.2); ctx.fillStyle = "#1F2933"; ctx.fillRect(-1, -8.4, 2, 5.6);
      // brilho correndo pelo aço
      ctx.save(); ctx.beginPath(); ctx.moveTo(-17, 6); ctx.quadraticCurveTo(-17, -20, 0, -20); ctx.quadraticCurveTo(17, -20, 17, 6); ctx.closePath(); ctx.clip();
      var gl = ((t * 0.3 + p.fase) % 1) * 60 - 30, gg = ctx.createLinearGradient(gl - 6, -20, gl + 6, 6); gg.addColorStop(0, "rgba(255,255,255,0)"); gg.addColorStop(0.5, "rgba(255,255,255,0.4)"); gg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gg; ctx.fillRect(-18, -21, 36, 28); ctx.restore();
      // fita com as cores de São Paulo e o ano
      var on = Math.sin(t * 2 + p.fase) * 1;
      ctx.fillStyle = "#1F2933"; ctx.beginPath(); ctx.moveTo(-20, 16); ctx.lineTo(-26, 22 + on); ctx.lineTo(-22, 22 + on); ctx.lineTo(-24, 26 + on); ctx.lineTo(-15, 21); ctx.fill();
      ctx.beginPath(); ctx.moveTo(20, 16); ctx.lineTo(26, 22 - on); ctx.lineTo(22, 22 - on); ctx.lineTo(24, 26 - on); ctx.lineTo(15, 21); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-18, 12, 36, 10, 2); else ctx.rect(-18, 12, 36, 10); ctx.fill();
      ctx.fillStyle = "#1F2933"; ctx.fillRect(-18, 12, 36, 2); ctx.fillStyle = "#E0283C"; ctx.fillRect(-18, 20, 36, 2);
      ctx.fillStyle = "#1F2933"; ctx.font = "800 6.4px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("1932", 0, 17.2);
    } },

    // Dia do Servidor Público (28/10): o carimbo desce na papelada, carimba e o selo fica no papel
    carimbo: { r: [20, 22], a: [0.9, 1], anda: [0, 0], gira: false, u: [-30, -34, 30, 34], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var c = (t * 0.28 + p.fase) % 1;
      var desce = c < 0.3 ? 0 : c < 0.4 ? (c - 0.3) / 0.1 : c < 0.5 ? 1 : c < 0.65 ? 1 - (c - 0.5) / 0.15 : 0;
      var selo = c < 0.42 ? 0 : c < 0.92 ? 1 : 1 - (c - 0.92) / 0.08;
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 31, 27, 2.5, 0, 0, 6.29); ctx.fill();
      // a pilha de papéis e a folha de cima
      ctx.fillStyle = "#C9CED3"; ctx.save(); ctx.translate(2, 2); ctx.rotate(0.05); ctx.fillRect(-24, 2, 48, 27); ctx.restore();
      ctx.fillStyle = "#F4F1EA"; ctx.fillRect(-24, 1, 48, 28);
      ctx.fillStyle = "#1F4FA8"; ctx.font = "800 4.2px system-ui, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("SERVIÇO PÚBLICO", -21, 5.5);
      ctx.strokeStyle = "#B9C3CC"; ctx.lineWidth = 0.7; ctx.beginPath(); for (var l = 0; l < 4; l++) { ctx.moveTo(-21, 11 + l * 4.4); ctx.lineTo(l === 3 ? -4 : 6, 11 + l * 4.4); } ctx.stroke();
      // o selo vermelho que fica no papel
      if (selo > 0) {
        ctx.save(); ctx.translate(13, 18); ctx.rotate(-0.2); ctx.globalAlpha = selo * 0.9;
        ctx.strokeStyle = "#C0392B"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 6.29); ctx.stroke(); ctx.lineWidth = 0.5; ctx.beginPath(); ctx.arc(0, 0, 6.4, 0, 6.29); ctx.stroke();
        ctx.fillStyle = "#C0392B"; ctx.textAlign = "center"; ctx.font = "800 4.4px system-ui, sans-serif"; ctx.fillText("28/10", 0, -0.6); ctx.font = "700 2.4px system-ui, sans-serif"; ctx.fillText("SERVIDOR", 0, 3.4);
        ctx.restore(); ctx.globalAlpha = 1;
      }
      // o carimbo: cabo de madeira e a base, descendo e subindo
      var y = -11 + desce * 9, amassa = c > 0.4 && c < 0.5 ? 0.92 : 1;
      ctx.save(); ctx.translate(13, y);
      ctx.fillStyle = "#8A5A30"; ctx.beginPath(); ctx.ellipse(0, -12, 4.6, 3.6, 0, 0, 6.29); ctx.fill();   // pegador
      ctx.fillStyle = "#A8743F"; ctx.fillRect(-1.8, -10, 3.6, 8);                                         // cabo
      ctx.scale(1, amassa);
      ctx.fillStyle = "#2B3A4C"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-8, -3, 16, 5, 1.2); else ctx.rect(-8, -3, 16, 5); ctx.fill();   // base
      ctx.fillStyle = "#C0392B"; ctx.fillRect(-7.5, 2, 15, 1.4);                                          // borracha com tinta
      ctx.restore();
      // tracinhos da batida
      if (c > 0.4 && c < 0.52) {
        ctx.strokeStyle = "rgba(255,212,92," + (1 - (c - 0.4) / 0.12) + ")"; ctx.lineWidth = 0.9; ctx.lineCap = "round";
        [[-1, -0.6], [-1, 0.2], [1, -0.6], [1, 0.2]].forEach(function (q) { ctx.beginPath(); ctx.moveTo(13 + q[0] * 10, 0 + q[1] * 6); ctx.lineTo(13 + q[0] * 14, -2 + q[1] * 9); ctx.stroke(); });
      }
    } },

    // mês sem feriado: a folhinha do mês com os dias passando um a um (todos comuns, nenhum em
    // vermelho) e a lupa procurando um feriado que não aparece
    folhinha: { r: [17, 18], a: [0.9, 1], anda: [0, 0], gira: false, u: [-30, -32, 33, 34], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      var c = ((t * 0.08 + p.fase) % 1), dias = Math.floor(c * 30);
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 31, 26, 2.5, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#F4F6F8"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-24, -24, 48, 54, 3); else ctx.rect(-24, -24, 48, 54); ctx.fill();
      ctx.fillStyle = "#5F6E7A"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-24, -24, 48, 11, [3, 3, 0, 0]); else ctx.rect(-24, -24, 48, 11); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.font = "800 5.4px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("DIAS ÚTEIS", 0, -18.4);
      ctx.fillStyle = "#9AA8B4"; for (var a = -16; a <= 16; a += 8) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(a - 1, -28, 2, 7, 1); else ctx.rect(a - 1, -28, 2, 7); ctx.fill(); }
      // a grade dos dias: os que já passaram ganham um risco
      for (var d = 0; d < 30; d++) {
        var x = -19 + (d % 6) * 7.6, y = -8 + Math.floor(d / 6) * 7.4;
        ctx.fillStyle = d < dias ? "#B9C3CC" : "#2B3A4C"; ctx.font = "700 4.2px system-ui, sans-serif"; ctx.fillText(String(d + 1), x, y);
        if (d < dias) { ctx.strokeStyle = "#7E8C98"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(x - 2.6, y + 2); ctx.lineTo(x + 2.6, y - 2); ctx.stroke(); }
      }
      // a lupa passeando pela folhinha, procurando um dia vermelho
      var lx = Math.sin(t * 0.9 + p.fase) * 14, ly = 4 + Math.sin(t * 1.3 + p.fase) * 12;
      ctx.save(); ctx.translate(lx + 6, ly + 4);
      ctx.strokeStyle = "#8A5A30"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(5, 5); ctx.lineTo(11, 11); ctx.stroke();
      ctx.fillStyle = "rgba(180,220,255,0.28)"; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#5F6E7A"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.29); ctx.stroke();
      ctx.strokeStyle = "#FFFFFF"; ctx.globalAlpha = 0.6; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(0, 0, 5, 3.6, 4.6); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.restore();
    } },

    // mês sem feriado: a xícara de café da rotina de trabalho — o café fumega em fios que sobem e
    // somem, num pires com uma colherzinha, e de vez em quando ela dá um "gole" (o nível baixa e volta)
    cafe: { r: [17, 18], a: [0.9, 1], anda: [0, 0], gira: false, u: [-26, -30, 26, 34], tam: function (p) { return p.r * 2; }, d: function (p, t) {
      var s = p.r * 2 / 50; ctx.scale(s, s);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 31, 24, 2.5, 0, 0, 6.29); ctx.fill();
      // o pires
      var gp = ctx.createLinearGradient(0, 24, 0, 30); gp.addColorStop(0, "#F4F6F8"); gp.addColorStop(1, "#B9C3CC");
      ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(0, 27, 23, 4.2, 0, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "rgba(95,110,122,0.6)"; ctx.lineWidth = 0.7; ctx.stroke();
      ctx.fillStyle = "#DDE3E8"; ctx.beginPath(); ctx.ellipse(0, 26.2, 14, 2.2, 0, 0, 6.29); ctx.fill();
      // a colherzinha encostada no pires
      ctx.strokeStyle = "#9AA8B4"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(15, 25.5); ctx.lineTo(22, 22.5); ctx.stroke();
      ctx.fillStyle = "#9AA8B4"; ctx.beginPath(); ctx.ellipse(13.5, 26.2, 2.4, 1.3, -0.4, 0, 6.29); ctx.fill();
      // a asa da xícara
      ctx.strokeStyle = "#E9EEF2"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.ellipse(15, 11, 5.5, 6, 0, -1.3, 1.4); ctx.stroke();
      ctx.strokeStyle = "rgba(95,110,122,0.5)"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.ellipse(15, 11, 7.2, 7.7, 0, -1.25, 1.35); ctx.stroke();
      // o corpo da xícara, com uma faixa azul e um coraçãozinho
      ctx.beginPath(); ctx.moveTo(-15, 1); ctx.lineTo(15, 1); ctx.bezierCurveTo(15, 16, 10, 25, 0, 25); ctx.bezierCurveTo(-10, 25, -15, 16, -15, 1); ctx.closePath();
      var gx = ctx.createLinearGradient(-15, 0, 15, 0); gx.addColorStop(0, "#DDE3E8"); gx.addColorStop(0.35, "#FFFFFF"); gx.addColorStop(1, "#C9D2DA");
      ctx.fillStyle = gx; ctx.fill(); ctx.strokeStyle = "rgba(95,110,122,0.6)"; ctx.lineWidth = 0.7; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.fillStyle = "#5B8FD9"; ctx.fillRect(-16, 7, 32, 3); ctx.restore();
      ctx.fillStyle = "#FF8AA6"; ctx.beginPath(); ctx.moveTo(0, 18.5); ctx.bezierCurveTo(-3.6, 15.5, -2.2, 12.6, 0, 14.2); ctx.bezierCurveTo(2.2, 12.6, 3.6, 15.5, 0, 18.5); ctx.fill();
      // a boca da xícara com o café (o nível baixa num gole e volta)
      var c = (t * 0.12 + p.fase) % 1, gole = c > 0.85 ? Math.sin((c - 0.85) / 0.15 * Math.PI) : 0;
      ctx.fillStyle = "#F4F6F8"; ctx.beginPath(); ctx.ellipse(0, 1, 15, 3.4, 0, 0, 6.29); ctx.fill(); ctx.stroke();
      var gcf = ctx.createRadialGradient(-3, 1, 0.5, 0, 1.4, 13); gcf.addColorStop(0, "#A8703F"); gcf.addColorStop(1, "#5A3418");
      ctx.fillStyle = gcf; ctx.beginPath(); ctx.ellipse(0, 1.4 + gole * 0.8, 13 - gole * 0.8, 2.6 - gole * 0.3, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = "rgba(255,240,220,0.5)"; ctx.beginPath(); ctx.ellipse(-4, 0.9 + gole * 0.8, 3, 0.7, 0, 0, 6.29); ctx.fill();
      // a fumaça: três fios ondulados que sobem, abrem e somem
      for (var f = 0; f < 3; f++) {
        var v = (t * 0.35 + f / 3 + p.fase) % 1, x0 = (f - 1) * 5.5;
        ctx.globalAlpha = Math.sin(v * Math.PI) * 0.7; ctx.strokeStyle = "#E9EEF2"; ctx.lineWidth = 1.6 - v * 0.6;
        ctx.beginPath(); ctx.moveTo(x0, -2 - v * 6);
        for (var k = 1; k <= 8; k++) { var yy = -2 - v * 6 - k * 2.6; ctx.lineTo(x0 + Math.sin(k * 0.9 + t * 2.5 + f * 2) * (1.2 + k * 0.35), yy); }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // reflexo na porcelana
      ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.beginPath(); ctx.ellipse(-9.5, 12, 1.2, 4.5, 0.15, 0, 6.29); ctx.fill();
    } }
  };

  // desenha uma figura de várias partes numa tela à parte e cola com a transparência de uma vez só
  // (sem isso, as partes que se sobrepõem ficam com emendas mais claras)
  var oc = null, octx = null;
  function isolado(x, y, tam, alfa, fn) {
    var d = Math.min(2, window.devicePixelRatio || 1), px = Math.ceil(tam * 2 * d);
    if (!oc) { oc = document.createElement("canvas"); octx = oc.getContext("2d"); }
    if (oc.width < px) { oc.width = px; oc.height = px; }
    // estado limpo a cada figura: um recorte (clip) que sobrou da figura anterior não corta a próxima
    if (octx.reset) octx.reset(); else { octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, px, px); }
    octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, px, px);
    octx.setTransform(d, 0, 0, d, tam * d, tam * d); octx.globalAlpha = 1;
    var s0 = ctx; ctx = octx;
    try { fn(); } finally { ctx = s0; }
    var a0 = ctx.globalAlpha; ctx.globalAlpha = alfa;
    ctx.drawImage(oc, 0, 0, px, px, x - tam, y - tam, tam * 2, tam * 2);
    ctx.globalAlpha = a0;
  }

  // as pontas da cena (de -50 a 50) somem de leve, sem caixa em volta; vale para o que já foi desenhado
  function bordasSuaves() {
    var gm = ctx.createLinearGradient(-50, 0, 50, 0); gm.addColorStop(0, "rgba(0,0,0,0)"); gm.addColorStop(0.14, "#000"); gm.addColorStop(0.86, "#000"); gm.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save(); ctx.globalCompositeOperation = "destination-in"; ctx.fillStyle = gm; ctx.fillRect(-50, -50, 100, 100); ctx.restore();
  }
  // cavaleiro (montaria) com os cascos no chão em (x, y), no tamanho k
  function cavaleiro(x, y, k, t, fase, quem) { ctx.save(); ctx.translate(x, y - 32.4 * k); ctx.scale(k, k); montaria(t, fase, quem); ctx.restore(); }
  // a imagem de Aparecida pequenina: manto azul, rosto escuro e coroa (inteira) ou só o corpo
  function imagemAparecida(x, y, e, inteira) {
    ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
    ctx.fillStyle = "#1F3A93"; ctx.beginPath(); ctx.moveTo(0, -5); ctx.quadraticCurveTo(3.6, -4, 4, 6); ctx.lineTo(-4, 6); ctx.quadraticCurveTo(-3.6, -4, 0, -5); ctx.fill();
    ctx.strokeStyle = "#E8C873"; ctx.lineWidth = 0.6; ctx.stroke();
    ctx.fillStyle = "#3B2A20"; ctx.beginPath(); ctx.moveTo(-0.8, -1); ctx.lineTo(0.8, -1); ctx.lineTo(0, 1.4); ctx.fill();   // as mãos postas
    if (inteira) {
      ctx.fillStyle = "#3B2A20"; ctx.beginPath(); ctx.arc(0, -6.6, 1.8, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FFD45C"; ctx.beginPath(); ctx.moveTo(-1.8, -8); ctx.lineTo(-2, -10.4); ctx.lineTo(-0.9, -9.2); ctx.lineTo(0, -11); ctx.lineTo(0.9, -9.2); ctx.lineTo(2, -10.4); ctx.lineTo(1.8, -8); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // a paisagem do Ipiranga, de -50 a 50: serras ao fundo, colinas, o riacho correndo no meio e a
  // margem de capim na frente (lado 0: a colina de D. Pedro; lado 1: o campo da Guarda de Honra)
  function paisagemIpiranga(t, fase, lado) {
    ctx.save();
    var serra = lado ? [[-38, -10], [-24, -2], [-8, -16], [10, -4], [28, -12], [50, -2]] : [[-36, -4], [-22, -16], [-6, -6], [12, -14], [30, -4], [50, -10]];
    ctx.fillStyle = "#3D5A78"; ctx.beginPath(); ctx.moveTo(-50, 14); ctx.lineTo(-50, -2);
    serra.forEach(function (q) { ctx.lineTo(q[0], q[1]); }); ctx.lineTo(50, 14); ctx.fill();
    ctx.fillStyle = "#53728F"; ctx.beginPath(); ctx.moveTo(-50, 16); ctx.lineTo(-50, 6);
    serra.forEach(function (q, i) { ctx.lineTo(q[0] - 6, q[1] * 0.45 + 8 + (i & 1) * 2); }); ctx.lineTo(50, 16); ctx.fill();
    // colinas verdes
    ctx.fillStyle = "#4A7A43"; ctx.beginPath();
    if (lado) { ctx.moveTo(-50, 30); ctx.lineTo(-50, 16); ctx.quadraticCurveTo(0, 10, 50, 18); ctx.lineTo(50, 30); }
    else { ctx.moveTo(-50, 30); ctx.lineTo(-50, 24); ctx.quadraticCurveTo(4, 8, 50, 22); ctx.lineTo(50, 30); }
    ctx.fill();
    ctx.fillStyle = "#5C9450"; ctx.beginPath();
    if (lado) { ctx.moveTo(-50, 30); ctx.lineTo(-50, 22); ctx.quadraticCurveTo(0, 18, 50, 24); ctx.lineTo(50, 30); }
    else { ctx.moveTo(-50, 30); ctx.lineTo(-50, 26); ctx.quadraticCurveTo(4, 14, 50, 25); ctx.lineTo(50, 30); }
    ctx.fill();
    // o riacho do Ipiranga
    ctx.fillStyle = "#3F8FC8"; ctx.beginPath(); ctx.moveTo(-50, 27); ctx.quadraticCurveTo(0, 32, 50, 26); ctx.lineTo(50, 32); ctx.quadraticCurveTo(0, 37, -50, 33); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(230,244,255,0.7)"; ctx.lineWidth = 0.7; ctx.setLineDash([3, 4]); ctx.lineDashOffset = -t * 5;
    ctx.beginPath(); ctx.moveTo(-50, 30); ctx.quadraticCurveTo(0, 34.5, 50, 29); ctx.stroke(); ctx.setLineDash([]);
    // margem de cá com capim balançando
    ctx.fillStyle = "#3E7A3C"; ctx.beginPath(); ctx.moveTo(-50, 36); ctx.lineTo(-50, 33); ctx.quadraticCurveTo(0, 37, 50, 32); ctx.lineTo(50, 36); ctx.fill();
    ctx.fillStyle = "#4F8A45"; for (var k = 0; k < 24; k++) { var bx = -48 + k * 4.2, ba = Math.sin(t * 1.8 + k) * 0.7, by = 33.5 + Math.sin(k) * 0.4; ctx.beginPath(); ctx.moveTo(bx - 0.9, by + 2); ctx.lineTo(bx + ba, by - 2.5 - (k % 3)); ctx.lineTo(bx + 0.9, by + 2); ctx.fill(); }
    ctx.restore();
    bordasSuaves();
  }

  // cavalo empinando de leve, com o cavaleiro: Deodoro acenando com o quepe (15/11/1889, Campo de
  // Santana) ou D. Pedro de espada erguida (7/9/1822, às margens do Ipiranga). Desenho em unidades
  // de -50 a 50, com o cavalo virado para a direita
  function montaria(t, fase, quem) {
    var pedro = quem === "pedro", guarda = quem.indexOf("guarda") === 0, gi = guarda ? (+quem.slice(6) || 0) % 3 : 0;
    var PELOS = [["#6B4226", "#4A2C18", "#8E5E38", "#1E140D"], ["#2E2420", "#1A1412", "#4A3C34", "#0E0A08"], ["#A0703F", "#7A5230", "#C49262", "#3A2616"]];
    var pelo = pedro ? "#C9C2B8" : guarda ? PELOS[gi][0] : "#8B5A2B", sombra = pedro ? "#9E978D" : guarda ? PELOS[gi][1] : "#5E3B1C", luz = pedro ? "#E6E1DA" : guarda ? PELOS[gi][2] : "#B07A45", crina = pedro ? "#6E6A66" : guarda ? PELOS[gi][3] : "#24170F";
    var resp = Math.sin(t * 1.6 + fase), pata = Math.sin(t * 2.4 + fase), vento = Math.sin(t * 3 + fase);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    // sombra no chão
    ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.beginPath(); ctx.ellipse(0, 33, 30, 3.5, 0, 0, 6.29); ctx.fill();
    // cauda balançando
    ctx.strokeStyle = crina; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(-20, -5);
    ctx.bezierCurveTo(-30, -6 + vento, -30 + vento * 2, 6, -27 + vento * 3, 20); ctx.stroke();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-21, -3); ctx.bezierCurveTo(-27, 2, -25 + vento * 2, 10, -22 + vento * 3, 21); ctx.stroke();
    // pernas: coxa grossa, canela fina e casco escuro
    function perna(x0, y0, jx, jy, hx, hy, c) {
      ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(jx, jy); ctx.stroke();
      ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(jx, jy); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.fillStyle = "#2B2420"; ctx.beginPath(); ctx.ellipse(hx + 0.6, hy + 0.8, 2.4, 1.6, 0, 0, 6.29); ctx.fill();
    }
    perna(-9, 4, -11, 19, -8, 31, sombra);                         // traseira de trás
    perna(12, 4, 13, 19, 12, 31, sombra);                          // dianteira de trás, firme
    perna(-15, 3, -19, 17, -16, 31, pelo);                         // traseira da frente
    var lev = 0.5 + 0.5 * pata;                                    // dianteira da frente: pateia no ar
    perna(16, 3, 23 + lev * 2, 10 - lev * 2, 22 + lev * 3, 19 - lev * 5, pelo);
    // corpo com volume
    var gc = ctx.createLinearGradient(0, -11, 0, 11); gc.addColorStop(0, luz); gc.addColorStop(0.45, pelo); gc.addColorStop(1, sombra);
    ctx.fillStyle = gc; ctx.beginPath(); ctx.ellipse(-1, 0, 21, 10.5 + resp * 0.3, 0, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.arc(14, 1, 8.5, 0, 6.29); ctx.fill();     // peito
    ctx.beginPath(); ctx.arc(-15, -1, 9, 0, 6.29); ctx.fill();     // anca
    // pescoço e cabeça (balança de leve)
    ctx.save(); ctx.translate(15, -4); ctx.rotate(-0.04 + resp * 0.04);
    ctx.fillStyle = pelo; ctx.beginPath(); ctx.moveTo(-6, -3); ctx.quadraticCurveTo(-1, -17, 6, -24); ctx.lineTo(12, -21); ctx.quadraticCurveTo(9, -10, 8, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = luz; ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(-3, -4); ctx.quadraticCurveTo(1, -15, 6, -21); ctx.lineTo(7, -18); ctx.quadraticCurveTo(3, -10, 1, -3); ctx.fill(); ctx.globalAlpha = 1;
    // cabeça: testa, focinho e queixo
    ctx.fillStyle = pelo; ctx.beginPath(); ctx.moveTo(5, -26); ctx.quadraticCurveTo(9, -29, 13, -26); ctx.lineTo(23, -16); ctx.quadraticCurveTo(25, -12, 21, -11); ctx.lineTo(13, -14); ctx.quadraticCurveTo(9, -16, 8, -20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sombra; ctx.beginPath(); ctx.ellipse(21.5, -13, 2.8, 2.2, 0.6, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#1A1210"; ctx.beginPath(); ctx.arc(22.6, -13.8, 0.7, 0, 6.29); ctx.fill();   // narina
    ctx.beginPath(); ctx.ellipse(12.5, -22.5, 1.2, 0.9, 0.5, 0, 6.29); ctx.fill();                  // olho
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(12.8, -22.8, 0.35, 0, 6.29); ctx.fill();
    ctx.fillStyle = pelo; ctx.beginPath(); ctx.moveTo(7, -26); ctx.lineTo(8 + resp * 0.5, -31); ctx.lineTo(10, -26.5); ctx.fill();   // orelhas
    ctx.beginPath(); ctx.moveTo(9.5, -27); ctx.lineTo(11.5 + resp * 0.5, -31.5); ctx.lineTo(12.5, -26.5); ctx.fill();
    // arreios: cabeçada e rédea
    ctx.strokeStyle = "#3A2418"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(11, -26); ctx.lineTo(19, -12.5); ctx.moveTo(13, -18); ctx.lineTo(20.5, -16.5); ctx.stroke();
    ctx.fillStyle = "#FFD45C"; ctx.beginPath(); ctx.arc(19.5, -12.5, 0.9, 0, 6.29); ctx.fill();
    // crina ao vento
    ctx.strokeStyle = crina; ctx.lineWidth = 2.2;
    for (var i = 0; i < 6; i++) { var u = i / 5, mx = -5 + u * 12, my = -3 - u * 22; ctx.beginPath(); ctx.moveTo(mx, my); ctx.quadraticCurveTo(mx - 4, my + 1 + vento * 0.8, mx - 7 - i * 0.3, my + 4 + vento * 1.2); ctx.stroke(); }
    ctx.restore();
    // manta e sela
    ctx.fillStyle = pedro ? "#0F5E3A" : guarda ? "#7A1F2B" : "#1F3A93"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-11, -11, 17, 12, 2.5); else ctx.rect(-11, -11, 17, 12); ctx.fill();
    ctx.strokeStyle = "#FFD45C"; ctx.lineWidth = 1; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-10, -10, 15, 10, 2); else ctx.rect(-10, -10, 15, 10); ctx.stroke();
    ctx.fillStyle = "#4A2E1C"; ctx.beginPath(); ctx.ellipse(-2.5, -11, 8, 2.6, 0, 0, 6.29); ctx.fill();
    // rédea até a mão
    ctx.strokeStyle = "#3A2418"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(34, -16 + resp * 0.6); ctx.quadraticCurveTo(18, -10, 6, -19); ctx.stroke();
    // cavaleiro: perna com bota, tronco com farda, cabeça e braços
    var farda = pedro ? "#1E3F6B" : guarda ? "#24406E" : "#22356E", calca = pedro ? "#F1EDE4" : "#F1EDE4";
    ctx.strokeStyle = calca; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(-3, -13); ctx.lineTo(4, -6); ctx.stroke();
    ctx.strokeStyle = "#16110E"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(3, 4); ctx.stroke();
    ctx.fillStyle = "#16110E"; ctx.beginPath(); ctx.ellipse(4.5, 4.5, 2.8, 1.4, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#C9CED3"; ctx.beginPath(); ctx.arc(2.5, 5, 1, 0, 6.29); ctx.fill();   // espora
    var inc = resp * 0.5;
    ctx.save(); ctx.translate(-3, -13); ctx.rotate(-0.05 + inc * 0.02);
    ctx.fillStyle = farda; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(4.5, -18); ctx.quadraticCurveTo(0, -21, -4.5, -18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#000000"; ctx.globalAlpha = 0.18; ctx.fillRect(1.5, -18, 3, 18); ctx.globalAlpha = 1;
    ctx.fillStyle = "#FFD45C"; for (var b = 0; b < 4; b++) { ctx.beginPath(); ctx.arc(0.2, -15 + b * 3.6, 0.6, 0, 6.29); ctx.fill(); }   // botões
    ctx.fillStyle = pedro || guarda ? "#E0283C" : "#FFD45C"; ctx.fillRect(-5, -4, 10, 1.8);                       // faixa na cintura
    ctx.fillStyle = "#FFD45C"; ctx.beginPath(); ctx.ellipse(-3.8, -18, 2.6, 1.3, -0.2, 0, 6.29); ctx.ellipse(3.8, -18, 2.6, 1.3, 0.2, 0, 6.29); ctx.fill();   // dragonas
    ctx.strokeStyle = "#FFD45C"; ctx.lineWidth = 0.5; for (var f = -2; f <= 2; f++) { ctx.beginPath(); ctx.moveTo(-3.8 + f * 0.9, -17); ctx.lineTo(-3.8 + f * 0.9, -15.6); ctx.moveTo(3.8 + f * 0.9, -17); ctx.lineTo(3.8 + f * 0.9, -15.6); ctx.stroke(); }
    // braço da rédea
    ctx.strokeStyle = farda; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-3, -16); ctx.lineTo(3, -9); ctx.lineTo(9, -7); ctx.stroke();
    ctx.fillStyle = "#E0B48A"; ctx.beginPath(); ctx.arc(9.5, -7, 1.3, 0, 6.29); ctx.fill();
    // cabeça
    ctx.fillStyle = "#E0B48A"; ctx.fillRect(-1.2, -21.5, 2.4, 2.5);
    ctx.beginPath(); ctx.arc(0.3, -25, 3.9, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#3A2A20"; ctx.beginPath(); ctx.arc(2.4, -25.6, 0.45, 0, 6.29); ctx.fill();
    if (pedro) {
      ctx.fillStyle = "#3A2418"; ctx.beginPath(); ctx.arc(-0.3, -24, 3.9, 1.6, 3.4); ctx.fill();       // costeleta
      // bicorne preto com laço verde-amarelo
      ctx.fillStyle = "#14110F"; ctx.beginPath(); ctx.moveTo(-6.5, -27.5); ctx.quadraticCurveTo(0.3, -36, 7, -27.5); ctx.quadraticCurveTo(0.3, -29.5, -6.5, -27.5); ctx.fill();
      ctx.fillStyle = "#00A859"; ctx.beginPath(); ctx.arc(3, -30.5, 1.4, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#FFDF00"; ctx.beginPath(); ctx.arc(3, -30.5, 0.7, 0, 6.29); ctx.fill();
    } else if (guarda) {
      // capacete dourado com o penacho vermelho ao vento
      ctx.fillStyle = "#C9A227"; ctx.beginPath(); ctx.arc(0.3, -26.2, 4.3, Math.PI, 0); ctx.fill(); ctx.fillRect(-4.3, -26.6, 9.6, 1.4);
      ctx.fillStyle = "#E0283C"; ctx.beginPath(); ctx.moveTo(-1, -30); ctx.quadraticCurveTo(-6 + Math.sin(t * 3 + fase) * 1.5, -33, -9 + Math.sin(t * 3 + fase) * 2, -28.5); ctx.quadraticCurveTo(-5, -29.5, 1.5, -28.5); ctx.closePath(); ctx.fill();
    } else {
      // Deodoro: cabelo e barba brancos (já tinha 62 anos), sem o quepe, que está na mão acenando
      ctx.fillStyle = "#F2F0EC"; ctx.beginPath(); ctx.arc(-0.5, -26, 3.9, 3.0, 5.0); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-2.4, -24); ctx.quadraticCurveTo(0, -17.5, 3.8, -21.5); ctx.quadraticCurveTo(3.4, -23.4, 1.2, -23.5); ctx.closePath(); ctx.fill();
      ctx.fillRect(1.5, -24.3, 2.6, 0.9);   // bigode
    }
    // braço erguido: acena com o quepe ou levanta a espada
    var onda = pedro ? 0.05 * Math.sin(t * 1.3 + fase) : guarda ? 0.12 * Math.sin(t * 2 + fase) : 0.35 * Math.sin(t * 3.2 + fase);
    ctx.save(); ctx.translate(2.5, -17.5); ctx.rotate((pedro ? 0.2 : guarda ? -0.15 + gi * 0.18 : -0.55) + onda);
    ctx.strokeStyle = farda; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(3, -7); ctx.lineTo(3.5, -13); ctx.stroke();
    ctx.fillStyle = "#E0B48A"; ctx.beginPath(); ctx.arc(3.5, -14, 1.4, 0, 6.29); ctx.fill();
    if (pedro || guarda) {
      ctx.strokeStyle = "#E6ECF2"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(3.5, -14.5); ctx.lineTo(5.5, -30); ctx.stroke();
      ctx.strokeStyle = "#FFD45C"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(1.4, -15.6); ctx.lineTo(5.8, -15.1); ctx.stroke();
      var lamp = Math.max(0, Math.sin(t * 1.5 + fase));
      if (pedro && lamp > 0.55) { ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = (lamp - 0.55) * 2.2; cintila(5.5, -30, 4.5); ctx.globalAlpha = 1; }
    } else {
      ctx.translate(3.6, -16.5); ctx.rotate(0.3);
      ctx.fillStyle = "#22356E"; ctx.beginPath(); ctx.moveTo(-3, 2); ctx.lineTo(-2.4, -3.2); ctx.lineTo(2.6, -3.6); ctx.lineTo(3, 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#E0283C"; ctx.fillRect(-2.8, -3.7, 5.4, 1.2);
      ctx.fillStyle = "#FFD45C"; ctx.fillRect(-3, 0.6, 6, 0.9);
      ctx.fillStyle = "#14110F"; ctx.beginPath(); ctx.ellipse(-0.2, 2.2, 4.2, 1.1, 0, 0, 6.29); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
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
    else if (p.tipo === "estrelap") {   // Páscoa: estrela de cinco pontas com brilho no miolo, contorno claro e um cintilar em cruz
      var ae = Math.sin(Math.PI * Math.min(1, p.vida)), re = p.r * (0.85 + 0.15 * ae);
      ctx.save(); ctx.translate(p.x, p.y);
      var gl = ctx.createRadialGradient(0, 0, 0, 0, 0, re * 2.2); gl.addColorStop(0, "rgba(255,255,255,0.35)"); gl.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = ae * 0.6; ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, re * 2.2, 0, 6.29); ctx.fill();
      ctx.rotate(p.fase + t * 0.4 * p.giro);
      ctx.beginPath();
      for (var ke = 0; ke < 10; ke++) { var ane = -Math.PI / 2 + ke * Math.PI / 5, rr = ke % 2 ? re * 0.45 : re; ctx[ke ? "lineTo" : "moveTo"](Math.cos(ane) * rr, Math.sin(ane) * rr); }
      ctx.closePath();
      var ge = ctx.createRadialGradient(-re * 0.2, -re * 0.25, 0, 0, 0, re); ge.addColorStop(0, "#FFFFFF"); ge.addColorStop(0.45, p.cor); ge.addColorStop(1, p.cor);
      ctx.globalAlpha = ae * 0.95; ctx.fillStyle = ge; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 0.6; ctx.lineJoin = "round"; ctx.stroke();
      ctx.restore();
      var cz = Math.max(0, Math.sin(t * 3 + p.fase * 5));
      if (cz > 0.6) { ctx.globalAlpha = ae * (cz - 0.6) * 2.2; ctx.fillStyle = "#FFFFFF"; cintila(p.x + p.r * 0.9, p.y - p.r * 0.9, p.r * 1.1); }
    }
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
    else if (p.tipo === "coelho") {
      var fs = t * 3.2 + p.fase, salto = Math.abs(Math.sin(fs));
      isolado(p.x, p.y - salto * p.r * (p.fixa ? 0.9 : 1.6), p.r * 2.6, p.a, function () {
        ctx.rotate(Math.cos(fs) * (Math.sin(fs) > 0 ? -1 : 1) * 0.18);
        ctx.fillStyle = p.cor; coelho(p.r, t, p.fase);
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
      else if (p.tipo === "nuvem") {   // nuvenzinha fofa passando devagar
        var rn = p.r; ctx.rotate(-p.rot); ctx.beginPath();
        ctx.arc(-rn * 0.45, 0, rn * 0.42, 0, 6.29); ctx.arc(0, -rn * 0.22, rn * 0.55, 0, 6.29); ctx.arc(rn * 0.5, 0, rn * 0.38, 0, 6.29); ctx.rect(-rn * 0.45, 0, rn * 0.95, rn * 0.4); ctx.fill("nonzero");
      }
      else if (p.tipo === "passaro") {   // passarinho batendo as asas
        var ba = Math.sin(t * 9 + p.fase), rb = p.r; ctx.rotate(-p.rot);
        ctx.lineWidth = Math.max(0.9, rb * 0.28); ctx.lineCap = "round"; ctx.beginPath();
        ctx.moveTo(-rb, -ba * rb * 0.6); ctx.quadraticCurveTo(-rb * 0.45, -rb * 0.15 - ba * rb * 0.2, 0, 0);
        ctx.quadraticCurveTo(rb * 0.45, -rb * 0.15 - ba * rb * 0.2, rb, -ba * rb * 0.6); ctx.stroke();
      }
      else if (p.tipo === "anel") {   // aliança de ouro doada em 1932 ("Ouro para o Bem de São Paulo"), girando e cintilando
        var ga = Math.cos(t * 2.2 + p.fase); ctx.lineWidth = p.r * 0.42;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * Math.max(0.15, Math.abs(ga)), 0, 0, 6.29); ctx.stroke();
        if (Math.sin(t * 2.6 + p.fase * 3) > 0.85) { ctx.fillStyle = "#FFFFFF"; cintila(p.r * 0.7, -p.r * 0.3 * Math.abs(ga), p.r * 0.9); }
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
    var m = { ctx: alvo.getContext("2d"), W: 0, H: 0, parts: [], ultimo: 0, fora: [], quadros: 0 };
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
    // partícula miúda: sorteia de novo se nascer em cima do texto. As figuras grandes ficam paradas
    // e quem escolhe o lugar delas é arrumar()
    function posicao(p, espalhar) {
      if (MIUDAS[p.tipo]) {
        for (var tent = 0; tent < 8 && emCima(p, 0); tent++) { p.x = rnd(0, m.W); if (espalhar || CICLO[p.tipo]) p.y = rnd(0, m.H); }
        // os fogos estouram inteiros dentro do quadro, sem bater nas bordas
        if (p.tipo === "fogo" || p.tipo === "solda") {
          p.r = Math.max(6, Math.min(p.r, (m.H - 18) / 2, m.W / 2 - 6));
          var mg = p.r + 5;
          p.x = Math.min(m.W - mg, Math.max(mg, p.x)); p.y = Math.min(m.H - mg - 10, Math.max(mg, p.y));
        }
        return;
      }
      p.vx = 0; p.vy = 0; p.fixa = true;
    }
    // o texto mudou de lugar (o quadro termina de abrir): as figuras escolhem o lugar de novo
    function remedir() {
      var antes = JSON.stringify(m.fora); m.fora = caixasTexto();
      if (JSON.stringify(m.fora) !== antes) arrumar();
    }
    // a parte da figura que conta (u, em unidades de -50 a 50), já no tamanho da tela
    function caixaFig(p) { var fg = FIG[p.tipo], e = tamanho(p) / 50, u = (fg && fg.u) || [-40, -40, 40, 40]; return { x0: u[0] * e, y0: u[1] * e, x1: u[2] * e, y1: u[3] * e }; }
    // as figuras ficam dos dois lados do título (alternando: esquerda, direita, esquerda...), cada
    // uma no seu espaço, sem encostar no texto nem nos botões, e com o meio na altura do título
    function arrumar() {
      var grandes = m.parts.filter(function (p) { return !MIUDAS[p.tipo]; });
      var tit = m.fora[0], res = m.fora[1], esq = m.W * 0.3, dir = m.W * 0.7, yc = m.H * 0.4;
      if (tit) { esq = tit.x1; dir = tit.x2; yc = (tit.y1 + tit.y2) / 2; }
      var bE = m.bot && m.bot[0], bD = m.bot && m.bot[1], topo = t.varal ? 22 : 5;   // folga: nada encosta na borda do quadro
      // o vão de cada lado vai até o resumo também (a figura desce até embaixo); se o resumo for largo
      // e não sobrar vão (celular), a figura fica do lado do título, acima da linha do resumo
      var lados = [0, 1].map(function (ld) {
        var borda = ld ? (bD ? bD.x1 : m.W) - 6 : (bE ? bE.x2 : 0) + 6, tx = ld ? dir + 10 : esq - 10, rx = res ? (ld ? Math.max(dir, res.x2) + 10 : Math.min(esq, res.x1) - 10) : tx;
        var a = ld ? rx : borda, b = ld ? borda : rx, chao = m.H - 5;
        if (b - a < 44) { a = ld ? tx : borda; b = ld ? borda : tx; if (res) chao = res.y1 - 2; }
        return { a: a, b: b, chao: chao, l: [] };
      });
      grandes.forEach(function (p, i) { lados[i % 2].l.push(p); });
      lados.forEach(function (L, ld) {
        var larg = L.b - L.a, chao = L.chao, cabem = Math.max(1, Math.min(L.l.length, Math.floor(larg / 44)));
        L.l.forEach(function (p, k) {
          if (p.r0) p.r = p.r0;   // sempre a partir do tamanho original
          p.vx = 0; p.vy = 0; p.fixa = true; p.rot = 0;   // todas retas, alinhadas na horizontal
          p.oculta = k >= cabem || larg < 14;
          if (p.oculta) return;
          var vao = larg / cabem, cx = L.a + vao * (k + 0.5), c = caixaFig(p);
          // diminui até caber no vão e na altura do topo
          var esc = Math.max(0.3, Math.min(1, (vao - 4) / (c.x1 - c.x0), (chao - topo) / (c.y1 - c.y0)));
          p.r *= esc; c = caixaFig(p);
          p.x = cx - (c.x0 + c.x1) / 2;
          p.y = Math.min(chao - c.y1, Math.max(topo - c.y0, yc - (c.y0 + c.y1) / 2));
        });
      });
    }
    function com(fn) { var s0 = ctx, s1 = W, s2 = H, s3 = posFig; ctx = m.ctx; W = m.W; H = m.H; posFig = posicao; try { fn(); } finally { ctx = s0; W = s1; H = s2; posFig = s3; } }
    function tamanho(p) { var fg = FIG[p.tipo]; return fg ? fg.tam(p) : p.r * 1.6; }
    function emCima(p, ate) {
      if (p.fixa) return false;   // as figuras paradas já ficam fora do texto (arrumar)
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
      m.parts = []; m.fora = caixasTexto();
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
          if (!MIUDAS[p.tipo] !== (k >= m.parts.length) || p.oculta) continue;
          // nada fica por trás do título nem do resumo: o que passa por eles some de leve e volta depois
          p.vis = Math.max(0, Math.min(1, (p.vis == null ? 1 : p.vis) + (emCima(p, i) ? -8 : 2.5) * (dt || 1)));
          var id = p.id, a0 = p.a, forma = p.forma; p.a = a0 * p.vis;
          ctx.save(); desenharPart(p, dt, seg); ctx.restore();   // nada que uma figura deixe (recorte, transparência) passa para a próxima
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
        naCaixa(b, function () { for (var i = 0; i < b.parts.length; i++) { g.save(); desenharPart(b.parts[i], dt, seg); g.restore(); } });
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
