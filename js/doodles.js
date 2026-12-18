// Doodles do mês: uma faixa animada no topo do Dashboard com o tema da data
// comemorativa do mês (Natal, Carnaval, Páscoa...). As datas vêm da mesma
// lista de feriados da linha dos meses (window.Feriados). A faixa ocupa um
// espaço só dela: não fica por cima de nenhum quadro.
(function () {
  "use strict";

  var VB_L = 1200, VB_A = 140;   // viewBox da cena

  // gerador fixo (a cena sai igual toda vez, sem "pular" ao redesenhar)
  function semente(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function f1(n) { return Math.round(n * 10) / 10; }
  function sty(dur, atraso, extra) { return ' style="animation-duration:' + f1(dur) + 's;animation-delay:-' + f1(atraso) + 's' + (extra || "") + '"'; }

  // ---------- peças reaproveitadas ----------
  function confete(n, cores, seed, x0, x1) {
    var r = semente(seed), out = "";
    x0 = x0 == null ? -600 : x0; x1 = x1 == null ? VB_L : x1;
    for (var i = 0; i < n; i++) {
      var x = x0 + r() * (x1 - x0), w = 4 + r() * 5, h = 6 + r() * 6, c = cores[i % cores.length];
      var forma = r() < 0.35 ? '<circle cx="0" cy="0" r="' + f1(w / 2) + '" fill="' + c + '"/>' : '<rect x="' + f1(-w / 2) + '" y="' + f1(-h / 2) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="1" fill="' + c + '"/>';
      out += '<g transform="translate(' + f1(x) + ',0)"><g class="dd-cai"' + sty(4 + r() * 4, r() * 8) + '>' + forma + '</g></g>';
    }
    return out;
  }
  function neve(n, seed) {
    var r = semente(seed), out = "";
    for (var i = 0; i < n; i++) {
      var x = -700 + r() * (VB_L + 700), raio = 1 + r() * 2.4;
      out += '<g transform="translate(' + f1(x) + ',0)"><g class="dd-neve"' + sty(6 + r() * 6, r() * 12) + '><circle r="' + f1(raio) + '" fill="#FFFFFF" opacity="' + f1(0.5 + r() * 0.5) + '"/></g></g>';
    }
    return out;
  }
  function estrelas(n, seed, yMax, cor) {
    var r = semente(seed), out = "";
    for (var i = 0; i < n; i++) {
      out += '<circle class="dd-pisca" cx="' + f1(-700 + r() * (VB_L + 700)) + '" cy="' + f1(4 + r() * (yMax || 70)) + '" r="' + f1(0.6 + r() * 1.4) + '" fill="' + (cor || "#FFFFFF") + '"' + sty(1.6 + r() * 2.6, r() * 4) + '/>';
    }
    return out;
  }
  // fogos: raios saindo do centro (a animação cresce e some)
  function fogo(x, y, raio, cores, dur, atraso) {
    var raios = "";
    for (var i = 0; i < 14; i++) {
      var a = (i / 14) * Math.PI * 2, c = cores[i % cores.length];
      var xi = Math.cos(a) * raio * 0.25, yi = Math.sin(a) * raio * 0.25, xf = Math.cos(a) * raio, yf = Math.sin(a) * raio;
      raios += '<line x1="' + f1(xi) + '" y1="' + f1(yi) + '" x2="' + f1(xf) + '" y2="' + f1(yf) + '" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="' + f1(xf * 1.12) + '" cy="' + f1(yf * 1.12) + '" r="1.6" fill="' + c + '"/>';
    }
    return '<g transform="translate(' + x + ',' + y + ')"><g class="dd-fogo"' + sty(dur, atraso) + '>' + raios + '</g></g>' +
      '<line class="dd-rastro" x1="' + x + '" y1="' + VB_A + '" x2="' + x + '" y2="' + (y + 8) + '" stroke="' + cores[0] + '" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="10 400"' + sty(dur, atraso) + '/>';
  }
  function balao(x, y, cor, dur, atraso, esc) {
    esc = esc || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + esc + ')"><g class="dd-sobe"' + sty(dur, atraso) + '>' +
      '<path d="M0 0 C-14 0 -16 -22 0 -30 C16 -22 14 0 0 0 Z" fill="' + cor + '"/>' +
      '<path d="M-5 -24 C-8 -20 -8 -14 -6 -10" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M-2 2 L2 2 L0 -1 Z" fill="' + cor + '"/><path d="M0 2 C4 10 -4 16 1 26" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="1" fill="none"/></g></g>';
  }
  function bandeirolas(x0, x1, y, cores, seed) {
    var r = semente(seed), out = '<path d="M' + x0 + ' ' + y + ' Q' + ((x0 + x1) / 2) + ' ' + (y + 36) + ' ' + x1 + ' ' + y + '" stroke="#C9D6DF" stroke-opacity=".6" fill="none"/>';
    var n = Math.round((x1 - x0) / 26);
    for (var i = 0; i <= n; i++) {
      var t = i / n, x = x0 + (x1 - x0) * t, yy = y + 18 * 4 * t * (1 - t) * 0.5 * 2;
      out += '<g transform="translate(' + f1(x) + ',' + f1(yy) + ')"><path class="dd-balanca" d="M-8 0 L8 0 L0 16 Z" fill="' + cores[i % cores.length] + '"' + sty(1.8 + r(), r() * 2) + '/></g>';
    }
    return out;
  }
  function chao(cor, y) { return '<path d="M-1600 ' + y + ' H0 Q300 ' + (y - 14) + ' 600 ' + y + ' T1200 ' + y + ' V140 H0 Z" fill="' + cor + '"/>'; }
  function gradiente(id, c1, c2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
  }
  function engrenagem(x, y, raio, dentes, cor, dur, inverso) {
    var d = "", n = dentes * 2;
    for (var i = 0; i < n; i++) {
      var a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, rr = i % 2 ? raio : raio + raio * 0.22;
      d += (i ? "L" : "M") + f1(Math.cos(a0) * rr) + " " + f1(Math.sin(a0) * rr) + "L" + f1(Math.cos(a1) * rr) + " " + f1(Math.sin(a1) * rr);
    }
    return '<g transform="translate(' + x + ',' + y + ')"><g class="dd-gira' + (inverso ? " dd-inverso" : "") + '"' + sty(dur, 0) + '>' +
      '<path d="' + d + 'Z" fill="' + cor + '"/><circle r="' + f1(raio * 0.42) + '" fill="#0B141C"/><circle r="' + f1(raio * 0.2) + '" fill="' + cor + '"/></g></g>';
  }
  function predios(seed, base, cor, janelas) {
    var r = semente(seed), out = "", x = -700;
    while (x < VB_L) {
      var w = 26 + r() * 40, h = 30 + r() * 62;
      out += '<rect x="' + f1(x) + '" y="' + f1(base - h) + '" width="' + f1(w) + '" height="' + f1(h + 2) + '" fill="' + cor + '"/>';
      if (janelas) for (var jy = base - h + 6; jy < base - 6; jy += 9) for (var jx = x + 5; jx < x + w - 5; jx += 8)
        if (r() < 0.35) out += '<rect class="dd-pisca" x="' + f1(jx) + '" y="' + f1(jy) + '" width="3" height="4" fill="' + janelas + '"' + sty(3 + r() * 5, r() * 6) + '/>';
      x += w + 2 + r() * 6;
    }
    return out;
  }

  // ---------- cenas ----------
  var CENAS = {
    anonovo: function () {
      var cores = [["#FFD45C", "#FFFFFF"], ["#00E5FF", "#A66BFF"], ["#FF5C9A", "#FFD45C"], ["#2EE59D", "#FFFFFF"], ["#FFA726", "#FF5C6A"]];
      var f = "";
      [[520, 46, 34], [680, 30, 28], [820, 52, 38], [960, 34, 30], [1100, 48, 34], [400, 34, 24]].forEach(function (p, i) { f += fogo(p[0], p[1], p[2], cores[i % cores.length], 3.2, i * 0.55); });
      return '<defs>' + gradiente("ddCeuAN", "#0A0F2C", "#1B1446") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuAN)"/>' + estrelas(60, 11, 90) + f +
        '<g opacity=".95">' + predios(5, 140, "#070B1C", "#FFD45C") + '</g>' + confete(30, ["#FFD45C", "#00E5FF", "#FF5C9A", "#FFFFFF"], 3, 300, 1200) +
        // taças brindando
        '<g transform="translate(1110,112)"><g class="dd-brinde-e"><path d="M-18 -30 L-6 -30 L-9 -16 Q-12 -10 -12 -4 L-12 6 M-17 6 L-7 6" stroke="#FFFFFF" stroke-width="1.6" fill="none"/><path d="M-17.5 -27 L-6.6 -27 L-8.8 -17 Q-12 -14 -14 -17 Z" fill="#FFD45C" opacity=".85"/></g>' +
        '<g class="dd-brinde-d"><path d="M18 -30 L6 -30 L9 -16 Q12 -10 12 -4 L12 6 M17 6 L7 6" stroke="#FFFFFF" stroke-width="1.6" fill="none"/><path d="M17.5 -27 L6.6 -27 L8.8 -17 Q12 -14 14 -17 Z" fill="#FFD45C" opacity=".85"/></g>' +
        '<g class="dd-pisca" style="animation-duration:1.4s"><path d="M0 -42 L2 -36 L8 -36 L3 -32 L5 -26 L0 -30 L-5 -26 L-3 -32 L-8 -36 L-2 -36 Z" fill="#FFD45C"/></g></g>';
    },
    aniversariosp: function () {
      var b = "";
      [[560, 120, "#FF5C6A"], [640, 132, "#00E5FF"], [760, 126, "#FFD45C"], [880, 136, "#2EE59D"], [1000, 124, "#A66BFF"], [1120, 130, "#FF8A3D"]].forEach(function (p, i) { b += balao(p[0], p[1], p[2], 9 + (i % 3) * 2, i * 1.7, 0.9); });
      // ponte estaiada estilizada
      var cabos = "";
      for (var i = 0; i < 9; i++) cabos += '<line x1="900" y1="34" x2="' + (780 + i * 30) + '" y2="112" stroke="#C9D6DF" stroke-opacity=".55" stroke-width="1"/>';
      return '<defs>' + gradiente("ddCeuSP", "#FF9A5C", "#3B2A6B") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuSP)"/>' +
        '<circle class="dd-pulsa" cx="700" cy="104" r="34" fill="#FFD45C" opacity=".85"/>' +
        '<g opacity=".55">' + predios(9, 140, "#2A1E4E") + '</g>' + '<g>' + predios(21, 140, "#170F30", "#FFD45C") + '</g>' +
        cabos + '<path d="M896 112 L900 24 L904 112 Z" fill="#E8F1F5"/><rect x="740" y="110" width="320" height="5" fill="#E8F1F5"/>' + b;
    },
    carnaval: function () {
      var cores = ["#FF2E92", "#FFD45C", "#00E5FF", "#2EE59D", "#A66BFF", "#FF8A3D"];
      var serp = "";
      for (var i = 0; i < 7; i++) {
        var x = 340 + i * 130, c = cores[i % cores.length];
        serp += '<path class="dd-serpentina" d="M' + x + ' -4 C' + (x + 30) + ' 24 ' + (x - 30) + ' 46 ' + x + ' 70 S' + (x + 30) + ' 110 ' + (x - 6) + ' 132" stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round"' + sty(3 + (i % 3), i * 0.6) + '/>';
      }
      var mascara = function (x, y, c1, c2, dur, atraso, flip) {
        return '<g transform="translate(' + x + ',' + y + ')' + (flip ? ' scale(-1,1)' : '') + '"><g class="dd-flutua"' + sty(dur, atraso) + '>' +
          '<path d="M-34 -6 C-30 -22 -6 -20 0 -10 C6 -20 30 -22 34 -6 C30 12 8 10 0 2 C-8 10 -30 12 -34 -6 Z" fill="' + c1 + '"/>' +
          '<ellipse cx="-15" cy="-6" rx="8" ry="5" fill="#120A24"/><ellipse cx="15" cy="-6" rx="8" ry="5" fill="#120A24"/>' +
          '<path d="M-34 -6 C-46 -24 -40 -40 -26 -46 C-32 -30 -28 -20 -20 -16" fill="' + c2 + '"/><path d="M-30 -14 C-50 -30 -56 -52 -44 -60 C-46 -42 -38 -30 -26 -20" fill="#FFD45C" opacity=".8"/>' +
          '<circle cx="0" cy="-12" r="2.4" fill="#FFFFFF"/><path d="M34 -4 L44 40" stroke="#FFD45C" stroke-width="2.4" stroke-linecap="round"/></g></g>';
      };
      return '<defs>' + gradiente("ddCeuCV", "#2A0B47", "#5C1170") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuCV)"/>' +
        bandeirolas(280, 1200, 8, cores, 4) + serp + confete(70, cores, 7, 260, 1200) +
        mascara(720, 82, "#FF2E92", "#00E5FF", 3.4, 0) + mascara(960, 74, "#FFD45C", "#A66BFF", 3.8, 1.2, true) +
        // tamborim
        '<g transform="translate(1110,96)"><g class="dd-balanca" style="animation-duration:.6s"><ellipse rx="20" ry="20" fill="#E8F1F5"/><ellipse rx="20" ry="20" fill="none" stroke="#FF2E92" stroke-width="4"/><line x1="-26" y1="-30" x2="4" y2="-4" stroke="#FFD45C" stroke-width="3" stroke-linecap="round"/></g></g>';
    },
    pascoa: function () {
      var ovo = function (x, y, c1, c2, dur, atraso, rot) {
        return '<g transform="translate(' + x + ',' + y + ') rotate(' + (rot || 0) + ')"><g class="dd-pula"' + sty(dur, atraso) + '>' +
          '<path d="M0 -26 C14 -26 20 -6 20 6 C20 20 10 26 0 26 C-10 26 -20 20 -20 6 C-20 -6 -14 -26 0 -26 Z" fill="' + c1 + '"/>' +
          '<path d="M-19 0 Q-10 -8 0 0 T19 0" stroke="' + c2 + '" stroke-width="4" fill="none"/>' +
          '<circle cx="-7" cy="-12" r="2.6" fill="' + c2 + '"/><circle cx="7" cy="-12" r="2.6" fill="' + c2 + '"/><circle cx="0" cy="13" r="3" fill="' + c2 + '"/>' +
          '<path d="M-17 13 Q0 20 17 13" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="2" fill="none"/></g></g>';
      };
      var flores = "", r = semente(8);
      for (var i = 0; i < 26; i++) {
        var x = 300 + r() * 900, y = 112 + r() * 18, c = ["#FFD45C", "#FF8AC0", "#FFFFFF", "#A66BFF"][i % 4];
        flores += '<g transform="translate(' + f1(x) + ',' + f1(y) + ')"><g class="dd-balanca"' + sty(2.4 + r() * 2, r() * 3) + '><line y2="12" stroke="#2E8F4E" stroke-width="1.5"/>' +
          '<circle cx="-3" cy="0" r="3" fill="' + c + '"/><circle cx="3" cy="0" r="3" fill="' + c + '"/><circle cx="0" cy="-3" r="3" fill="' + c + '"/><circle cx="0" cy="3" r="3" fill="' + c + '"/><circle r="2" fill="#FF8A3D"/></g></g>';
      }
      // coelho espiando atrás do morro
      var coelho = '<g transform="translate(1040,104)"><g class="dd-espia">' +
        '<ellipse cx="-9" cy="-44" rx="7" ry="22" fill="#F4EEE8"/><ellipse cx="-9" cy="-44" rx="3.4" ry="16" fill="#FFB3C7"/>' +
        '<ellipse cx="9" cy="-46" rx="7" ry="22" fill="#F4EEE8" transform="rotate(12 9 -46)"/><ellipse cx="9" cy="-46" rx="3.4" ry="16" fill="#FFB3C7" transform="rotate(12 9 -46)"/>' +
        '<ellipse cx="0" cy="-12" rx="22" ry="20" fill="#F4EEE8"/><circle cx="-8" cy="-16" r="3" fill="#1A1A2E"/><circle cx="8" cy="-16" r="3" fill="#1A1A2E"/>' +
        '<circle cx="-7" cy="-17" r="1" fill="#FFFFFF"/><circle cx="9" cy="-17" r="1" fill="#FFFFFF"/><ellipse cx="0" cy="-8" rx="3" ry="2.2" fill="#FF8AC0"/>' +
        '<path d="M-14 -6 L-26 -8 M-14 -3 L-26 -2 M14 -6 L26 -8 M14 -3 L26 -2" stroke="#9AA8B4" stroke-width=".8"/></g></g>';
      return '<defs>' + gradiente("ddCeuPA", "#9EE6FF", "#E9F8FF") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuPA)"/>' +
        '<g class="dd-nuvem" style="animation-duration:40s"><path d="M380 30 a14 14 0 0 1 26 -6 a18 18 0 0 1 32 8 a12 12 0 0 1 2 22 h-62 a12 12 0 0 1 2 -24 Z" fill="#FFFFFF" opacity=".9"/></g>' +
        '<g class="dd-nuvem" style="animation-duration:55s;animation-delay:-20s"><path d="M780 22 a12 12 0 0 1 22 -4 a15 15 0 0 1 27 7 a10 10 0 0 1 2 18 h-52 a10 10 0 0 1 1 -21 Z" fill="#FFFFFF" opacity=".85"/></g>' +
        coelho + chao("#7BCB6A", 112) + '<path d="M-1600 124 H0 Q400 112 800 124 T1200 122 V140 H-1600 Z" fill="#5DB357"/>' +
        ovo(560, 100, "#FF8AC0", "#FFFFFF", 1.8, 0, -8) + ovo(660, 104, "#00C8E8", "#FFD45C", 2.1, 0.5, 6) + ovo(780, 98, "#FFD45C", "#A66BFF", 1.9, 1.1, -4) + ovo(900, 104, "#A66BFF", "#FFFFFF", 2.3, 0.3, 10) +
        flores;
    },
    tiradentes: function () {
      var morros = '<path d="M260 140 L400 60 L520 110 L640 50 L800 120 L940 66 L1080 112 L1200 80 V140 Z" fill="#33424F"/>' +
        '<path d="M-1600 140 V120 Q200 108 500 112 Q600 114 700 120 T1200 110 V140 Z" fill="#26323D"/>';
      // igrejinhas de Ouro Preto
      var igreja = function (x, s) {
        return '<g transform="translate(' + x + ',118) scale(' + s + ')"><rect x="-18" y="-24" width="36" height="24" fill="#E8E2D4"/><rect x="-26" y="-40" width="10" height="40" fill="#E8E2D4"/><rect x="16" y="-40" width="10" height="40" fill="#E8E2D4"/>' +
          '<path d="M-27 -40 L-21 -50 L-15 -40 Z M15 -40 L21 -50 L27 -40 Z" fill="#B3784C"/><path d="M-18 -24 L0 -36 L18 -24 Z" fill="#E8E2D4"/><rect x="-5" y="-14" width="10" height="14" rx="5" fill="#5B4636"/>' +
          '<circle cx="0" cy="-26" r="3" fill="#5B4636"/></g>';
      };
      var tri = '<g transform="translate(1040,30)"><g class="dd-tremula"><rect x="-70" y="-2" width="140" height="82" fill="#FFFFFF"/>' +
        '<path d="M0 6 L30 60 L-30 60 Z" fill="none" stroke="#D2172B" stroke-width="9"/>' +
        '<text x="0" y="74" font-size="7.6" text-anchor="middle" fill="#D2172B" font-family="Georgia, serif" letter-spacing=".5">LIBERTAS QUÆ SERA TAMEN</text></g>' +
        '<line x1="-72" y1="-6" x2="-72" y2="110" stroke="#C9B48A" stroke-width="3"/></g>';
      return '<defs>' + gradiente("ddCeuTI", "#5AA9E6", "#BFE3F7") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuTI)"/>' +
        '<circle class="dd-pulsa" cx="560" cy="40" r="20" fill="#FFE07A"/>' + morros + igreja(560, 0.9) + igreja(760, 0.7) + tri;
    },
    trabalho: function () {
      return '<defs>' + gradiente("ddCeuTR", "#1E2A36", "#2E3E4C") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuTR)"/>' +
        '<g opacity=".25">' + predios(31, 140, "#0E1720") + '</g>' +
        engrenagem(520, 70, 30, 10, "#FFA726", 7) + engrenagem(578, 104, 20, 8, "#00E5FF", 4.7, true) + engrenagem(620, 46, 16, 7, "#C9D6DF", 3.7, true) +
        engrenagem(1110, 80, 36, 12, "#2EE59D", 9, true) + engrenagem(1052, 36, 18, 8, "#FFA726", 4.5) +
        // capacete e martelo batendo
        '<g transform="translate(800,112)"><path d="M-40 0 Q-40 -38 0 -40 Q40 -38 40 0 Z" fill="#FFD45C"/><rect x="-48" y="-2" width="96" height="8" rx="4" fill="#FFB300"/><rect x="-6" y="-40" width="12" height="38" rx="4" fill="#FFB300"/></g>' +
        '<g transform="translate(905,104)"><g class="dd-martela"><rect x="-4" y="-56" width="8" height="58" rx="3" fill="#8C5A3C"/><rect x="-18" y="-66" width="36" height="16" rx="3" fill="#9AA8B4"/></g></g>' +
        '<g transform="translate(905,108)"><g class="dd-faisca"><path d="M-14 0 L-22 -8 M14 0 L22 -8 M0 -4 L0 -14" stroke="#FFD45C" stroke-width="2.4" stroke-linecap="round"/></g></g>' +
        '<rect x="-1600" y="128" width="2800" height="12" fill="#121C25"/>';
    },
    corpuschristi: function () {
      // tapete de serragem sendo "desenhado" na rua
      var r = semente(12), tapete = "", cores = ["#FF5C6A", "#FFD45C", "#2EE59D", "#00B8D9", "#A66BFF", "#FF8A3D"];
      for (var i = 0; i < 9; i++) {
        var x = 330 + i * 98, c1 = cores[i % 6], c2 = cores[(i + 2) % 6], c3 = cores[(i + 4) % 6];
        tapete += '<g transform="translate(' + x + ',96)"><g class="dd-desenha"' + sty(9, 9 - i * 0.7) + '>' +
          '<rect x="-46" y="-30" width="92" height="60" rx="4" fill="#3A2A1E"/>' +
          '<path d="M0 -24 L14 0 L0 24 L-14 0 Z" fill="' + c1 + '"/><circle r="7" fill="' + c2 + '"/>' +
          '<path d="M-40 -24 Q-26 -24 -26 -10 Q-40 -10 -40 -24 Z M40 -24 Q26 -24 26 -10 Q40 -10 40 -24 Z M-40 24 Q-26 24 -26 10 Q-40 10 -40 24 Z M40 24 Q26 24 26 10 Q40 10 40 24 Z" fill="' + c3 + '"/>' +
          '<path d="M-20 0 H-34 M20 0 H34" stroke="' + c2 + '" stroke-width="4" stroke-linecap="round"/></g></g>';
      }
      var petalas = "";
      for (var j = 0; j < 30; j++) petalas += '<g transform="translate(' + f1(300 + r() * 900) + ',0)"><g class="dd-cai"' + sty(5 + r() * 4, r() * 9) + '><ellipse rx="3" ry="5" fill="' + cores[j % 6] + '" opacity=".85"/></g></g>';
      return '<defs>' + gradiente("ddCeuCC", "#F3D9A8", "#E9B977") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuCC)"/>' +
        '<path d="M-1600 64 H1200 V140 H-1600 Z" fill="#6B5847"/>' + tapete + petalas +
        '<g transform="translate(1130,36)"><g class="dd-pulsa"><circle r="20" fill="#FFF4C2"/><circle r="12" fill="#FFFFFF"/>' +
        '<path d="M0 -30 V30 M-30 0 H30 M-21 -21 L21 21 M21 -21 L-21 21" stroke="#FFD45C" stroke-width="2"/></g></g>';
    },
    novejulho: function () {
      // bandeira paulista: 13 listras pretas e brancas ondulando
      var listras = "";
      for (var i = 0; i < 13; i++) {
        var y = 8 + i * 9.4;
        listras += '<path class="dd-onda" d="M300 ' + f1(y) + ' Q450 ' + f1(y - 6) + ' 600 ' + f1(y) + ' T900 ' + f1(y) + ' T1200 ' + f1(y) + ' V' + f1(y + 9.6) + ' Q1050 ' + f1(y + 3.6) + ' 900 ' + f1(y + 9.6) + ' T600 ' + f1(y + 9.6) + ' T300 ' + f1(y + 9.6) + ' Z" fill="' + (i % 2 ? "#FFFFFF" : "#0E0E0E") + '" style="animation-delay:-' + f1(i * 0.12) + 's"/>';
      }
      return '<rect x="-1600" width="2800" height="140" fill="#0E0E0E"/>' + listras +
        '<g transform="translate(340,8)"><rect width="190" height="104" fill="#C8102E"/>' +
        '<g transform="translate(95,52)"><circle r="30" fill="#FFFFFF"/><path d="M-14 -10 Q-8 -24 6 -20 Q18 -16 16 -2 Q22 10 10 18 Q-4 22 -12 12 Q-22 2 -14 -10 Z" fill="#0E0E0E"/>' +
        '<g class="dd-gira" style="animation-duration:16s">' + [0, 1, 2, 3].map(function (k) { var a = k * Math.PI / 2 + Math.PI / 4; return '<path transform="translate(' + f1(Math.cos(a) * 42) + ',' + f1(Math.sin(a) * 42) + ')" d="M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8 Z" fill="#FFD45C"/>'; }).join("") + '</g></g></g>';
    },
    independencia: function () {
      var faixas = "";
      ["#009C3B", "#FFDF00", "#002776", "#009C3B", "#FFDF00"].forEach(function (c, i) {
        var y = 20 + i * 24;
        faixas += '<path class="dd-onda" d="M260 ' + y + ' C420 ' + (y - 20) + ' 560 ' + (y + 24) + ' 760 ' + y + ' S1060 ' + (y - 18) + ' 1200 ' + (y + 6) + '" stroke="' + c + '" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85" style="animation-delay:-' + i * 0.4 + 's"/>';
      });
      var fogos = fogo(560, 40, 30, ["#FFDF00", "#009C3B"], 3, 0) + fogo(1150, 34, 26, ["#FFFFFF", "#FFDF00"], 3, 1.5);
      return '<defs>' + gradiente("ddCeuIN", "#06213F", "#0B3A63") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuIN)"/>' + estrelas(30, 17, 60) + faixas + fogos +
        '<g transform="translate(880,72)"><g class="dd-flutua" style="animation-duration:4s">' +
        '<rect x="-64" y="-44" width="128" height="88" rx="4" fill="#009C3B"/><path d="M0 -36 L56 0 L0 36 L-56 0 Z" fill="#FFDF00"/>' +
        '<circle r="22" fill="#002776"/><path d="M-22 -3 Q0 -10 22 4" stroke="#FFFFFF" stroke-width="4" fill="none"/>' +
        '<g fill="#FFFFFF"><circle cx="-8" cy="8" r="1.4"/><circle cx="4" cy="12" r="1.4"/><circle cx="10" cy="6" r="1.2"/><circle cx="-2" cy="16" r="1.2"/><circle cx="12" cy="14" r="1"/></g></g></g>';
    },
    criancas: function () {
      var pipa = function (x, y, c1, c2, dur, atraso) {
        return '<g transform="translate(' + x + ',' + y + ')"><g class="dd-pipa"' + sty(dur, atraso) + '><path d="M0 -20 L16 0 L0 26 L-16 0 Z" fill="' + c1 + '"/><path d="M0 -20 L0 26 M-16 0 L16 0" stroke="' + c2 + '" stroke-width="1.4"/>' +
          '<path d="M0 26 Q8 40 -2 52 T4 76" stroke="#FFFFFF" stroke-opacity=".8" fill="none"/><path d="M-3 40 l6 4 M-4 56 l7 3" stroke="' + c2 + '" stroke-width="3"/></g></g>';
      };
      var cata = function (x, y, cores, dur) {
        var p = cores.map(function (c, i) { return '<path transform="rotate(' + (i * 90) + ')" d="M0 0 L0 -18 Q12 -14 0 0 Z" fill="' + c + '"/>'; }).join("");
        return '<g transform="translate(' + x + ',' + y + ')"><line y2="44" stroke="#E8F1F5" stroke-width="2.2"/><g class="dd-gira"' + sty(dur, 0) + '>' + p + '</g><circle r="2.4" fill="#FFFFFF"/></g>';
      };
      var b = "";
      [[600, 140, "#FF5C6A"], [700, 150, "#FFD45C"], [960, 146, "#2EE59D"], [1080, 152, "#A66BFF"]].forEach(function (q, i) { b += balao(q[0], q[1], q[2], 10 + i, i * 2.4, 0.85); });
      return '<defs>' + gradiente("ddCeuCR", "#4FC3F7", "#B3E5FC") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuCR)"/>' +
        '<g class="dd-nuvem" style="animation-duration:46s"><path d="M460 34 a14 14 0 0 1 26 -6 a18 18 0 0 1 32 8 a12 12 0 0 1 2 22 h-62 a12 12 0 0 1 2 -24 Z" fill="#FFFFFF"/></g>' +
        // manto de Aparecida (azul com estrelas) no canto
        '<g transform="translate(1150,70)"><path d="M0 -50 Q34 -10 26 52 L-26 52 Q-34 -10 0 -50 Z" fill="#1E4DA1"/><path d="M0 -40 Q12 -24 10 -10 L-10 -10 Q-12 -24 0 -40 Z" fill="#E8C873"/>' +
        '<g class="dd-pisca" style="animation-duration:2s"><circle cx="-10" cy="10" r="1.6" fill="#FFD45C"/><circle cx="8" cy="24" r="1.6" fill="#FFD45C"/><circle cx="0" cy="40" r="1.6" fill="#FFD45C"/></g>' +
        '<path d="M-10 -52 L0 -62 L10 -52" stroke="#FFD45C" stroke-width="2.4" fill="none"/></g>' +
        pipa(520, 40, "#FF2E92", "#FFFFFF", 3.2, 0) + pipa(800, 30, "#FFD45C", "#FF5C6A", 3.8, 1) + pipa(1010, 46, "#00C853", "#FFFFFF", 3.4, 0.6) +
        b + chao("#66BB6A", 120) + cata(880, 84, ["#FF5C6A", "#FFD45C", "#00B8D9", "#2EE59D"], 1.6) + cata(640, 90, ["#A66BFF", "#FF8A3D", "#FF2E92", "#00E5FF"], 1.2);
    },
    republica: function () {
      var r = semente(23), est = "";
      for (var i = 0; i < 27; i++) {
        var a = r() * Math.PI, rr = 20 + r() * 26;
        est += '<circle class="dd-pisca" cx="' + f1(Math.cos(a) * rr) + '" cy="' + f1(Math.sin(a) * rr * 0.9 - 2) + '" r="' + f1(1 + r() * 1.4) + '" fill="#FFFFFF"' + sty(1.6 + r() * 2, r() * 3) + '/>';
      }
      return '<defs>' + gradiente("ddCeuRP", "#0A2A1A", "#0D3B24") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuRP)"/>' + estrelas(40, 29, 120, "#FFDF00") +
        '<g transform="translate(860,70)"><g class="dd-tremula"><rect x="-120" y="-60" width="240" height="120" rx="4" fill="#009C3B"/><path d="M0 -50 L106 0 L0 50 L-106 0 Z" fill="#FFDF00"/>' +
        '<circle r="34" fill="#002776"/><path d="M-34 -4 Q0 -16 34 6" stroke="#FFFFFF" stroke-width="7" fill="none"/>' +
        '<text font-size="5" fill="#009C3B" font-weight="700" text-anchor="middle" transform="rotate(10) translate(0,-6)">ORDEM E PROGRESSO</text>' + est + '</g></g>' +
        fogo(560, 50, 28, ["#FFDF00", "#FFFFFF"], 3.4, 0) + fogo(1130, 40, 24, ["#009C3B", "#FFDF00"], 3.4, 1.7);
    },
    conscienciaNegra: function () {
      // baobá ao pôr do sol, padrões de tecido e tambores
      var faixa = "", cores = ["#FFD45C", "#D2172B", "#00994D", "#0E0E0E"];
      for (var i = 0; i < 40; i++) faixa += '<rect x="' + (300 + i * 23) + '" y="128" width="23" height="12" fill="' + cores[i % 4] + '"/><path d="M' + (300 + i * 23) + ' 128 l11.5 -6 l11.5 6 Z" fill="' + cores[(i + 2) % 4] + '"/>';
      var tambor = function (x, s, atraso) {
        return '<g transform="translate(' + x + ',120) scale(' + s + ')"><g class="dd-bate"' + sty(0.9, atraso) + '><path d="M-14 -46 L14 -46 L10 0 L-10 0 Z" fill="#8C4A22"/><ellipse cx="0" cy="-46" rx="14" ry="4" fill="#F1D9B5"/>' +
          '<path d="M-13 -40 L12 -24 M13 -40 L-12 -24 M-11 -18 L10 -6 M11 -18 L-10 -6" stroke="#F1D9B5" stroke-width="1.2"/></g></g>';
      };
      return '<defs>' + gradiente("ddCeuCN", "#FF8A3D", "#5A1E2E") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuCN)"/>' +
        '<circle class="dd-pulsa" cx="760" cy="110" r="52" fill="#FFD45C" opacity=".9"/>' +
        '<path d="M-1600 140 V124 Q200 112 600 114 Q900 116 1200 124 V140 Z" fill="#3A1420"/>' +
        // baobá
        '<g transform="translate(980,124)" fill="#2A0E16"><path d="M-14 0 Q-18 -40 -10 -58 L10 -58 Q18 -40 14 0 Z"/>' +
        '<path d="M-10 -56 Q-30 -70 -54 -66 M-6 -58 Q-14 -82 -34 -88 M6 -58 Q14 -82 32 -90 M10 -56 Q34 -70 56 -64" stroke="#2A0E16" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<g class="dd-balanca" style="animation-duration:5s"><ellipse cx="-54" cy="-70" rx="18" ry="7"/><ellipse cx="-34" cy="-92" rx="16" ry="6"/><ellipse cx="32" cy="-94" rx="18" ry="7"/><ellipse cx="56" cy="-68" rx="16" ry="6"/></g></g>' +
        tambor(560, 1, 0) + tambor(610, 0.8, 0.45) + tambor(1120, 0.9, 0.2) + faixa;
    },
    justica: function () {
      return '<defs>' + gradiente("ddCeuJU", "#1B2433", "#2B3A52") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuJU)"/>' + estrelas(24, 41, 80) +
        // colunas
        [460, 560, 1060, 1160].map(function (x) { return '<rect x="' + (x - 12) + '" y="40" width="24" height="90" fill="#3A4A62"/><rect x="' + (x - 18) + '" y="34" width="36" height="8" fill="#4B5D78"/><rect x="' + (x - 18) + '" y="126" width="36" height="8" fill="#4B5D78"/>'; }).join("") +
        '<g transform="translate(810,30)"><rect x="-3" y="0" width="6" height="96" fill="#E8C873"/><rect x="-30" y="94" width="60" height="8" rx="3" fill="#E8C873"/>' +
        '<g class="dd-balanca" style="animation-duration:4s;transform-origin:0 6px;transform-box:view-box"><rect x="-90" y="4" width="180" height="4" rx="2" fill="#E8C873"/>' +
        '<path d="M-86 8 L-104 48 M-86 8 L-68 48 M86 8 L68 48 M86 8 L104 48" stroke="#E8C873" stroke-width="1.2"/>' +
        '<path d="M-110 48 Q-86 66 -62 48 Z M62 48 Q86 66 110 48 Z" fill="#E8C873"/></g>' +
        '<circle cy="2" r="6" fill="#E8C873"/></g>';
    },
    natal: function () {
      var r = semente(31), luzes = "", cores = ["#FF5C6A", "#FFD45C", "#00E5FF", "#2EE59D", "#FF8AC0"];
      // árvore de Natal com pisca-pisca
      var arv = '<g transform="translate(880,136) scale(.9)"><rect x="-7" y="-14" width="14" height="14" fill="#6B3E26"/>' +
        '<path d="M0 -122 L44 -60 L26 -60 L58 -14 L-58 -14 L-26 -60 L-44 -60 Z" fill="#0F7A3D"/><path d="M0 -122 L44 -60 L26 -60 L58 -14 L0 -14 Z" fill="#0B6633"/>';
      for (var i = 0; i < 22; i++) {
        var t = r(), yy = -110 + t * 92, larg = 10 + t * 46, x = (r() * 2 - 1) * larg * 0.8;
        luzes += '<circle class="dd-pisca" cx="' + f1(x) + '" cy="' + f1(yy) + '" r="2.6" fill="' + cores[i % 5] + '"' + sty(0.9 + r() * 1.4, r() * 2) + '/>';
      }
      arv += '<path d="M-36 -40 Q0 -28 40 -48 M-50 -20 Q0 -10 52 -26 M-22 -76 Q0 -66 26 -84" stroke="#FFD45C" stroke-width="1.6" fill="none" opacity=".7"/>' + luzes +
        '<g class="dd-gira" style="animation-duration:8s" transform="translate(0,-124)"><path d="M0 -12 L3.5 -4 L12 -4 L5 1.5 L7.5 10 L0 5 L-7.5 10 L-5 1.5 L-12 -4 L-3.5 -4 Z" fill="#FFD45C"/></g>' +
        '</g>';
      var presente = function (x, w, h, c1, c2) {
        return '<g transform="translate(' + x + ',132)"><rect x="' + (-w / 2) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + c1 + '"/><rect x="-3" y="' + (-h) + '" width="6" height="' + h + '" fill="' + c2 + '"/>' +
          '<rect x="' + (-w / 2 - 2) + '" y="' + (-h - 4) + '" width="' + (w + 4) + '" height="6" fill="' + c1 + '"/><path d="M0 ' + (-h - 4) + ' q-10 -12 -14 -2 q4 6 14 2 q10 -12 14 -2 q-4 6 -14 2" fill="' + c2 + '"/></g>';
      };
      // trenó com renas cruzando a lua
      var rena = function (x) {
        return '<g transform="translate(' + x + ',0)"><path d="M0 0 Q6 -6 14 -4 L18 -10 M16 -8 L22 -12 M14 -4 L22 -6 L24 -3 L16 0 L14 6 M2 2 L-2 8 M10 2 L12 8" stroke="#E8F1F5" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="6" cy="0" rx="9" ry="4" fill="#C9D6DF"/></g>';
      };
      var treno = '<g class="dd-treno"><g transform="translate(0,40)">' + rena(60) + rena(28) + rena(-4) +
        '<path d="M-24 0 L-6 -2" stroke="#E8F1F5" stroke-width=".8"/><path d="M-60 -6 L-26 -6 L-22 4 L-56 4 Z" fill="#D2172B"/><path d="M-64 8 Q-60 12 -20 8" stroke="#FFD45C" stroke-width="2" fill="none"/>' +
        '<circle cx="-44" cy="-12" r="5" fill="#F1D9B5"/><path d="M-50 -14 L-44 -24 L-38 -14 Z" fill="#D2172B"/><circle cx="-44" cy="-25" r="2" fill="#FFFFFF"/><rect x="-36" y="-14" width="10" height="9" fill="#2EE59D"/></g></g>';
      return '<defs>' + gradiente("ddCeuNA", "#0A1630", "#1A2E5A") + '</defs><rect x="-1600" width="2800" height="140" fill="url(#ddCeuNA)"/>' + estrelas(50, 37, 70) +
        '<circle cx="620" cy="40" r="26" fill="#F4F1DE"/><circle cx="610" cy="34" r="5" fill="#E2DEC6"/><circle cx="630" cy="50" r="4" fill="#E2DEC6"/>' +
        treno +
        '<path d="M-1600 140 V128 Q-700 118 260 128 Q520 112 760 126 T1200 118 V140 Z" fill="#E8F1F5"/><path d="M-1600 140 V134 Q600 128 1200 134 V140 Z" fill="#FFFFFF"/>' +
        // casinha com janela acesa
        '<g transform="translate(1080,132)"><rect x="-34" y="-36" width="68" height="36" fill="#7A3E2A"/><path d="M-42 -34 L0 -62 L42 -34 Z" fill="#E8F1F5"/>' +
        '<rect class="dd-pisca" x="-22" y="-26" width="14" height="12" fill="#FFD45C" style="animation-duration:5s"/><rect x="8" y="-24" width="14" height="24" fill="#3A1E14"/>' +
        '<rect x="18" y="-60" width="10" height="16" fill="#5A2E1E"/><g class="dd-fumaca"><circle cx="23" cy="-66" r="4" fill="#C9D6DF" opacity=".6"/><circle cx="26" cy="-74" r="5" fill="#C9D6DF" opacity=".4"/></g></g>' +
        arv + presente(950, 26, 18, "#D2172B", "#FFD45C") + presente(978, 20, 26, "#00A3C4", "#FFFFFF") + presente(808, 24, 16, "#A66BFF", "#FFD45C") + neve(80, 41);
    }
  };

  // nome do feriado na lista -> tema, título e deslocamento da data (Páscoa = Sexta-feira Santa + 2 dias)
  var TEMAS = [
    { teste: /^Confraterniza/, cena: "anonovo", titulo: "Feliz Ano Novo!" },
    { teste: /^Aniversário da Cidade de São Paulo/, cena: "aniversariosp", titulo: "Parabéns, São Paulo!" },
    { teste: /^Carnaval/, cena: "carnaval", titulo: "Bom Carnaval!" },
    { teste: /^Sexta-feira Santa/, cena: "pascoa", titulo: "Feliz Páscoa!", dias: 2 },
    { teste: /^Tiradentes/, cena: "tiradentes", titulo: "Dia de Tiradentes" },
    { teste: /^Dia do Trabalho/, cena: "trabalho", titulo: "Dia do Trabalho" },
    { teste: /^Corpus Christi/, cena: "corpuschristi", titulo: "Corpus Christi" },
    { teste: /^Revolução Constitucionalista/, cena: "novejulho", titulo: "9 de Julho" },
    { teste: /^Independência/, cena: "independencia", titulo: "Independência do Brasil" },
    { teste: /^Nossa Senhora Aparecida/, cena: "criancas", titulo: "N. Sra. Aparecida e Dia das Crianças" },
    { teste: /^Proclamação da República/, cena: "republica", titulo: "Proclamação da República" },
    { teste: /^Dia Nacional de Zumbi/, cena: "conscienciaNegra", titulo: "Dia da Consciência Negra" },
    { teste: /^Dia da Justiça/, cena: "justica", titulo: "Dia da Justiça", secundario: true },
    { teste: /^Natal$/, cena: "natal", titulo: "Feliz Natal!" }
  ];

  // computador (faixa larga): a cena inteira na altura, encostada à direita, e o céu/chão seguem para a esquerda;
  // celular (faixa estreita): a cena preenche a altura e corta pelos lados
  // no celular a janela da cena é escolhida pelo ponto principal (FOCO), que fica à direita do título
  var FOCO = { anonovo: 1040, aniversariosp: 920, carnaval: 960, pascoa: 1000, tiradentes: 1040, trabalho: 1000, corpuschristi: 1000,
    novejulho: 470, independencia: 880, criancas: 1060, republica: 860, conscienciaNegra: 980, justica: 810, natal: 920 };
  function enquadrar(cena, larg, alt) {
    if (!larg || larg > 700) return { vb: "0 0 " + VB_L + " " + VB_A, par: "xMaxYMid meet" };
    var vis = VB_A * larg / (alt || 104), x0 = Math.min(VB_L - vis * 0.92, (FOCO[cena] || 900) - vis * 0.74);
    return { vb: f1(x0) + " 0 " + VB_L + " " + VB_A, par: "xMinYMid slice" };
  }
  if (typeof addEventListener === "function") addEventListener("resize", function () {
    document.querySelectorAll(".doodle-cena").forEach(function (sv) {
      var e = enquadrar(sv.dataset.cena, sv.clientWidth, sv.clientHeight);
      if (sv.getAttribute("viewBox") !== e.vb) sv.setAttribute("viewBox", e.vb);
      if (sv.getAttribute("preserveAspectRatio") !== e.par) sv.setAttribute("preserveAspectRatio", e.par);
    });
  });

  function isoDe(dt) { return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
  function somaDias(iso, n) { var d = new Date(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10) + n); return isoDe(d); }

  // a data do mês: a próxima (ou a de hoje); se todas já passaram, a última
  function escolher(hoje) {
    if (!window.Feriados) return null;
    var ano = +hoje.slice(0, 4), mes = hoje.slice(0, 7), vistos = {}, lista = [];
    window.Feriados.doAno(ano).forEach(function (f) {
      if (f.tipo === "recesso") return;
      for (var i = 0; i < TEMAS.length; i++) {
        var t = TEMAS[i];
        if (!t.teste.test(f.nome)) continue;
        var data = t.dias ? somaDias(f.inicio, t.dias) : f.inicio;
        if (data.slice(0, 7) === mes && !vistos[t.cena]) { vistos[t.cena] = 1; lista.push({ tema: t, data: data, nome: f.nome }); }
        break;
      }
    });
    // no mês com uma data principal (o Natal em dezembro), a secundária fica de fora
    if (lista.some(function (x) { return !x.tema.secundario; })) lista = lista.filter(function (x) { return !x.tema.secundario; });
    if (!lista.length) return null;
    lista.sort(function (a, b) { return a.data < b.data ? -1 : 1; });
    for (var j = 0; j < lista.length; j++) if (lista[j].data >= hoje) return lista[j];
    return lista[lista.length - 1];
  }

  function legenda(data, hoje) {
    var dd = data.slice(8, 10) + "/" + data.slice(5, 7);
    var dif = Math.round((new Date(data + "T12:00:00") - new Date(hoje + "T12:00:00")) / 864e5);
    if (dif === 0) return "Hoje · " + dd;
    if (dif === 1) return "Amanhã · " + dd;
    if (dif > 1) return dd + " · faltam " + dif + " dias";
    return dd;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // html da faixa para o dia (hoje: "AAAA-MM-DD"); "" quando o mês não tem data com tema
  // mesAlvo ("AAAA-MM", opcional): o mês escolhido na linha dos meses; nele a faixa mostra só a data
  function html(hoje, cenaForcada, mesAlvo) {
    hoje = hoje || isoDe(new Date());
    var outroMes = mesAlvo && mesAlvo !== hoje.slice(0, 7);
    var esc1 = escolher(outroMes ? mesAlvo + "-01" : hoje);
    if (cenaForcada && CENAS[cenaForcada]) {
      var t = TEMAS.filter(function (x) { return x.cena === cenaForcada; })[0];
      esc1 = { tema: t, data: hoje, nome: t.titulo };
    }
    if (!esc1) return "";
    var t2 = esc1.tema, mi = +esc1.data.slice(5, 7) - 1;
    var sub = outroMes ? esc1.data.slice(8, 10) + "/" + esc1.data.slice(5, 7) + "/" + esc1.data.slice(0, 4) : legenda(esc1.data, hoje);
    var lj = window.innerWidth || 1200, enq = enquadrar(t2.cena, lj > 700 ? lj : lj - 32, 104);
    return '<div class="doodle doodle-' + t2.cena + '" data-fer-mes="' + mi + '" data-doodle-ano="' + esc1.data.slice(0, 4) + '" role="img" aria-label="' + esc(t2.titulo + " — " + sub) + '" title="' + esc(esc1.nome + " · toque para ver os feriados do mês") + '">' +
      '<svg class="doodle-cena" data-cena="' + t2.cena + '" viewBox="' + enq.vb + '" preserveAspectRatio="' + enq.par + '" aria-hidden="true">' + CENAS[t2.cena]() + '</svg>' +
      '<div class="doodle-texto"><b>' + esc(t2.titulo) + '</b><span>' + esc(sub) + '</span></div></div>';
  }

  window.Doodles = { html: html, escolher: escolher, cenas: Object.keys(CENAS) };
})();
